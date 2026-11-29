import { and, desc, eq, gt, inArray, lt, sql } from 'drizzle-orm';
import { db } from './index.ts';
import { aiRateEvents, donations, impactLogs, stories, storyLikes, storyReplies } from './schema.ts';
import { computeDashboardStatsFromRows } from '../utils/calculations.ts';
import type { PickupStatus } from '../types/hub.ts';

const STARTER_STORIES = [
  {
    authorName: 'Sarah J.',
    type: 'donation',
    content:
      "Just shared 5kg of surplus rice and lentils from our community event. A local NGO picked it up within 20 minutes! So glad it didn't go to waste.",
    location: 'Downtown Area',
    impact: '15 meals provided',
    likesCount: 24,
  },
  {
    authorName: 'Mike R.',
    type: 'health',
    content:
      'Used the Health Analyzer on some older spinach. Found out it was still great for a smoothie! Saved me from throwing away perfectly good nutrients.',
    location: 'Westside',
    impact: 'Zero Waste Win',
    likesCount: 12,
  },
  {
    authorName: 'Green NGO',
    type: 'feedback',
    content:
      "Big thanks to the gig workers in the North District. We've collected over 50kg of food today thanks to your quick sharing on the Hub!",
    location: 'North District',
    impact: 'Community Hero',
    likesCount: 56,
  },
  {
    authorName: 'Priya K.',
    type: 'portion',
    content:
      'The Portion Calculator is a game changer. I used to cook way too much pasta, but today I made exactly what we needed. No leftovers, no waste!',
    location: 'East Heights',
    impact: 'Smart Cooking',
    likesCount: 18,
  },
];

let seededChecked = false;
let seedInFlight: Promise<void> | null = null;

export async function ensureStarterStories() {
  if (seededChecked) return;
  if (seedInFlight) return seedInFlight;

  seedInFlight = (async () => {
    try {
      await db.transaction(async (tx) => {
        await tx.execute(sql`SELECT pg_advisory_xact_lock(98451234)`);
        const existing = await tx.select({ id: stories.id }).from(stories).limit(1);
        if (existing.length === 0) {
          await tx.insert(stories).values(STARTER_STORIES);
        }
      });
      seededChecked = true;
    } catch (error) {
      console.error('Database error seeding stories:', error);
    } finally {
      seedInFlight = null;
    }
  })();

  return seedInFlight;
}

