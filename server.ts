import express, { type NextFunction, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import dotenv from 'dotenv';
import { requireAuth, type AuthRequest } from './src/middleware/auth.ts';
import { adminAuth } from './src/lib/firebase-admin.ts';
import { deleteUserById, getOrCreateUser } from './src/db/users.ts';
import { parseQuantity } from './src/utils/quantity.ts';
import { computeBaselineCalories } from './src/utils/calculations.ts';
import {
  addStoryReply,
  consumeAiRateLimit,
  createCommunityStory,
  deleteCommunityStory,
  deleteDonation,
  deleteImpactLog,
  deleteStoryReply,
  getUserDashboardStats,
  getUserLedger,
  listCommunityStories,
  recordDonation,
  recordImpactLog,
  toggleStoryLike,
  updateDonationPickupStatus,
} from './src/db/repository.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '15mb' }));

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const PRIMARY_MODEL = 'gemini-4-hydrogen';

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी)',
  es: 'Spanish (Español)',
  fr: 'French (Français)',
  ar: 'Arabic (العربية)',
};

function resolveLanguageName(rawLang: unknown, headerLang: unknown): string {
  const code =
    typeof rawLang === 'string' && rawLang in LANGUAGE_NAMES
      ? rawLang
      : typeof headerLang === 'string' && headerLang in LANGUAGE_NAMES
        ? headerLang
        : 'en';
  return LANGUAGE_NAMES[code] ?? 'English';
}

function getErrorInfo(err: any): { statusCode: number; statusText: string; message: string } {
  const rawMsg = typeof err?.message === 'string' ? err.message : '';
  let parsedCode = Number(err?.status || err?.code || 0);
  let parsedStatus = typeof err?.statusText === 'string' ? err.statusText : '';
  let parsedMessage = rawMsg;

  if (rawMsg.startsWith('{')) {
    try {
      const json = JSON.parse(rawMsg);
      const inner = json?.error ?? json;
      if (inner?.code) parsedCode = Number(inner.code);
      if (inner?.status) parsedStatus = String(inner.status);
      if (inner?.message) parsedMessage = String(inner.message);
    } catch {
      // Ignore JSON parse fallback
    }
  }

  return { statusCode: parsedCode, statusText: parsedStatus, message: parsedMessage };
}

