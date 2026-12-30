import { siteConfig } from '@/constants/siteConfig';
import { ApiError, apiRequest, isBackendConfigured } from '@/services/apiClient';
import { trackLeadConversion } from '@/utils/analytics';

export interface CustomerInquiryPayload {
  source: string;
  intent: 'quote' | 'visit' | 'contact' | 'estimator';
  name: string;
  company?: string;
  phone: string;
  email: string;
  category?: string;
  location?: string;
  details: string;
}

export interface StoredInquiry extends CustomerInquiryPayload {
  id: string;
  createdAt: string;
  remoteDelivered: boolean;
}

export interface StoredSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface InquiryDeliveryResult {
  status: 'delivered' | 'no-server' | 'error';
  errorMessage?: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

export interface SubscriberDeliveryResult {
  status: 'delivered' | 'no-server' | 'error';
  errorMessage?: string;
  mailtoUrl: string;
}

const INQUIRIES_STORAGE_KEY = 'egfs_customer_inquiries_v1';
const SUBSCRIBERS_STORAGE_KEY = 'egfs_customer_subscribers_v1';
const recentSubmissions = new Map<string, number>();

function readLocalList<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeLocalList<T>(key: string, items: T[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items.slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }
}

function saveLocalInquiry(
  payload: CustomerInquiryPayload,
  remoteDelivered: boolean,
): void {
  const existing = readLocalList<StoredInquiry>(INQUIRIES_STORAGE_KEY);
  const record: StoredInquiry = {
    ...payload,
    id: `inq_local_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    remoteDelivered,
  };
  writeLocalList(INQUIRIES_STORAGE_KEY, [record, ...existing]);
}

function saveLocalSubscriber(email: string): void {
  const existing = readLocalList<StoredSubscriber>(SUBSCRIBERS_STORAGE_KEY);
  if (existing.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
    return;
  }
  const record: StoredSubscriber = {
    id: `sub_local_${Date.now()}`,
    email: email.toLowerCase(),
    createdAt: new Date().toISOString(),
  };
  writeLocalList(SUBSCRIBERS_STORAGE_KEY, [record, ...existing]);
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!/^(\+?\d{1,4}[\s-]?)?(\(?\d{2,5}\)?[\s-]?)?[\d\s-]{6,12}$/.test(trimmed)) {
    return false;
  }
  const digitsOnly = trimmed.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isDuplicateSubmission(key: string): boolean {
  const prev = recentSubmissions.get(key);
  return Boolean(prev && Date.now() - prev < 20_000);
}

export function buildInquiryShareLinks(
  payload: CustomerInquiryPayload,
  targetPhoneHref: string = siteConfig.phoneHref,
  targetEmail: string = siteConfig.email,
): { whatsappUrl: string; mailtoUrl: string } {
  const digits = targetPhoneHref.replace(/\D/g, '') || '919538998799';
  const summaryLines = [
    `Hello ${siteConfig.groupName}, new ${payload.intent === 'visit' ? 'Site Visit' : 'Quotation'} request:`,
    `Name: ${payload.name}`,
    payload.company ? `Company / Property: ${payload.company}` : null,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    payload.category ? `Requirement: ${payload.category}` : null,
    payload.location ? `Location: ${payload.location}` : null,
    `Details: ${payload.details}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${digits}?text=${encodeURIComponent(summaryLines)}`;
  const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `${payload.intent === 'visit' ? 'Site Visit' : 'Quote'} Request — ${payload.name} (${siteConfig.name})`,
  )}&body=${encodeURIComponent(summaryLines)}`;

  return { whatsappUrl, mailtoUrl };
}

export async function dispatchInquiry(
  payload: CustomerInquiryPayload,
  targetPhoneHref: string = siteConfig.phoneHref,
  targetEmail: string = siteConfig.email,
): Promise<InquiryDeliveryResult> {
  const links = buildInquiryShareLinks(payload, targetPhoneHref, targetEmail);
  const dedupeKey = `${payload.source}:${payload.email.toLowerCase()}:${payload.phone}:${payload.details}`;

  if (isDuplicateSubmission(dedupeKey)) {
    return {
      status: 'error',
      errorMessage: 'This request was just submitted. Please wait a moment before sending again.',
      ...links,
    };
  }

  if (!isBackendConfigured()) {
    saveLocalInquiry(payload, false);
    recentSubmissions.set(dedupeKey, Date.now());
    return {
      status: 'no-server',
      ...links,
    };
  }

  try {
    await apiRequest<{ ok: boolean }>('/api/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    saveLocalInquiry(payload, true);
    recentSubmissions.set(dedupeKey, Date.now());
    trackLeadConversion(`${payload.source}_${payload.intent}`, payload.category || payload.intent);
    return {
      status: 'delivered',
      ...links,
    };
  } catch (err) {
    saveLocalInquiry(payload, false);
    recentSubmissions.set(dedupeKey, Date.now());
    if (err instanceof ApiError) {
      return {
        status: 'error',
        errorMessage: err.message,
        ...links,
      };
    }
    // Network / server offline: safely persisted locally with WhatsApp/Email fallback
    return {
      status: 'no-server',
      ...links,
    };
  }
}

export async function dispatchSubscriber(
  email: string,
  targetEmail: string = siteConfig.email,
): Promise<SubscriberDeliveryResult> {
  const cleanEmail = email.trim().toLowerCase();
  const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `Stay Connected — ${siteConfig.name}`,
  )}&body=${encodeURIComponent(`Please keep ${cleanEmail} updated on Eagle GFS services and material supplies.`)}`;

  if (!isBackendConfigured()) {
    saveLocalSubscriber(cleanEmail);
    return { status: 'no-server', mailtoUrl };
  }

  try {
    await apiRequest<{ ok: boolean }>('/api/subscribers', {
      method: 'POST',
      body: JSON.stringify({ email: cleanEmail }),
    });
    saveLocalSubscriber(cleanEmail);
    return { status: 'delivered', mailtoUrl };
  } catch (err) {
    saveLocalSubscriber(cleanEmail);
    if (err instanceof ApiError) {
      return {
        status: 'error',
        errorMessage: err.message,
        mailtoUrl,
      };
    }
    // Network / server offline: safely persisted locally with Email app fallback
    return { status: 'no-server', mailtoUrl };
  }
}

export async function fetchServerLeads(): Promise<{
  inquiries: StoredInquiry[];
  subscribers: StoredSubscriber[];
}> {
  const localInquiries = readLocalList<StoredInquiry>(INQUIRIES_STORAGE_KEY);
  const localSubscribers = readLocalList<StoredSubscriber>(SUBSCRIBERS_STORAGE_KEY);

  if (!isBackendConfigured()) {
    return { inquiries: localInquiries, subscribers: localSubscribers };
  }

  try {
    const serverRes = await apiRequest<{
      inquiries: StoredInquiry[];
      subscribers: StoredSubscriber[];
    }>('/api/admin/inquiries');

    // Merge server DB entries with any local-only entries created while offline
    const seenInqKeys = new Set(
      serverRes.inquiries.map(
        (i) => `${i.email.toLowerCase()}:${i.phone}:${i.details}`,
      ),
    );
    const unsyncedInq = localInquiries.filter(
      (i) => !seenInqKeys.has(`${i.email.toLowerCase()}:${i.phone}:${i.details}`),
    );

    const seenEmails = new Set(
      serverRes.subscribers.map((s) => s.email.toLowerCase()),
    );
    const unsyncedSub = localSubscribers.filter(
      (s) => !seenEmails.has(s.email.toLowerCase()),
    );

    return {
      inquiries: [...serverRes.inquiries, ...unsyncedInq],
      subscribers: [...serverRes.subscribers, ...unsyncedSub],
    };
  } catch {
    return { inquiries: localInquiries, subscribers: localSubscribers };
  }
}

export async function deleteCustomerInquiry(inquiry: StoredInquiry): Promise<void> {
  const existing = readLocalList<StoredInquiry>(INQUIRIES_STORAGE_KEY);
  writeLocalList(
    INQUIRIES_STORAGE_KEY,
    existing.filter(
      (item) =>
        item.id !== inquiry.id &&
        !(
          item.email.toLowerCase() === inquiry.email.toLowerCase() &&
          item.phone === inquiry.phone &&
          item.details === inquiry.details
        ),
    ),
  );
  if (!isBackendConfigured() || inquiry.id.startsWith('inq_local_')) return;
  try {
    await apiRequest<{ ok: boolean }>(
      `/api/admin/inquiries/${encodeURIComponent(inquiry.id)}`,
      { method: 'DELETE' },
    );
  } catch (err) {
    if (err instanceof ApiError) throw err;
  }
}

export async function deleteCustomerSubscriber(
  subscriber: StoredSubscriber,
): Promise<void> {
  const existing = readLocalList<StoredSubscriber>(SUBSCRIBERS_STORAGE_KEY);
  writeLocalList(
    SUBSCRIBERS_STORAGE_KEY,
    existing.filter(
      (item) =>
        item.id !== subscriber.id &&
        item.email.toLowerCase() !== subscriber.email.toLowerCase(),
    ),
  );
  if (!isBackendConfigured() || subscriber.id.startsWith('sub_local_')) return;
  try {
    await apiRequest<{ ok: boolean }>(
      `/api/admin/subscribers/${encodeURIComponent(subscriber.id)}`,
      { method: 'DELETE' },
    );
  } catch (err) {
    if (err instanceof ApiError) throw err;
  }
}

export async function clearServerLeads(
  scope: 'all' | 'inquiries' | 'subscribers' = 'all',
): Promise<void> {
  if (typeof window !== 'undefined') {
    try {
      if (scope === 'all' || scope === 'inquiries') {
        window.localStorage.removeItem(INQUIRIES_STORAGE_KEY);
      }
      if (scope === 'all' || scope === 'subscribers') {
        window.localStorage.removeItem(SUBSCRIBERS_STORAGE_KEY);
      }
    } catch {
      // Ignore
    }
  }
  if (!isBackendConfigured()) return;
  const query = scope === 'all' ? '' : `?scope=${scope}`;
  try {
    await apiRequest<{ ok: boolean }>(`/api/admin/inquiries${query}`, { method: 'DELETE' });
  } catch (err) {
    if (err instanceof ApiError) throw err;
  }
}