export async function consumeAiRateLimit(
  bucketKey: string,
  windowMs: number = 60_000,
  maxRequests: number = 20
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const now = new Date();
  const windowStart = new Date(now.getTime() - windowMs);

  return db.transaction(async (tx) => {
    await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${bucketKey}))`);
    await tx
      .delete(aiRateEvents)
      .where(and(eq(aiRateEvents.bucketKey, bucketKey), lt(aiRateEvents.createdAt, windowStart)));

    const activeRows = await tx
      .select({ createdAt: aiRateEvents.createdAt })
      .from(aiRateEvents)
      .where(and(eq(aiRateEvents.bucketKey, bucketKey), gt(aiRateEvents.createdAt, windowStart)))
      .orderBy(aiRateEvents.createdAt);

    if (activeRows.length >= maxRequests) {
      const oldest = activeRows[0]?.createdAt ?? now;
      const retryAfterSec = Math.max(
        1,
        Math.ceil((oldest.getTime() + windowMs - now.getTime()) / 1000)
      );
      return { allowed: false, retryAfterSec };
    }

    await tx.insert(aiRateEvents).values({
      bucketKey,
      createdAt: now,
    });

    return { allowed: true, retryAfterSec: 0 };
  });
}

export async function getUserDashboardStats(userId: number) {
  try {
    const [impactRows, donationRows] = await Promise.all([
      db
        .select({
          id: impactLogs.id,
          weightKg: impactLogs.weightKg,
          quantityText: impactLogs.quantityText,
          peopleFed: impactLogs.peopleFed,
        })
        .from(impactLogs)
        .where(eq(impactLogs.userId, userId)),
      db
        .select({
          category: donations.category,
          weightKg: donations.weightKg,
          quantityText: donations.quantityText,
          peopleFed: donations.peopleFed,
          linkedImpactLogId: donations.linkedImpactLogId,
        })
        .from(donations)
        .where(eq(donations.userId, userId)),
    ]);

    return computeDashboardStatsFromRows(impactRows, donationRows);
  } catch (error) {
    console.error('Database error in getUserDashboardStats:', error);
    throw new Error('Failed to load dashboard statistics.', { cause: error });
  }
}

export async function getUserLedger(
  userId: number,
  options?: {
    impactLimit?: number;
    impactOffset?: number;
    donationLimit?: number;
    donationOffset?: number;
  }
) {
  const impactLimit = Math.min(50, Math.max(1, options?.impactLimit ?? 20));
  const impactOffset = Math.max(0, options?.impactOffset ?? 0);
  const donationLimit = Math.min(50, Math.max(1, options?.donationLimit ?? 20));
  const donationOffset = Math.max(0, options?.donationOffset ?? 0);

  try {
    const [impactRows, donationRows] = await Promise.all([
      db
        .select()
        .from(impactLogs)
        .where(eq(impactLogs.userId, userId))
        .orderBy(desc(impactLogs.createdAt), desc(impactLogs.id))
        .limit(impactLimit + 1)
        .offset(impactOffset),
      db
        .select()
        .from(donations)
        .where(eq(donations.userId, userId))
        .orderBy(desc(donations.createdAt), desc(donations.id))
        .limit(donationLimit + 1)
        .offset(donationOffset),
    ]);

    const hasMoreImpact = impactRows.length > impactLimit;
    const hasMoreDonations = donationRows.length > donationLimit;

    return {
      impactLogs: impactRows.slice(0, impactLimit).map((row) => ({
        id: row.id,
        foodType: row.foodType,
        quantityText: row.quantityText,
        weightKg: row.weightKg,
        peopleFed: row.peopleFed,
        waterSaved: row.waterSaved,
        environmentalImpact: row.environmentalImpact,
        createdAt: row.createdAt.toISOString(),
      })),
      donations: donationRows.slice(0, donationLimit).map((row) => ({
        id: row.id,
        category: row.category as 'human' | 'animal',
        foodType: row.foodType,
        quantityText: row.quantityText,
        weightKg: row.weightKg,
        condition: row.condition,
        location: row.location,
        peopleFed: row.peopleFed,
        pickupRequested: row.pickupRequested,
        pickupStatus: (row.pickupStatus as PickupStatus) || (row.pickupRequested ? 'pending' : 'none'),
        pickupWindow: row.pickupWindow ?? null,
        assignedShelter: row.assignedShelter ?? null,
        linkedImpactLogId: row.linkedImpactLogId ?? null,
        createdAt: row.createdAt.toISOString(),
      })),
      hasMoreImpact,
      hasMoreDonations,
    };
  } catch (error) {
    console.error('Database error in getUserLedger:', error);
    throw new Error('Failed to load your ledger history.', { cause: error });
  }
}

export async function recordImpactLog(input: {
  userId: number;
  foodType: string;
  quantityText: string;
  weightKg: number;
  peopleFed: number;
  waterSaved: string;
  environmentalImpact: string;
}) {
  try {
    const [inserted] = await db
      .insert(impactLogs)
      .values({
        userId: input.userId,
        foodType: input.foodType,
        quantityText: input.quantityText,
        weightKg: input.weightKg,
        peopleFed: input.peopleFed,
        waterSaved: input.waterSaved,
        environmentalImpact: input.environmentalImpact,
      })
      .returning();
    return inserted;
  } catch (error) {
    console.error('Database error in recordImpactLog:', error);
    throw new Error('Failed to record impact log.', { cause: error });
  }
}

export async function deleteImpactLog(id: number, userId: number): Promise<boolean> {
  try {
    const deleted = await db
      .delete(impactLogs)
      .where(and(eq(impactLogs.id, id), eq(impactLogs.userId, userId)))
      .returning({ id: impactLogs.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Database error in deleteImpactLog:', error);
    throw new Error('Failed to delete impact log.', { cause: error });
  }
}

export async function recordDonation(input: {
  userId: number;
  category: 'human' | 'animal';
  foodType: string;
  quantityText: string;
  weightKg: number;
  condition?: string;
  location?: string;
  peopleFed?: number;
  pickupRequested?: boolean;
  pickupWindow?: string;
  assignedShelter?: string;
  linkedImpactLogId?: number;
  deduplicateImpact?: boolean;
}) {
  try {
    const row = await db.transaction(async (tx) => {
      let resolvedLinkedId: number | null = null;

      if (typeof input.linkedImpactLogId === 'number' && input.linkedImpactLogId > 0) {
        const [ownedLog] = await tx
          .select({ id: impactLogs.id })
          .from(impactLogs)
          .where(and(eq(impactLogs.id, input.linkedImpactLogId), eq(impactLogs.userId, input.userId)))
          .limit(1);
        if (ownedLog) {
          resolvedLinkedId = ownedLog.id;
        }
      } else if (input.deduplicateImpact !== false) {
        const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const normalizedFood = input.foodType.trim().toLowerCase();
        const normalizedQty = input.quantityText.trim().toLowerCase();

        const [recentMatch] = await tx
          .select({ id: impactLogs.id })
          .from(impactLogs)
          .where(
            and(
              eq(impactLogs.userId, input.userId),
              gt(impactLogs.createdAt, cutoff),
              sql`LOWER(TRIM(${impactLogs.foodType})) = ${normalizedFood}`,
              sql`LOWER(TRIM(${impactLogs.quantityText})) = ${normalizedQty}`,
              sql`NOT EXISTS (
                SELECT 1 FROM donations d2 WHERE d2.linked_impact_log_id = ${impactLogs.id}
              )`
            )
          )
          .orderBy(desc(impactLogs.createdAt), desc(impactLogs.id))
          .limit(1);

        if (recentMatch) {
          resolvedLinkedId = recentMatch.id;
        }
      }

      const pickupRequested = Boolean(input.pickupRequested);
      const pickupStatus: PickupStatus = pickupRequested ? 'pending' : 'none';

      const [inserted] = await tx
        .insert(donations)
        .values({
          userId: input.userId,
          category: input.category,
          foodType: input.foodType,
          quantityText: input.quantityText,
          weightKg: input.weightKg,
          condition: input.condition ?? null,
          location: input.location ?? null,
          peopleFed: input.peopleFed ?? 0,
          pickupRequested,
          pickupStatus,
          pickupWindow: input.pickupWindow ? input.pickupWindow.trim() : null,
          assignedShelter: input.assignedShelter ? input.assignedShelter.trim() : null,
          linkedImpactLogId: resolvedLinkedId,
        })
        .returning();

      return inserted;
    });

    return {
      id: row.id,
      category: row.category as 'human' | 'animal',
      foodType: row.foodType,
      quantityText: row.quantityText,
      weightKg: row.weightKg,
      condition: row.condition,
      location: row.location,
      peopleFed: row.peopleFed,
      pickupRequested: row.pickupRequested,
      pickupStatus: (row.pickupStatus as PickupStatus) || 'none',
      pickupWindow: row.pickupWindow ?? null,
      assignedShelter: row.assignedShelter ?? null,
      linkedImpactLogId: row.linkedImpactLogId ?? null,
      createdAt: row.createdAt.toISOString(),
    };
  } catch (error) {
    console.error('Database error in recordDonation:', error);
    throw new Error('Failed to record donation.', { cause: error });
  }
}

export async function updateDonationPickupStatus(
  id: number,
  userId: number,
  updates: {
    pickupStatus: 'pending' | 'scheduled' | 'completed';
    pickupWindow?: string | null;
    assignedShelter?: string | null;
  }
) {
  try {
    const [updated] = await db
      .update(donations)
      .set({
        pickupRequested: true,
        pickupStatus: updates.pickupStatus,
        ...(updates.pickupWindow !== undefined ? { pickupWindow: updates.pickupWindow } : {}),
        ...(updates.assignedShelter !== undefined
          ? { assignedShelter: updates.assignedShelter }
          : {}),
      })
      .where(and(eq(donations.id, id), eq(donations.userId, userId)))
      .returning();

    if (!updated) return null;

    return {
      id: updated.id,
      category: updated.category as 'human' | 'animal',
      foodType: updated.foodType,
      quantityText: updated.quantityText,
      weightKg: updated.weightKg,
      condition: updated.condition,
      location: updated.location,
      peopleFed: updated.peopleFed,
      pickupRequested: updated.pickupRequested,
      pickupStatus: (updated.pickupStatus as PickupStatus) || 'pending',
      pickupWindow: updated.pickupWindow ?? null,
      assignedShelter: updated.assignedShelter ?? null,
      linkedImpactLogId: updated.linkedImpactLogId ?? null,
      createdAt: updated.createdAt.toISOString(),
    };
  } catch (error) {
    console.error('Database error in updateDonationPickupStatus:', error);
    throw new Error('Failed to update pickup status.', { cause: error });
  }
}

export async function deleteDonation(id: number, userId: number): Promise<boolean> {
  try {
    const deleted = await db
      .delete(donations)
      .where(and(eq(donations.id, id), eq(donations.userId, userId)))
      .returning({ id: donations.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Database error in deleteDonation:', error);
    throw new Error('Failed to delete donation.', { cause: error });
  }
}

export async function listCommunityStories(
  currentUserId: number,
  options?: { limit?: number; offset?: number }
) {
  const limit = Math.min(50, Math.max(1, options?.limit ?? 20));
  const offset = Math.max(0, options?.offset ?? 0);

  try {
    await ensureStarterStories();
    const rawStoryRows = await db
      .select()
      .from(stories)
      .orderBy(desc(stories.createdAt), desc(stories.id))
      .limit(limit + 1)
      .offset(offset);

    const hasMore = rawStoryRows.length > limit;
    const storyRows = rawStoryRows.slice(0, limit);

    if (storyRows.length === 0) {
      return { stories: [], hasMore: false };
    }

    const storyIds = storyRows.map((s) => s.id);

    const userLikes = await db
      .select({ storyId: storyLikes.storyId })
      .from(storyLikes)
      .where(and(eq(storyLikes.userId, currentUserId), inArray(storyLikes.storyId, storyIds)));

    const likedSet = new Set(userLikes.map((l) => l.storyId));

    const replyRows = await db
      .select()
      .from(storyReplies)
      .where(inArray(storyReplies.storyId, storyIds))
      .orderBy(storyReplies.createdAt);

    const repliesByStory = new Map<number, typeof replyRows>();
    for (const r of replyRows) {
      const list = repliesByStory.get(r.storyId) ?? [];
      list.push(r);
      repliesByStory.set(r.storyId, list);
    }

    return {
      stories: storyRows.map((s) => ({
        id: s.id,
        user: s.authorName,
        type: s.type,
        content: s.content,
        location: s.location,
        impact: s.impact,
        likes: s.likesCount,
        likedByMe: likedSet.has(s.id),
        isOwner: s.userId === currentUserId,
        createdAt: s.createdAt.toISOString(),
        replies: (repliesByStory.get(s.id) ?? []).map((r) => ({
          id: r.id,
          authorName: r.authorName,
          content: r.content,
          createdAt: r.createdAt.toISOString(),
          isOwner: r.userId === currentUserId,
        })),
      })),
      hasMore,
    };
  } catch (error) {
    console.error('Database error in listCommunityStories:', error);
    throw new Error('Failed to load Community Pulse stories.', { cause: error });
  }
}

export async function createCommunityStory(input: {
  userId: number;
  authorName: string;
  type: string;
  content: string;
  location: string;
  impact: string;
}) {
  try {
    const [inserted] = await db
      .insert(stories)
      .values({
        userId: input.userId,
        authorName: input.authorName,
        type: input.type,
        content: input.content,
        location: input.location,
        impact: input.impact,
        likesCount: 0,
      })
      .returning();

    return {
      id: inserted.id,
      user: inserted.authorName,
      type: inserted.type,
      content: inserted.content,
      location: inserted.location,
      impact: inserted.impact,
      likes: inserted.likesCount,
      likedByMe: false,
      isOwner: true,
      createdAt: inserted.createdAt.toISOString(),
      replies: [],
    };
  } catch (error) {
    console.error('Database error in createCommunityStory:', error);
    throw new Error('Failed to publish story.', { cause: error });
  }
}

export async function deleteCommunityStory(storyId: number, userId: number): Promise<boolean> {
  try {
    const deleted = await db
      .delete(stories)
      .where(and(eq(stories.id, storyId), eq(stories.userId, userId)))
      .returning({ id: stories.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Database error in deleteCommunityStory:', error);
    throw new Error('Failed to delete story.', { cause: error });
  }
}

export async function toggleStoryLike(storyId: number, userId: number) {
  try {
    return await db.transaction(async (tx) => {
      const deleted = await tx
        .delete(storyLikes)
        .where(and(eq(storyLikes.storyId, storyId), eq(storyLikes.userId, userId)))
        .returning({ id: storyLikes.id });

      if (deleted.length > 0) {
        const [updated] = await tx
          .update(stories)
          .set({ likesCount: sql`GREATEST(${stories.likesCount} - 1, 0)` })
          .where(eq(stories.id, storyId))
          .returning({ likesCount: stories.likesCount });
        return { likedByMe: false, likes: updated?.likesCount ?? 0 };
      }

      const inserted = await tx
        .insert(storyLikes)
        .values({ storyId, userId })
        .onConflictDoNothing({ target: [storyLikes.storyId, storyLikes.userId] })
        .returning({ id: storyLikes.id });

      if (inserted.length > 0) {
        const [updated] = await tx
          .update(stories)
          .set({ likesCount: sql`${stories.likesCount} + 1` })
          .where(eq(stories.id, storyId))
          .returning({ likesCount: stories.likesCount });
        return { likedByMe: true, likes: updated?.likesCount ?? 0 };
      }

      const [current] = await tx
        .select({ likesCount: stories.likesCount })
        .from(stories)
        .where(eq(stories.id, storyId))
        .limit(1);
      return { likedByMe: true, likes: current?.likesCount ?? 0 };
    });
  } catch (error) {
    console.error('Database error in toggleStoryLike:', error);
    throw new Error('Failed to update story like.', { cause: error });
  }
}

export async function addStoryReply(input: {
  storyId: number;
  userId: number;
  authorName: string;
  content: string;
}) {
  try {
    const [inserted] = await db
      .insert(storyReplies)
      .values({
        storyId: input.storyId,
        userId: input.userId,
        authorName: input.authorName,
        content: input.content,
      })
      .returning();
    return {
      id: inserted.id,
      authorName: inserted.authorName,
      content: inserted.content,
      createdAt: inserted.createdAt.toISOString(),
      isOwner: true,
    };
  } catch (error) {
    console.error('Database error in addStoryReply:', error);
    throw new Error('Failed to post reply.', { cause: error });
  }
}

export async function deleteStoryReply(
  storyId: number,
  replyId: number,
  userId: number
): Promise<boolean> {
  try {
    const deleted = await db
      .delete(storyReplies)
      .where(
        and(
          eq(storyReplies.id, replyId),
          eq(storyReplies.storyId, storyId),
          eq(storyReplies.userId, userId)
        )
      )
      .returning({ id: storyReplies.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Database error in deleteStoryReply:', error);
    throw new Error('Failed to delete reply.', { cause: error });
  }
}
