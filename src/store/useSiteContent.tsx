import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { apiRequest, isBackendConfigured } from '@/services/apiClient';
import {
  type AdminHistoryEntry,
  type ContentSaveResult,
  type ContentUpdateMeta,
  DEFAULT_SITE_CONTENT,
  mergeSiteContentWithDefaults,
  SiteContentContext,
  type SiteContentState,
} from '@/store/siteContentContext';

const CONTENT_STORAGE_KEY = 'egfs_cms_content_v1';
const HISTORY_STORAGE_KEY = 'egfs_cms_history_v1';
const CONTENT_SYNC_CHANNEL = 'egfs_cms_sync_v1';
const MAX_HISTORY_ENTRIES = 25;

function broadcastContentUpdated(): void {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return;
  try {
    const ch = new BroadcastChannel(CONTENT_SYNC_CHANNEL);
    ch.postMessage({ type: 'content-updated', at: Date.now() });
    ch.close();
  } catch {
    // Ignore unsupported BroadcastChannel contexts
  }
}

function readStoredContent(): { state: SiteContentState; customized: boolean } {
  if (typeof window === 'undefined' || isBackendConfigured()) {
    return { state: DEFAULT_SITE_CONTENT, customized: false };
  }
  try {
    const raw = window.localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return { state: DEFAULT_SITE_CONTENT, customized: false };
    const parsed = JSON.parse(raw) as Partial<SiteContentState>;
    return {
      state: mergeSiteContentWithDefaults(parsed),
      customized: true,
    };
  } catch {
    return { state: DEFAULT_SITE_CONTENT, customized: false };
  }
}

async function normalizeHistoryList(rawList: unknown): Promise<AdminHistoryEntry[]> {
  if (!Array.isArray(rawList)) return [];
  const validItems = rawList
    .filter(
      (item): item is AdminHistoryEntry =>
        Boolean(item && typeof item === 'object' && 'id' in item && 'snapshot' in item),
    )
    .slice(0, MAX_HISTORY_ENTRIES);

  if (validItems.length === 0) return [];
  const { diffSiteContent, getChangeCategories } = await import('@/utils/adminHistory');

  return validItems
    .map((item, idx) => {
      const normalizedSnap = mergeSiteContentWithDefaults(item.snapshot);
      const olderNeighbor = validItems[idx + 1]?.snapshot
        ? mergeSiteContentWithDefaults(validItems[idx + 1].snapshot)
        : undefined;
      const normalizedPrev = item.previousSnapshot
        ? mergeSiteContentWithDefaults(item.previousSnapshot)
        : olderNeighbor;
      const computedDiffs =
        Array.isArray(item.diffs) && item.diffs.length > 0 && item.diffs[0]?.category
          ? item.diffs
          : diffSiteContent(normalizedPrev ?? DEFAULT_SITE_CONTENT, normalizedSnap);

      const categories =
        computedDiffs.length > 0
          ? getChangeCategories(computedDiffs)
          : Array.isArray(item.changedFields)
            ? item.changedFields
            : [];

      return {
        ...item,
        changedFields: categories,
        diffs: computedDiffs,
        previousSnapshot: normalizedPrev,
        snapshot: normalizedSnap,
      };
    })
    .filter((item) => {
      // Remove old blank no-op "Saved website content snapshot" entries with no changes
      if (
        item.action === 'save' &&
        item.diffs.length === 0 &&
        item.changedFields.length === 0
      ) {
        return false;
      }
      return true;
    });
}

async function readStoredHistory(): Promise<AdminHistoryEntry[]> {
  if (typeof window === 'undefined' || isBackendConfigured()) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    return await normalizeHistoryList(JSON.parse(raw));
  } catch {
    return [];
  }
}