function isRetryableGeminiError(err: any): boolean {
  const info = getErrorInfo(err);
  if (info.statusCode === 503 || info.statusCode === 429 || info.statusCode === 500) {
    return true;
  }
  const upper = `${info.statusText} ${info.message}`.toUpperCase();
  return (
    upper.includes('UNAVAILABLE') ||
    upper.includes('HIGH DEMAND') ||
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('RATE LIMIT') ||
    upper.includes('ECONNRESET') ||
    upper.includes('ETIMEDOUT')
  );
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateWithRetry<T>(operation: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (err: any) {
      lastError = err;
      if (attempt < maxRetries && isRetryableGeminiError(err)) {
        const delayMs = 800 * Math.pow(2, attempt) + Math.floor(Math.random() * 250);
        await sleep(delayMs);
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

function sendGeminiError(res: Response, error: any, fallbackMessage: string) {
  const info = getErrorInfo(error);
  const upper = `${info.statusText} ${info.message}`.toUpperCase();

  if (info.statusCode === 503 || upper.includes('UNAVAILABLE') || upper.includes('HIGH DEMAND')) {
    return res.status(503).json({
      error:
        'The AI service is temporarily experiencing high demand. We retried automatically—please try again in a few seconds.',
    });
  }
  if (info.statusCode === 429 || upper.includes('RESOURCE_EXHAUSTED')) {
    return res.status(429).json({
      error: 'AI request quota is temporarily busy. Please wait a few seconds and try again.',
    });
  }
  if (info.statusCode === 403 || upper.includes('PERMISSION_DENIED')) {
    return res.status(502).json({
      error: 'AI service permission error. Please verify server configuration.',
    });
  }

  return res.status(500).json({
    error: info.message && !info.message.startsWith('{') ? info.message : fallbackMessage,
  });
}

// --- Persistent PostgreSQL Sliding-Window Rate Limiter for AI Routes ---
const AI_RATE_WINDOW_MS = 60_000;
const AI_RATE_MAX_REQUESTS = 20;

async function aiRateLimiter(req: AuthRequest, res: Response, next: NextFunction) {
  const key = req.dbUser ? `user:${req.dbUser.id}` : `ip:${req.ip || 'unknown'}`;
  try {
    const result = await consumeAiRateLimit(key, AI_RATE_WINDOW_MS, AI_RATE_MAX_REQUESTS);
    if (!result.allowed) {
      res.setHeader('Retry-After', String(result.retryAfterSec));
      return res.status(429).json({
        error: `Too many AI requests. Please wait ${result.retryAfterSec} seconds and try again.`,
      });
    }
    next();
  } catch (error) {
    console.error('Rate limiter database check failed:', error);
    return res.status(503).json({
      error: 'Service temporarily unavailable. Please try again in a few seconds.',
    });
  }
}

function extractGroundingSources(response: any): Array<{ title: string; uri: string }> {
  const chunks = response?.candidates?.[0]?.groundingMetadata?.groundingChunks;
  if (!Array.isArray(chunks)) return [];
  const seen = new Set<string>();
  const sources: Array<{ title: string; uri: string }> = [];
  for (const chunk of chunks) {
    const uri = chunk?.web?.uri;
    const title = chunk?.web?.title;
    if (typeof uri === 'string' && (uri.startsWith('https://') || uri.startsWith('http://'))) {
      if (!seen.has(uri)) {
        seen.add(uri);
        sources.push({
          title: typeof title === 'string' && title.trim() ? title.trim() : uri,
          uri,
        });
      }
    }
  }
  return sources.slice(0, 6);
}

// --- Auth, Dashboard & Ledger Persistence Endpoints ---

app.post('/api/auth/sync', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser || !req.user) {
      return res.status(401).json({ error: 'User profile unavailable' });
    }
    const syncedUser = await getOrCreateUser(
      req.user.uid,
      req.user.email || req.dbUser.email || '',
      req.user.name ?? req.dbUser.displayName ?? null,
      req.user.picture ?? req.dbUser.photoUrl ?? null
    );
    const stats = await getUserDashboardStats(syncedUser.id);
    res.json({ user: syncedUser, stats });
  } catch (error: any) {
    console.error('Error in /api/auth/sync:', error);
    res.status(500).json({ error: error?.message || 'Failed to sync user profile' });
  }
});

app.delete('/api/account', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser || !req.user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    await deleteUserById(req.dbUser.id);
    try {
      await adminAuth.deleteUser(req.user.uid);
    } catch (authErr: any) {
      console.warn(
        'Firebase Admin user deletion skipped or handled client-side:',
        authErr?.message || authErr
      );
    }
    res.json({ deleted: true });
  } catch (error: any) {
    console.error('Error in DELETE /api/account:', error);
    res.status(500).json({ error: error?.message || 'Failed to delete account' });
  }
});

app.get('/api/dashboard', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const stats = await getUserDashboardStats(req.dbUser.id);
    res.json({ stats });
  } catch (error: any) {
    console.error('Error in /api/dashboard:', error);
    res.status(500).json({ error: error?.message || 'Failed to load dashboard stats' });
  }
});

app.get('/api/ledger', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const impactOffset = Math.max(0, Number(req.query.impactOffset) || 0);
    const donationOffset = Math.max(0, Number(req.query.donationOffset) || 0);
    const ledger = await getUserLedger(req.dbUser.id, {
      impactLimit: limit,
      impactOffset,
      donationLimit: limit,
      donationOffset,
    });
    res.json(ledger);
  } catch (error: any) {
    console.error('Error in GET /api/ledger:', error);
    res.status(500).json({ error: error?.message || 'Failed to load ledger history' });
  }
});

