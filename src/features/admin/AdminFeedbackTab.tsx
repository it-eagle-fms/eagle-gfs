import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MessageSquareQuote,
  RefreshCw,
  Reply,
  Search,
  Send,
  Star,
  Trash2,
} from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { cn } from '@/utils/cn';
import { formatClockTime, formatShortDate } from '@/utils/dateBuckets';
import {
  buildFeedbackReplyMailLinks,
  deleteCustomerFeedback,
  fetchAdminFeedbacks,
  replyToCustomerFeedback,
  type StoredFeedback,
} from '@/utils/feedbackDelivery';

interface AdminFeedbackTabProps {
  feedbacks: StoredFeedback[];
  editorActor: string;
  onFeedbacksChange: (next: StoredFeedback[]) => void;
  onNotify: (text: string, tone?: 'success' | 'error') => void;
}

/**
 * Admin Feedback Management tab showing customer feedback, reply history,
 * "Replied" status, and direct Gmail / Email delivery to the customer's mail.
 */
export function AdminFeedbackTab({
  feedbacks,
  editorActor,
  onFeedbacksChange,
  onNotify,
}: AdminFeedbackTabProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'replied'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [editingReplyId, setEditingReplyId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const pendingCount = feedbacks.filter((f) => !f.reply).length;
  const repliedCount = feedbacks.filter((f) => Boolean(f.reply)).length;
  const avgRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce((sum, item) => sum + (Number(item.rating) || 5), 0) /
          feedbacks.length
        ).toFixed(1)
      : '5.0';

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleFeedbacks = feedbacks.filter((item) => {
    if (filterMode === 'pending' && item.reply) return false;
    if (filterMode === 'replied' && !item.reply) return false;
    if (!normalizedSearch) return true;
    return [item.name, item.company ?? '', item.email ?? '', item.message, item.reply?.text ?? '']
      .join(' ')
      .toLowerCase()
      .includes(normalizedSearch);
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      const next = await fetchAdminFeedbacks();
      onFeedbacksChange(next);
      onNotify('Refreshed customer feedback list.');
    } catch {
      onNotify('Unable to refresh customer feedback right now.', 'error');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSendReply = async (item: StoredFeedback) => {
    const draftText = (replyDrafts[item.id] ?? '').trim();
    if (draftText.length < 2) {
      onNotify('Please write a reply message (min 2 characters).', 'error');
      return;
    }
    setBusyId(item.id);
    try {
      const updated = await replyToCustomerFeedback(item, draftText, editorActor);
      onFeedbacksChange(
        feedbacks.map((fb) => (fb.id === item.id ? updated : fb)),
      );
      setEditingReplyId(null);
      setReplyDrafts((prev) => {
        const copy = { ...prev };
        delete copy[item.id];
        return copy;
      });

      if (item.email) {
        const { gmailUrl } = buildFeedbackReplyMailLinks(item, draftText);
        if (typeof window !== 'undefined' && !import.meta.env.VITEST) {
          window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        }
        onNotify(`Reply saved in Admin & opened mail to ${item.email}!`);
      } else {
        onNotify(`Reply saved for ${item.name} in Admin.`);
      }
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Unable to send feedback reply.',
        'error',
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: StoredFeedback) => {
    setBusyId(item.id);
    try {
      await deleteCustomerFeedback(item);
      onFeedbacksChange(feedbacks.filter((fb) => fb.id !== item.id));
      onNotify(`Deleted feedback from ${item.name}.`);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Unable to delete feedback.',
        'error',
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* KPI Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total Feedback', value: feedbacks.length },
          { label: 'Awaiting Reply', value: pendingCount },
          { label: 'Replied to Email', value: repliedCount },
          { label: 'Average Rating', value: `${avgRating} ★` },
        ].map((metric) => (
          <Card key={metric.label} padding="md" className="border-[#D4AF37]/35">
            <p className="text-[11px] font-bold tracking-wider text-[#8A6811] uppercase dark:text-[#F5E08E]">
              {metric.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--text-heading)]">
              {metric.value}
            </p>
          </Card>
        ))}
      </div>

      {/* Main Feedback Register */}
      <div className="overflow-hidden rounded-[var(--radius-xl)] border border-slate-200 bg-white shadow-xs dark:border-white/15 dark:bg-[#141A22]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-white/10 dark:bg-[#111E33]">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="mr-2 text-sm font-extrabold text-[#182B49] dark:text-white">
              Customer Feedback &amp; Email Replies
            </h2>
            {(
              [
                { id: 'all', label: `All (${feedbacks.length})` },
                { id: 'pending', label: `Pending Reply (${pendingCount})` },
                { id: 'replied', label: `Replied (${repliedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterMode(tab.id)}
                className={cn(
                  'cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-bold transition-colors',
                  filterMode === tab.id
                    ? 'bg-[#182B49] text-[#F5E08E] shadow-2xs dark:bg-[#D4AF37] dark:text-[#182B49]'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#182B49] dark:text-slate-200',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search feedback..."
                aria-label="Search customer feedback"
                className="h-8 w-44 rounded-md border border-slate-200 bg-white pr-2.5 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-[#182B49] dark:text-white"
              />
            </div>

            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={isRefreshing}
              title="Refresh feedback"
              aria-label="Refresh customer feedback"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-emerald-700 hover:bg-slate-50 dark:border-white/15 dark:bg-[#182B49] dark:text-[#F5E08E]"
            >
              <RefreshCw
                className={cn('h-3.5 w-3.5', isRefreshing && 'animate-spin')}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {visibleFeedbacks.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <MessageSquareQuote
              className="mx-auto mb-2 h-8 w-8 text-[#B8860B] dark:text-[#F5E08E]"
              aria-hidden="true"
            />
            <p className="text-sm font-bold text-[var(--text-heading)]">
              No customer feedback entries match this filter
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Feedback submitted on Contact Us appears here so you can reply directly to the customer&apos;s email and track replied messages.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-white/10">
            {visibleFeedbacks.map((item) => {
              const isReplied = Boolean(item.reply);
              const showEditor = !isReplied || editingReplyId === item.id;
              const draftVal =
                replyDrafts[item.id] ?? (editingReplyId === item.id ? item.reply?.text ?? '' : '');
              const mailLinks = item.reply
                ? buildFeedbackReplyMailLinks(item, item.reply.text)
                : null;

              return (
                <div
                  key={item.id}
                  className="p-5 transition-colors hover:bg-slate-50/60 dark:hover:bg-[#1A2536]/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-extrabold text-[var(--text-heading)]">
                          {item.name}
                        </h3>
                        {item.company && (
                          <span className="rounded-full bg-[#182B49]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#182B49] dark:bg-white/10 dark:text-slate-200">
                            {item.company}
                          </span>
                        )}
                        {isReplied ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10.5px] font-extrabold text-emerald-800 ring-1 ring-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-200 dark:ring-emerald-500/40">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            <span>Replied</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[10.5px] font-extrabold text-amber-800 ring-1 ring-amber-200 dark:bg-[#232018] dark:text-[#F5E08E] dark:ring-[#D4AF37]/40">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>Pending Reply</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
                        <span>
                          {formatShortDate(item.createdAt)} · {formatClockTime(item.createdAt)}
                        </span>
                        {item.email && (
                          <a
                            href={`mailto:${item.email}`}
                            className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline dark:text-[#F5E08E]"
                          >
                            <Mail className="h-3 w-3" aria-hidden="true" />
                            <span>{item.email}</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div
                        className="flex items-center gap-0.5 rounded-full border border-[#D4AF37]/40 bg-[#FFF8E7] px-2.5 py-1 dark:bg-[#182B49]"
                        aria-label={`Rated ${item.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={cn(
                              'h-3.5 w-3.5',
                              s <= item.rating
                                ? 'fill-[#D4AF37] text-[#D4AF37]'
                                : 'text-slate-300 dark:text-slate-600',
                            )}
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => void handleDelete(item)}
                        title="Delete feedback"
                        aria-label={`Delete feedback from ${item.name}`}
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[var(--text-body)] dark:border-white/10 dark:bg-[#111E33]">
                    {item.message}
                  </p>

                  {item.reply && editingReplyId !== item.id && (
                    <div className="mt-3 rounded-lg border-l-4 border-[#D4AF37] bg-[#182B49] p-3.5 text-white">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-extrabold text-[#F5E08E] uppercase">
                          <Reply className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Replied by {item.reply.repliedBy}
                            {item.email ? ` → ${item.email}` : ''}
                          </span>
                        </span>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-slate-300">
                            {formatShortDate(item.reply.repliedAt)} ·{' '}
                            {formatClockTime(item.reply.repliedAt)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingReplyId(item.id);
                              setReplyDrafts((prev) => ({
                                ...prev,
                                [item.id]: item.reply?.text ?? '',
                              }));
                            }}
                            className="cursor-pointer font-bold text-[#F5E08E] underline hover:text-white"
                          >
                            Edit Reply
                          </button>
                        </div>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-100">
                        {item.reply.text}
                      </p>

                      {mailLinks && item.email && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/12 pt-2.5">
                          <a
                            href={mailLinks.gmailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-[#D4AF37] px-3 py-1 text-[11px] font-extrabold text-[#111E33] hover:bg-[#F5E08E]"
                          >
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            <span>Send Reply via Gmail</span>
                          </a>
                          <a
                            href={mailLinks.mailtoUrl}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold text-white hover:bg-white/20"
                          >
                            <Mail className="h-3 w-3" aria-hidden="true" />
                            <span>Open in Email App</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {showEditor && (
                    <div className="mt-3 space-y-2">
                      <textarea
                        rows={2}
                        value={draftVal}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [item.id]: e.target.value,
                          }))
                        }
                        placeholder={`Write reply to send to ${item.email || item.name}...`}
                        aria-label={`Reply to ${item.name}`}
                        className="w-full rounded-[var(--radius-md)] border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-[#182B49] dark:text-white"
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          disabled={busyId === item.id}
                          onClick={() => void handleSendReply(item)}
                          leftIcon={<Send className="h-3.5 w-3.5" />}
                        >
                          {busyId === item.id
                            ? 'Sending...'
                            : item.reply
                              ? 'Update Reply & Email Customer'
                              : 'Send Reply to Customer Email'}
                        </Button>
                        {editingReplyId === item.id && (
                          <button
                            type="button"
                            onClick={() => setEditingReplyId(null)}
                            className="cursor-pointer rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-slate-200 dark:hover:bg-white/10"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
