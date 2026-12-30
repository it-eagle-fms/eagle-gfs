export type DateBucket = 'today' | 'yesterday' | 'older';

export function getLocalDateKey(input: string | Date): string {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(now: Date = new Date()): string {
  const prev = new Date(now);
  prev.setDate(prev.getDate() - 1);
  return getLocalDateKey(prev);
}

export function getDateBucket(iso: string, now: Date = new Date()): DateBucket {
  const key = getLocalDateKey(iso);
  if (!key) return 'older';
  if (key === getLocalDateKey(now)) return 'today';
  if (key === getYesterdayDateKey(now)) return 'yesterday';
  return 'older';
}

export function formatDayName(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', { weekday: 'long' });
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatClockTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDateGroupHeading(
  dateKey: string,
  now: Date = new Date(),
): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const dateObj = new Date(y, m - 1, d);
  const fullLabel = dateObj.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  if (dateKey === getLocalDateKey(now)) {
    return `Today · ${fullLabel}`;
  }
  if (dateKey === getYesterdayDateKey(now)) {
    return `Yesterday (Backup) · ${fullLabel}`;
  }
  return fullLabel;
}