app.post('/api/impact-logs', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const { foodType, quantity, peopleFed, waterSaved, environmentalImpact } = req.body;
    if (!foodType || !quantity) {
      return res.status(400).json({ error: 'foodType and quantity are required' });
    }
    const parsedQty = parseQuantity(String(quantity));
    const log = await recordImpactLog({
      userId: req.dbUser.id,
      foodType: String(foodType).slice(0, 200),
      quantityText: String(quantity).slice(0, 100),
      weightKg: parsedQty.weightKg,
      peopleFed: Math.max(0, Math.round(Number(peopleFed) || 0)),
      waterSaved: String(waterSaved || '0 L').slice(0, 100),
      environmentalImpact: String(environmentalImpact || '').slice(0, 1000),
    });
    const stats = await getUserDashboardStats(req.dbUser.id);
    res.status(201).json({ log, stats });
  } catch (error: any) {
    console.error('Error in POST /api/impact-logs:', error);
    res.status(500).json({ error: error?.message || 'Failed to save impact log' });
  }
});

app.delete('/api/impact-logs/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const logId = Number(req.params.id);
    if (!Number.isInteger(logId) || logId <= 0) {
      return res.status(400).json({ error: 'Invalid impact log ID' });
    }
    const deleted = await deleteImpactLog(logId, req.dbUser.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Impact log not found' });
    }
    const stats = await getUserDashboardStats(req.dbUser.id);
    res.json({ deleted: true, stats });
  } catch (error: any) {
    console.error('Error in DELETE /api/impact-logs/:id:', error);
    res.status(500).json({ error: error?.message || 'Failed to delete impact log' });
  }
});

app.post('/api/donations', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const {
      category,
      foodType,
      quantity,
      condition,
      location,
      peopleFed,
      pickupRequested,
      pickupWindow,
      assignedShelter,
      linkedImpactLogId,
      deduplicateImpact,
    } = req.body;
    if (!foodType || !quantity || (category !== 'human' && category !== 'animal')) {
      return res.status(400).json({ error: 'Valid category, foodType, and quantity are required' });
    }
    const parsedQty = parseQuantity(String(quantity));
    const parsedLinkedId =
      typeof linkedImpactLogId === 'number' && Number.isInteger(linkedImpactLogId) && linkedImpactLogId > 0
        ? linkedImpactLogId
        : undefined;

    const saved = await recordDonation({
      userId: req.dbUser.id,
      category,
      foodType: String(foodType).slice(0, 200),
      quantityText: String(quantity).slice(0, 100),
      weightKg: parsedQty.weightKg,
      condition: condition ? String(condition).slice(0, 100) : undefined,
      location: location ? String(location).slice(0, 200) : undefined,
      peopleFed: Math.max(0, Math.round(Number(peopleFed) || 0)),
      pickupRequested: Boolean(pickupRequested),
      pickupWindow:
        typeof pickupWindow === 'string' && pickupWindow.trim()
          ? pickupWindow.trim().slice(0, 120)
          : undefined,
      assignedShelter:
        typeof assignedShelter === 'string' && assignedShelter.trim()
          ? assignedShelter.trim().slice(0, 160)
          : undefined,
      linkedImpactLogId: parsedLinkedId,
      deduplicateImpact: deduplicateImpact !== false,
    });
    const stats = await getUserDashboardStats(req.dbUser.id);
    res.json({ donation: saved, stats });
  } catch (error: any) {
    console.error('Error in POST /api/donations:', error);
    res.status(500).json({ error: error?.message || 'Failed to record donation' });
  }
});