function persistLocalHistory(entries: AdminHistoryEntry[]): void {
  try {
    window.localStorage.setItem(
      HISTORY_STORAGE_KEY,
      JSON.stringify(entries.slice(0, MAX_HISTORY_ENTRIES)),
    );
  } catch {
    // If localStorage quota is tight due to custom images, trim older snapshots
    for (const cap of [10, 5, 2]) {
      try {
        window.localStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify(entries.slice(0, cap)),
        );
        return;
      } catch {
        // Continue trimming
      }
    }
  }
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const initial = readStoredContent();
  const [content, setContent] = useState<SiteContentState>(initial.state);
  const [hasCustomEdits, setHasCustomEdits] = useState<boolean>(initial.customized);
  const [history, setHistory] = useState<AdminHistoryEntry[]>([]);

  const contentRef = useRef(content);
  contentRef.current = content;
  const historyRef = useRef(history);
  historyRef.current = history;

  const fetchLatestContent = useCallback(async () => {
    if (!isBackendConfigured()) return;
    try {
      const res = await apiRequest<{ content: Partial<SiteContentState> | null }>('/api/content');
      if (!res.content) {
        if (JSON.stringify(contentRef.current) !== JSON.stringify(DEFAULT_SITE_CONTENT)) {
          contentRef.current = DEFAULT_SITE_CONTENT;
          setContent(DEFAULT_SITE_CONTENT);
        }
        setHasCustomEdits(false);
        return;
      }
      const merged = mergeSiteContentWithDefaults(res.content);
      if (JSON.stringify(contentRef.current) !== JSON.stringify(merged)) {
        contentRef.current = merged;
        setContent(merged);
      }
      setHasCustomEdits(true);
    } catch {
      // Keep current content on transient read error
    }
  }, []);

  useEffect(() => {
    if (!isBackendConfigured()) return;
    void fetchLatestContent();

    if (typeof window === 'undefined' || import.meta.env.VITEST) return;
    const onFocusOrVisible = () => {
      if (document.visibilityState === 'visible') {
        void fetchLatestContent();
      }
    };
    window.addEventListener('focus', onFocusOrVisible);
    document.addEventListener('visibilitychange', onFocusOrVisible);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        channel = new BroadcastChannel(CONTENT_SYNC_CHANNEL);
        channel.onmessage = () => {
          void fetchLatestContent();
        };
      } catch {
        channel = null;
      }
    }

    return () => {
      window.removeEventListener('focus', onFocusOrVisible);
      document.removeEventListener('visibilitychange', onFocusOrVisible);
      channel?.close();
    };
  }, [fetchLatestContent]);

  const refreshServerHistory = useCallback(async () => {
    if (!isBackendConfigured()) {
      const localList = await readStoredHistory();
      historyRef.current = localList;
      setHistory(localList);
      return;
    }
    try {
      const res = await apiRequest<{ history: unknown }>('/api/admin/history');
      const normalized = await normalizeHistoryList(res.history);
      historyRef.current = normalized;
      setHistory(normalized);
    } catch {
      // Ignore if unauthenticated or offline
    }
  }, []);

  const commitChange = useCallback(
    async (
      next: SiteContentState,
      isCustomized: boolean,
      meta?: ContentUpdateMeta,
    ): Promise<ContentSaveResult> => {
      const prev = contentRef.current;
      const { createHistoryEntry } = await import('@/utils/adminHistory');
      const entry = createHistoryEntry({
        prev,
        next,
        actor: meta?.actor,
        action: meta?.action ?? 'save',
        customSummary: meta?.customSummary,
      });

      const baseHistory =
        historyRef.current.length > 0 ? historyRef.current : await readStoredHistory();

      const shouldRecordHistory =
        (meta?.action ?? 'save') !== 'save' || entry.diffs.length > 0;
      const nextHistory = shouldRecordHistory
        ? [entry, ...baseHistory].slice(0, MAX_HISTORY_ENTRIES)
        : baseHistory;

      if (isBackendConfigured()) {
        try {
          const res = await apiRequest<{ content?: Partial<SiteContentState> | null; history?: unknown }>(
            '/api/admin/content',
            {
              method: 'PUT',
              body: JSON.stringify({
                content: isCustomized ? next : null,
                ...(shouldRecordHistory ? { historyEntry: entry } : {}),
              }),
            },
          );
          const committed = res.content ? mergeSiteContentWithDefaults(res.content) : next;
          contentRef.current = committed;
          setContent(committed);
          setHasCustomEdits(isCustomized);
          if (res.history) {
            const normalized = await normalizeHistoryList(res.history);
            historyRef.current = normalized;
            setHistory(normalized);
          } else {
            historyRef.current = nextHistory;
            setHistory(nextHistory);
          }
          broadcastContentUpdated();
          return { ok: true, synced: true };
        } catch (err) {
          const message =
            err instanceof Error
              ? err.message
              : 'Unable to reach backend database. Ensure the server is running and sign in again.';
          return { ok: false, synced: false, error: message };
        }
      }

      contentRef.current = next;
      historyRef.current = nextHistory;
      setContent(next);
      setHasCustomEdits(isCustomized);
      setHistory(nextHistory);
      try {
        if (isCustomized) {
          window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(next));
        } else {
          window.localStorage.removeItem(CONTENT_STORAGE_KEY);
        }
      } catch {
        return {
          ok: false,
          synced: false,
          error: 'Browser storage quota exceeded. Try reducing uploaded photo sizes or using built-in photos.',
        };
      }
      persistLocalHistory(nextHistory);
      return { ok: true, synced: false };
    },
    [],
  );

  const updateContent = useCallback(
    async (
      partial: Partial<SiteContentState>,
      meta?: ContentUpdateMeta,
    ): Promise<ContentSaveResult> => {
      const next: SiteContentState = { ...contentRef.current, ...partial };
      if (partial.phone) {
        next.phoneHref = partial.phone.replace(/[^\d+]/g, '');
      }
      return commitChange(next, true, meta);
    },
    [commitChange],
  );

  const restoreHistoryEntry = useCallback(
    (entryId: string, actor?: string): AdminHistoryEntry | null => {
      const target = historyRef.current.find((item) => item.id === entryId);
      if (!target) return null;
      const restored = mergeSiteContentWithDefaults(target.snapshot);
      const formattedTime = new Date(target.timestamp).toLocaleString();
      void commitChange(restored, true, {
        actor,
        action: 'restore',
        customSummary: `Restored snapshot from ${formattedTime}`,
      });
      return target;
    },
    [commitChange],
  );

  const clearHistory = useCallback(() => {
    historyRef.current = [];
    setHistory([]);
    if (isBackendConfigured()) {
      void apiRequest('/api/admin/history', { method: 'DELETE' }).catch(() => {});
    } else {
      try {
        window.localStorage.removeItem(HISTORY_STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
  }, []);

  const resetToDefaults = useCallback(
    async (actor?: string): Promise<ContentSaveResult> => {
      return commitChange(DEFAULT_SITE_CONTENT, false, {
        actor,
        action: 'reset',
      });
    },
    [commitChange],
  );

  return (
    <SiteContentContext.Provider
      value={{
        content,
        hasCustomEdits,
        history,
        updateContent,
        restoreHistoryEntry,
        clearHistory,
        refreshServerHistory,
        resetToDefaults,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}
