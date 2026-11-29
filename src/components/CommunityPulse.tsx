import React, { useState } from 'react';
import {
  AlertCircle,
  Clock,
  MapPin,
  MessageSquare,
  RefreshCw,
  Search,
  Send,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { usePreferences } from '../contexts/PreferencesContext';
import {
  deleteCommunityStoryApi,
  deleteStoryReplyApi,
  postStoryReplyApi,
  publishCommunityStory,
  toggleStoryLikeApi,
} from '../services/geminiService';
import type { CommunityStory } from '../types/hub';
import { formatRelativeTime } from '../utils/quantity';

export function CommunityPulse({
  stories,
  setStories,
  loading,
  refreshing = false,
  hasMore = false,
  loadingMore = false,
  error,
  onRetry,
  onRefresh,
  onLoadMore,
  userLabel,
}: {
  stories: CommunityStory[];
  setStories: React.Dispatch<React.SetStateAction<CommunityStory[]>>;
  loading: boolean;
  refreshing?: boolean;
  hasMore?: boolean;
  loadingMore?: boolean;
  error: string | null;
  onRetry: () => Promise<void>;
  onRefresh?: () => Promise<void>;
  onLoadMore?: () => Promise<void>;
  userLabel: string;
}) {
  const { t, language, defaultLocation } = usePreferences();
  const [newStory, setNewStory] = useState('');
  const [storyLocation, setStoryLocation] = useState(defaultLocation);
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [replyOpenId, setReplyOpenId] = useState<number | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [replySubmitting, setReplySubmitting] = useState(false);
  const [confirmDeleteStoryId, setConfirmDeleteStoryId] = useState<number | null>(null);
  const [deletingStoryId, setDeletingStoryId] = useState<number | null>(null);
  const [deletingReplyId, setDeletingReplyId] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<
    'all' | 'donation' | 'health' | 'animal' | 'feedback'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handlePost = async () => {
    if (!newStory.trim()) return;
    setIsPosting(true);
    setActionError(null);
    try {
      const created = await publishCommunityStory({
        content: newStory.trim(),
        type: 'feedback',
        impact: t.share.impactCommunityLabel,
        location: storyLocation.trim() || 'Local Area',
      });
      setStories((prev) => [created, ...prev]);
      setNewStory('');
      setStoryLocation('');
      setShowLocationInput(false);
    } catch (err: any) {
      setActionError(err?.message || t.errors.storyPostFailed);
    } finally {
      setIsPosting(false);
    }
  };

  const handleLike = async (storyId: number) => {
    try {
      const res = await toggleStoryLikeApi(storyId);
      setStories((prev) =>
        prev.map((s) =>
          s.id === storyId ? { ...s, likes: res.likes, likedByMe: res.likedByMe } : s
        )
      );
    } catch (err: any) {
      setActionError(err?.message || t.errors.storyLikeFailed);
    }
  };

  const handleDeleteStory = async (storyId: number) => {
    setDeletingStoryId(storyId);
    setActionError(null);
    try {
      await deleteCommunityStoryApi(storyId);
      setStories((prev) => prev.filter((s) => s.id !== storyId));
      setConfirmDeleteStoryId(null);
    } catch (err: any) {
      setActionError(err?.message || t.errors.storyDeleteFailed);
    } finally {
      setDeletingStoryId(null);
    }
  };

  const handleReplySubmit = async (storyId: number) => {
    if (!replyDraft.trim()) return;
    setReplySubmitting(true);
    setActionError(null);
    try {
      const reply = await postStoryReplyApi(storyId, replyDraft.trim());
      setStories((prev) =>
        prev.map((s) =>
          s.id === storyId ? { ...s, replies: [...(s.replies || []), reply] } : s
        )
      );
      setReplyDraft('');
      setReplyOpenId(null);
    } catch (err: any) {
      setActionError(err?.message || t.errors.replyPostFailed);
    } finally {
      setReplySubmitting(false);
    }
  };

  const handleDeleteReply = async (storyId: number, replyId: number) => {
    setDeletingReplyId(replyId);
    setActionError(null);
    try {
      await deleteStoryReplyApi(storyId, replyId);
      setStories((prev) =>
        prev.map((s) =>
          s.id === storyId
            ? { ...s, replies: (s.replies || []).filter((r) => r.id !== replyId) }
            : s
        )
      );
    } catch (err: any) {
      setActionError(err?.message || t.errors.replyDeleteFailed);
    } finally {
      setDeletingReplyId(null);
    }
  };

  const getStoryLabel = (type: string) => {
    switch (type) {
      case 'donation':
        return t.nav.donation;
      case 'health':
        return t.nav.health;
      case 'portion':
        return t.nav.portions;
      case 'animal':
        return t.nav.animals;
      default:
        return t.pulse.filterCommunity;
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStories = stories.filter((story) => {
    if (categoryFilter !== 'all' && story.type !== categoryFilter) {
      return false;
    }
    if (!normalizedQuery) return true;
    const haystack = `${story.user} ${story.content} ${story.location} ${story.impact}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const filterTabs: Array<{ id: 'all' | 'donation' | 'health' | 'animal' | 'feedback'; label: string }> = [
    { id: 'all', label: t.pulse.filterAll },
    { id: 'donation', label: t.nav.donation },
    { id: 'health', label: t.nav.health },
    { id: 'animal', label: t.nav.animals },
    { id: 'feedback', label: t.pulse.filterCommunity },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.18 }}
      className="p-6 sm:p-8"
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {t.pulse.title}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
              {t.pulse.subtitle}
            </p>
          </div>
          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading || refreshing}
              className="btn-metallic inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold disabled:opacity-50 shrink-0"
            >
              <RefreshCw size={14} className={loading || refreshing ? 'animate-spin' : ''} />
              <span>{t.common.refresh}</span>
            </button>
          )}
        </div>

        {/* Post Composer */}
        <div className="bg-emerald-50/70 dark:bg-emerald-950/35 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 mb-8">
          <div className="flex gap-3.5">
            <div className="w-10 h-10 rounded-full btn-primary-gradient flex items-center justify-center font-bold shrink-0">
              {userLabel[0]?.toUpperCase() || 'U'}
            </div>
            <div className="flex-1 space-y-3">
              <textarea
                placeholder={t.pulse.composerPlaceholder}
                className="w-full bg-white dark:bg-slate-900 px-3.5 py-2.5 rounded-xl border border-emerald-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-none h-20"
                value={newStory}
                onChange={(e) => setNewStory(e.target.value)}
              />

              {showLocationInput && (
                <input
                  type="text"
                  placeholder={t.pulse.locationPlaceholder}
                  className="w-full bg-white dark:bg-slate-900 px-3.5 py-2 rounded-xl border border-emerald-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  value={storyLocation}
                  onChange={(e) => setStoryLocation(e.target.value)}
                />
              )}

              <div className="flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => setShowLocationInput((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 px-2.5 py-1.5 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                >
                  <MapPin size={15} />
                  <span>{showLocationInput ? t.pulse.hideLocation : t.pulse.addLocation}</span>
                </button>
                <button
                  type="button"
                  onClick={handlePost}
                  disabled={isPosting || !newStory.trim()}
                  className="btn-primary-gradient px-5 py-2 rounded-xl text-sm font-semibold disabled:opacity-50 whitespace-nowrap"
                >
                  {isPosting ? t.pulse.posting : t.pulse.postCta}
                </button>
              </div>
            </div>
          </div>
        </div>

        {actionError && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-300 text-sm flex items-center gap-2">
            <AlertCircle size={18} className="shrink-0" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Filter & Search Bar */}
        {!loading && !error && stories.length > 0 && (
          <div className="mb-6 space-y-3">
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.pulse.searchPlaceholder}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`flex-1 min-w-[72px] py-1.5 px-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    categoryFilter === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Feed States */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse space-y-3"
              >
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/3" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-full" />
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-6 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-2xl text-center space-y-3">
            <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="btn-metallic px-4 py-2 rounded-xl text-xs font-semibold"
            >
              {t.pulse.retry}
            </button>
          </div>
        ) : stories.length === 0 ? (
          <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.pulse.empty}
            </p>
          </div>
        ) : filteredStories.length === 0 ? (
          <div className="p-8 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-center">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.pulse.noFilteredMatches}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredStories.map((story) => (
              <article
                key={story.id}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold shrink-0">
                      {story.user[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100">{story.user}</h4>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        <Clock size={12} />
                        <span>{formatRelativeTime(story.createdAt, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{getStoryLabel(story.type)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      {story.impact}
                    </span>
                    {story.isOwner &&
                      (confirmDeleteStoryId === story.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleDeleteStory(story.id)}
                            disabled={deletingStoryId === story.id}
                            className="btn-danger-gradient px-2.5 py-1 rounded-lg text-xs font-semibold disabled:opacity-50"
                          >
                            {deletingStoryId === story.id ? t.common.deleting : t.common.confirm}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteStoryId(null)}
                            className="btn-metallic px-2 py-1 rounded-lg text-xs font-medium"
                          >
                            {t.common.cancel}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteStoryId(story.id)}
                          aria-label="Delete your story"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      ))}
                  </div>
                </div>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {story.content}
                </p>

                <div className="flex items-center gap-5 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleLike(story.id)}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                      story.likedByMe
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400'
                    }`}
                  >
                    <ThumbsUp size={16} />
                    <span className="font-mono tabular-nums">{story.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setReplyOpenId((prev) => (prev === story.id ? null : story.id))
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                  >
                    <MessageSquare size={16} />
                    <span>
                      {t.pulse.reply}
                      {story.replies?.length ? ` (${story.replies.length})` : ''}
                    </span>
                  </button>
                </div>

                {(story.replies?.length > 0 || replyOpenId === story.id) && (
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                    {story.replies?.map((reply) => (
                      <div
                        key={reply.id}
                        className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 rounded-xl p-3 flex items-start justify-between gap-2"
                      >
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {reply.authorName}
                          </span>
                          <span className="text-slate-400 mx-1.5">·</span>
                          <span className="text-slate-400">
                            {formatRelativeTime(reply.createdAt, language)}
                          </span>
                          <p className="mt-1 text-slate-600 dark:text-slate-300">{reply.content}</p>
                        </div>
                        {reply.isOwner && (
                          <button
                            type="button"
                            onClick={() => handleDeleteReply(story.id, reply.id)}
                            disabled={deletingReplyId === reply.id}
                            aria-label="Delete reply"
                            className="p-1 rounded-md text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors shrink-0 disabled:opacity-50"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    ))}

                    {replyOpenId === story.id && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleReplySubmit(story.id);
                        }}
                        className="flex gap-2"
                      >
                        <input
                          type="text"
                          placeholder={t.pulse.replyPlaceholder}
                          value={replyDraft}
                          onChange={(e) => setReplyDraft(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                        />
                        <button
                          type="submit"
                          disabled={replySubmitting || !replyDraft.trim()}
                          className="btn-primary-gradient inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg disabled:opacity-50"
                        >
                          <Send size={13} />
                          <span>{t.pulse.send}</span>
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </article>
            ))}

            {hasMore && onLoadMore && (
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={onLoadMore}
                  disabled={loadingMore}
                  className="btn-metallic px-5 py-2.5 rounded-xl text-xs font-semibold disabled:opacity-50"
                >
                  {loadingMore ? t.common.loadingMore : t.common.loadMore}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