app.patch('/api/donations/:id/pickup', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const donationId = Number(req.params.id);
    if (!Number.isInteger(donationId) || donationId <= 0) {
      return res.status(400).json({ error: 'Invalid donation ID' });
    }
    const { pickupStatus, pickupWindow, assignedShelter } = req.body;
    if (
      pickupStatus !== 'pending' &&
      pickupStatus !== 'scheduled' &&
      pickupStatus !== 'completed'
    ) {
      return res.status(400).json({ error: 'Invalid pickup status' });
    }

    const updated = await updateDonationPickupStatus(donationId, req.dbUser.id, {
      pickupStatus,
      ...(typeof pickupWindow === 'string'
        ? { pickupWindow: pickupWindow.trim().slice(0, 120) || null }
        : pickupWindow === null
          ? { pickupWindow: null }
          : {}),
      ...(typeof assignedShelter === 'string'
        ? { assignedShelter: assignedShelter.trim().slice(0, 160) || null }
        : assignedShelter === null
          ? { assignedShelter: null }
          : {}),
    });

    if (!updated) {
      return res.status(404).json({ error: 'Donation record not found' });
    }

    const stats = await getUserDashboardStats(req.dbUser.id);
    res.json({ donation: updated, stats });
  } catch (error: any) {
    console.error('Error in PATCH /api/donations/:id/pickup:', error);
    res.status(500).json({ error: error?.message || 'Failed to update pickup status' });
  }
});

app.delete('/api/donations/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const donationId = Number(req.params.id);
    if (!Number.isInteger(donationId) || donationId <= 0) {
      return res.status(400).json({ error: 'Invalid donation ID' });
    }
    const deleted = await deleteDonation(donationId, req.dbUser.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Donation record not found' });
    }
    const stats = await getUserDashboardStats(req.dbUser.id);
    res.json({ deleted: true, stats });
  } catch (error: any) {
    console.error('Error in DELETE /api/donations/:id:', error);
    res.status(500).json({ error: error?.message || 'Failed to delete donation' });
  }
});

app.get('/api/stories', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
    const offset = Math.max(0, Number(req.query.offset) || 0);
    const result = await listCommunityStories(req.dbUser.id, { limit, offset });
    res.json(result);
  } catch (error: any) {
    console.error('Error in GET /api/stories:', error);
    res.status(500).json({ error: error?.message || 'Failed to load stories' });
  }
});

app.post('/api/stories', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const { content, type, impact, location } = req.body;
    if (!content || typeof content !== 'string' || !content.trim()) {
      return res.status(400).json({ error: 'Story content is required' });
    }
    const authorName =
      req.dbUser.displayName || req.dbUser.email.split('@')[0] || 'Community Member';
    const created = await createCommunityStory({
      userId: req.dbUser.id,
      authorName,
      type: typeof type === 'string' && type.trim() ? type.trim() : 'feedback',
      content: content.trim().slice(0, 1000),
      location:
        typeof location === 'string' && location.trim()
          ? location.trim().slice(0, 120)
          : 'Local Area',
      impact:
        typeof impact === 'string' && impact.trim() ? impact.trim().slice(0, 80) : 'Community Update',
    });
    res.status(201).json({ story: created });
  } catch (error: any) {
    console.error('Error in POST /api/stories:', error);
    res.status(500).json({ error: error?.message || 'Failed to publish story' });
  }
});

app.delete('/api/stories/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const storyId = Number(req.params.id);
    if (!Number.isInteger(storyId) || storyId <= 0) {
      return res.status(400).json({ error: 'Invalid story ID' });
    }
    const deleted = await deleteCommunityStory(storyId, req.dbUser.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ error: 'Story not found or you do not have permission to delete it' });
    }
    res.json({ deleted: true });
  } catch (error: any) {
    console.error('Error in DELETE /api/stories/:id:', error);
    res.status(500).json({ error: error?.message || 'Failed to delete story' });
  }
});

app.post('/api/stories/:id/like', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const storyId = Number(req.params.id);
    if (!Number.isInteger(storyId) || storyId <= 0) {
      return res.status(400).json({ error: 'Invalid story ID' });
    }
    const result = await toggleStoryLike(storyId, req.dbUser.id);
    res.json(result);
  } catch (error: any) {
    console.error('Error in POST /api/stories/:id/like:', error);
    res.status(500).json({ error: error?.message || 'Failed to toggle like' });
  }
});

app.post('/api/stories/:id/replies', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const storyId = Number(req.params.id);
    const { content } = req.body;
    if (!Number.isInteger(storyId) || storyId <= 0) {
      return res.status(400).json({ error: 'Invalid story ID' });
    }
    if (!content || typeof content !== 'string' || !content.trim()) {
      return res.status(400).json({ error: 'Reply content is required' });
    }
    const authorName =
      req.dbUser.displayName || req.dbUser.email.split('@')[0] || 'Community Member';
    const reply = await addStoryReply({
      storyId,
      userId: req.dbUser.id,
      authorName,
      content: content.trim().slice(0, 500),
    });
    res.status(201).json({ reply });
  } catch (error: any) {
    console.error('Error in POST /api/stories/:id/replies:', error);
    res.status(500).json({ error: error?.message || 'Failed to post reply' });
  }
});

app.delete('/api/stories/:storyId/replies/:replyId', requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
    const storyId = Number(req.params.storyId);
    const replyId = Number(req.params.replyId);
    if (!Number.isInteger(storyId) || storyId <= 0 || !Number.isInteger(replyId) || replyId <= 0) {
      return res.status(400).json({ error: 'Invalid story or reply ID' });
    }
    const deleted = await deleteStoryReply(storyId, replyId, req.dbUser.id);
    if (!deleted) {
      return res
        .status(404)
        .json({ error: 'Reply not found or you do not have permission to delete it' });
    }
    res.json({ deleted: true });
  } catch (error: any) {
    console.error('Error in DELETE /api/stories/:storyId/replies/:replyId:', error);
    res.status(500).json({ error: error?.message || 'Failed to delete reply' });
  }
});

// --- Gemini AI Endpoints (Server-Side, Rate-Limited, Auto-Retry, Multilingual) ---

// 1. Analyze Food Waste Impact
app.post(
  '/api/gemini/analyze-impact',
  requireAuth,
  aiRateLimiter,
  async (req: AuthRequest, res) => {
    try {
      if (!req.dbUser) return res.status(401).json({ error: 'Unauthorized' });
      const { foodType, quantity, saveToLedger, language } = req.body;
      if (!foodType || !quantity) {
        return res.status(400).json({ error: 'foodType and quantity are required' });
      }
      const languageName = resolveLanguageName(language, req.headers['x-app-language']);
      const parsedQty = parseQuantity(String(quantity));
      const qtyHint = parsedQty.isWeightUnit
        ? `(measured weight: ${parsedQty.weightKg} kg)`
        : parsedQty.unitCount > 0
          ? `(counted as ${parsedQty.unitCount} items)`
          : '';

      const prompt = `Analyze the impact of wasting ${quantity} ${qtyHint} of ${foodType}. 
Provide:
1. Estimated number of people it could feed.
2. Environmental resources used (water in liters, farming effort/CO2).
3. A short emotional message encouraging not to waste food.
Write all text fields (waterSaved, environmentalImpact, emotionalMessage) in ${languageName}.
Return the response in JSON format.`;

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                peopleFed: { type: Type.NUMBER, description: 'Number of people this could feed' },
                waterSaved: { type: Type.STRING, description: 'Water used in liters' },
                environmentalImpact: {
                  type: Type.STRING,
                  description: 'Brief description of farming effort/CO2',
                },
                emotionalMessage: { type: Type.STRING, description: 'Encouraging message' },
              },
              required: ['peopleFed', 'waterSaved', 'environmentalImpact', 'emotionalMessage'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      const shouldSave = Boolean(saveToLedger);

      if (shouldSave) {
        const parsedQty = parseQuantity(String(quantity));
        await recordImpactLog({
          userId: req.dbUser.id,
          foodType: String(foodType).slice(0, 200),
          quantityText: String(quantity).slice(0, 100),
          weightKg: parsedQty.weightKg,
          peopleFed: Math.max(0, Math.round(Number(parsed.peopleFed) || 0)),
          waterSaved: String(parsed.waterSaved || '0 L').slice(0, 100),
          environmentalImpact: String(parsed.environmentalImpact || '').slice(0, 1000),
        });
        const stats = await getUserDashboardStats(req.dbUser.id);
        return res.json({ ...parsed, savedToLedger: true, stats });
      }

      res.json({ ...parsed, savedToLedger: false });
    } catch (error: any) {
      console.error('Error in analyze-impact:', error);
      return sendGeminiError(res, error, 'Failed to analyze food waste impact.');
    }
  }
);

// 2. Analyze Product Health (Structured Analysis + Live Google Search Grounding)
app.post(
  '/api/gemini/analyze-health',
  requireAuth,
  aiRateLimiter,
  async (req: AuthRequest, res) => {
    try {
      const { productName, imageData, location, language } = req.body;
      if (!productName && !imageData) {
        return res.status(400).json({ error: 'productName or imageData is required' });
      }
      const languageName = resolveLanguageName(language, req.headers['x-app-language']);

      const promptText = `Analyze the health impact of this food product: ${productName || 'Uploaded food item'}. 
Identify if it's healthy, moderately healthy, or unhealthy (keep the JSON enum field healthStatus strictly one of: "Healthy", "Moderately Healthy", "Unhealthy"). 
Mention harmful ingredients (sugar, sodium, preservatives). 
Explain health effects and suggest 2-3 healthier alternatives. 

CRITICAL: Prioritize suggesting healthier alternatives that are commonly found in local markets, neighborhood grocery stores, or typical households (e.g., local grains, seasonal fruits, common pulses) rather than expensive or 'exotic' health foods. 
${location ? `Consider the user's location: ${location} to suggest region-specific local produce.` : ''}

Write productName, harmfulIngredients, healthEffects, and alternatives in ${languageName}.
Provide a health score from 0 to 100.
Return JSON.`;

      const parts: any[] = [{ text: promptText }];

      if (imageData && typeof imageData === 'string') {
        const mimeMatch = imageData.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
        const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
        const base64Data = imageData.includes(',') ? imageData.split(',')[1] : imageData;
        parts.push({
          inlineData: {
            mimeType,
            data: base64Data,
          },
        });
      }

      const structuredPromise = generateWithRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: { parts },
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                productName: { type: Type.STRING },
                healthStatus: {
                  type: Type.STRING,
                  enum: ['Healthy', 'Moderately Healthy', 'Unhealthy'],
                },
                harmfulIngredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                healthEffects: { type: Type.STRING },
                alternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
                healthScore: { type: Type.NUMBER },
              },
              required: [
                'productName',
                'healthStatus',
                'harmfulIngredients',
                'healthEffects',
                'alternatives',
                'healthScore',
              ],
            },
          },
        })
      );

      const searchQueryTarget =
        typeof productName === 'string' && productName.trim() ? productName.trim() : null;

      const searchPromise = searchQueryTarget
        ? generateWithRetry(() =>
            ai.models.generateContent({
              model: PRIMARY_MODEL,
              contents: `Check recent nutrition facts, ingredient safety advisories, or active food recalls for "${searchQueryTarget}"${location ? ` in or near ${location}` : ''}. Summarize key current findings concisely in 2-3 plain sentences in ${languageName}.`,
              config: {
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                tools: [{ googleSearch: {} }],
              },
            })
          ).catch((err) => {
            console.warn('Search grounding for health check skipped:', err?.message || err);
            return null;
          })
        : Promise.resolve(null);

      const [structuredResponse, searchResponse] = await Promise.all([
        structuredPromise,
        searchPromise,
      ]);

      const parsed = JSON.parse((structuredResponse.text ?? '{}').trim());
      const liveSources = searchResponse ? extractGroundingSources(searchResponse) : [];
      const liveSearchSummary = searchResponse?.text?.trim() || '';

      res.json({
        ...parsed,
        liveSearchSummary,
        liveSources,
      });
    } catch (error: any) {
      console.error('Error in analyze-health:', error);
      return sendGeminiError(res, error, 'Failed to analyze product health.');
    }
  }
);

// 3. Calculate Portions
app.post(
  '/api/gemini/calculate-portions',
  requireAuth,
  aiRateLimiter,
  async (req: AuthRequest, res) => {
    try {
      const { age, weight, activityLevel, location, language } = req.body;
      const parsedAge = Number(age);
      const parsedWeight = Number(weight);
      if (
        !Number.isFinite(parsedAge) ||
        parsedAge <= 0 ||
        parsedAge > 120 ||
        !Number.isFinite(parsedWeight) ||
        parsedWeight <= 0 ||
        parsedWeight > 400
      ) {
        return res.status(400).json({ error: 'Valid positive age and weight are required' });
      }

      const languageName = resolveLanguageName(language, req.headers['x-app-language']);
      const baselineCalories = computeBaselineCalories(
        parsedAge,
        parsedWeight,
        String(activityLevel || 'moderate')
      );

      const prompt = `Provide personalized daily portion sizes for a ${parsedAge} year old person weighing ${parsedWeight}kg with ${activityLevel || 'moderate'} activity level.
Target daily calorie baseline: ${baselineCalories} kcal/day. Keep your meal plan and dailyIntakeDescription closely aligned with ${baselineCalories} kcal/day.
Explain how overeating affects health and encourage balanced eating.
Also, translate ${baselineCalories} kcal/day into a simple "daily intake" description (e.g., "This is roughly equivalent to 3 balanced meals and 2 small snacks").

CRITICAL: Prioritize portion suggestions and meal descriptions that use ingredients commonly found in local markets and typical households.
${location ? `Consider the user's location: ${location} for local food availability.` : ''}

Write all human-readable text fields (dailyIntakeDescription, portionSuggestions, healthAdvice, encouragement) in ${languageName}.
Make the explanations brief but detailed enough for anyone to understand easily.
Return JSON.`;

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                calories: { type: Type.NUMBER },
                dailyIntakeDescription: {
                  type: Type.STRING,
                  description: 'Simple explanation of what these calories look like in terms of meals',
                },
                portionSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                healthAdvice: { type: Type.STRING },
                encouragement: { type: Type.STRING },
              },
              required: [
                'calories',
                'dailyIntakeDescription',
                'portionSuggestions',
                'healthAdvice',
                'encouragement',
              ],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        ...parsed,
        calories: baselineCalories,
      });
    } catch (error: any) {
      console.error('Error in calculate-portions:', error);
      return sendGeminiError(res, error, 'Failed to calculate portions.');
    }
  }
);

// 4. Analyze Donation Safety
app.post(
  '/api/gemini/analyze-donation-safety',
  requireAuth,
  aiRateLimiter,
  async (req: AuthRequest, res) => {
    try {
      const { foodType, quantity, condition, language } = req.body;
      if (!foodType || !quantity) {
        return res.status(400).json({ error: 'foodType and quantity are required' });
      }
      const languageName = resolveLanguageName(language, req.headers['x-app-language']);
      const parsedQty = parseQuantity(String(quantity));
      const qtyHint = parsedQty.isWeightUnit
        ? `(measured weight: ${parsedQty.weightKg} kg)`
        : parsedQty.unitCount > 0
          ? `(counted as ${parsedQty.unitCount} items)`
          : '';

      const prompt = `Analyze if ${quantity} ${qtyHint} of ${foodType} in ${condition || 'good'} condition is safe for human donation.
Estimate people fed, safety precautions, and if it's suitable for humans.
Write precautions and safetyMessage in ${languageName} in a clear, practical way anyone can understand.
Return JSON.`;

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                isSafe: { type: Type.BOOLEAN },
                peopleFed: { type: Type.NUMBER },
                precautions: { type: Type.ARRAY, items: { type: Type.STRING } },
                safetyMessage: { type: Type.STRING },
              },
              required: ['isSafe', 'peopleFed', 'precautions', 'safetyMessage'],
            },
          },
        })
      );

      res.json(JSON.parse((response.text ?? '{}').trim()));
    } catch (error: any) {
      console.error('Error in analyze-donation-safety:', error);
      return sendGeminiError(res, error, 'Failed to analyze donation safety.');
    }
  }
);

// 5. Suggest Animal Feeding
app.post(
  '/api/gemini/suggest-animal-feeding',
  requireAuth,
  aiRateLimiter,
  async (req: AuthRequest, res) => {
    try {
      const { foodType, language } = req.body;
      if (!foodType) {
        return res.status(400).json({ error: 'foodType is required' });
      }
      const languageName = resolveLanguageName(language, req.headers['x-app-language']);

      const prompt = `Suggest which animals (cows, dogs, birds, etc.) can safely eat ${foodType} if it's not suitable for human donation. 
If the food is dangerous or toxic for ALL animals (like moldy food, chocolate for dogs, etc.), return an empty array for suitableAnimals and provide a strong warning in generalAdvice.
Explain precautions for each suitable animal.
Write animal names, precautions, and generalAdvice in ${languageName}.
Return JSON.`;

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                suitableAnimals: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      animal: { type: Type.STRING },
                      precaution: { type: Type.STRING },
                    },
                    required: ['animal', 'precaution'],
                  },
                },
                generalAdvice: { type: Type.STRING },
              },
              required: ['suitableAnimals', 'generalAdvice'],
            },
          },
        })
      );

      res.json(JSON.parse((response.text ?? '{}').trim()));
    } catch (error: any) {
      console.error('Error in suggest-animal-feeding:', error);
      return sendGeminiError(res, error, 'Failed to suggest animal feeding.');
    }
  }
);

// 6. Live Google Search Grounding for Nearby Food Banks & Animal Shelters
app.post(
  '/api/gemini/search-shelters',
  requireAuth,
  aiRateLimiter,
  async (req: AuthRequest, res) => {
    try {
      const { location, category, foodType, language } = req.body;
      if (!location || typeof location !== 'string' || !location.trim()) {
        return res.status(400).json({ error: 'Please enter or detect a location first.' });
      }
      const languageName = resolveLanguageName(language, req.headers['x-app-language']);

      const targetType =
        category === 'animal'
          ? 'animal shelters, gaushalas, humane societies, or wildlife rescues that accept safe animal food donations'
          : 'food banks, community kitchens, hunger relief NGOs, or local food pantries accepting surplus food donations';

      const prompt = `Find real, active ${targetType} near "${location.trim()}"${foodType ? ` suitable for donating ${foodType}` : ''}.
List 3 to 5 verified organizations with a brief 1-sentence note on each (what they accept or how to contact/drop off). Write the response in ${languageName}, concise and practical.`;

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            tools: [{ googleSearch: {} }],
          },
        })
      );

      const summary = (response.text ?? '').trim();
      const sources = extractGroundingSources(response);

      res.json({ summary, sources });
    } catch (error: any) {
      console.error('Error in search-shelters:', error);
      return sendGeminiError(res, error, 'Failed to search nearby centers.');
    }
  }
);

// Setup Vite middleware for development, or static files for production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';
  const PORT = Number(process.env.PORT) || 3000;

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
