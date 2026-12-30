import { siteConfig } from '@/constants/siteConfig';
import { ApiError, apiRequest, isBackendConfigured } from '@/services/apiClient';
import { isValidEmail } from '@/utils/inquiryDelivery';

export interface FeedbackReply {
  text: string;
  repliedBy: string;
  repliedAt: string;
}

export interface CustomerFeedbackPayload {
  name: string;
  company?: string;
  email: string;
  rating: number;
  message: string;
}

export interface StoredFeedback extends CustomerFeedbackPayload {
  id: string;
  createdAt: string;
  reply: FeedbackReply | null;
  remoteDelivered: boolean;
}

export interface PublicCustomerReview {
  id: string;
  name: string;
  company?: string;
  rating: number;
  message: string;
  createdAt: string;
  reply: FeedbackReply | null;
}

export interface FeedbackDeliveryResult {
  status: 'delivered' | 'no-server' | 'error';
  feedback?: StoredFeedback;
  errorMessage?: string;
}

const FEEDBACK_STORAGE_KEY = 'egfs_customer_feedback_v1';

function readLocalFeedbacks(): StoredFeedback[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as StoredFeedback[]) : [];
  } catch {
    return [];
  }
}

function writeLocalFeedbacks(items: StoredFeedback[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(items.slice(0, 100)));
  } catch {
    // Ignore storage quota errors
  }
}

function buildFeedbackFingerprint(item: Pick<StoredFeedback, 'name' | 'message'>): string {
  return `${item.name.trim().toLowerCase()}::${item.message.trim().toLowerCase()}`;
}

export function buildFeedbackReplyMailLinks(
  feedback: Pick<StoredFeedback, 'name' | 'email' | 'message'>,
  replyText: string,
): { gmailUrl: string; mailtoUrl: string } {
  const customerEmail = (feedback.email || '').trim();
  const subject = `Re: Thank you for your feedback — ${siteConfig.name}`;
  const body = [
    `Dear ${feedback.name},`,
    '',
    `Thank you for sharing your valuable feedback with ${siteConfig.legalName}.`,
    '',
    'Our Team Reply:',
    replyText.trim(),
    '',
    'Your Original Feedback:',
    `"${feedback.message}"`,
    '',
    'Best regards,',
    siteConfig.legalName,
    siteConfig.phone,
  ].join('\n');

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    customerEmail,
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const mailtoUrl = `mailto:${encodeURIComponent(customerEmail)}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;

  return { gmailUrl, mailtoUrl };
}

export async function submitCustomerFeedback(
  payload: CustomerFeedbackPayload,
): Promise<FeedbackDeliveryResult> {
  const cleanName = payload.name.trim();
  const cleanCompany = payload.company?.trim() || '';
  const cleanEmail = payload.email.trim().toLowerCase();
  const cleanMessage = payload.message.trim();
  const clampedRating = Math.min(5, Math.max(1, Math.round(Number(payload.rating) || 5)));

  if (cleanName.length < 2 || cleanMessage.length < 5) {
    return {
      status: 'error',
      errorMessage: 'Please enter your name (min 2 characters) and your feedback (min 5 characters).',
    };
  }
  if (!isValidEmail(cleanEmail)) {
    return {
      status: 'error',
      errorMessage: 'Please enter your valid email address so our team can reply directly to your inbox.',
    };
  }

  const normalizedPayload: CustomerFeedbackPayload = {
    name: cleanName,
    company: cleanCompany,
    email: cleanEmail,
    rating: clampedRating,
    message: cleanMessage,
  };

  if (!isBackendConfigured()) {
    const localRecord: StoredFeedback = {
      ...normalizedPayload,
      id: `fb_local_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      reply: null,
      remoteDelivered: false,
    };
    const existing = readLocalFeedbacks();
    writeLocalFeedbacks([localRecord, ...existing]);
    return { status: 'no-server', feedback: localRecord };
  }

  try {
    const res = await apiRequest<{ ok: boolean; feedback: StoredFeedback }>('/api/feedbacks', {
      method: 'POST',
      body: JSON.stringify(normalizedPayload),
    });
    const savedRecord: StoredFeedback = {
      ...res.feedback,
      email: cleanEmail || res.feedback.email,
      reply: res.feedback.reply ?? null,
      remoteDelivered: true,
    };
    const existing = readLocalFeedbacks().filter(
      (item) => buildFeedbackFingerprint(item) !== buildFeedbackFingerprint(savedRecord),
    );
    writeLocalFeedbacks([savedRecord, ...existing]);
    return { status: 'delivered', feedback: savedRecord };
  } catch (err) {
    if (err instanceof ApiError && err.status !== 404) {
      return { status: 'error', errorMessage: err.message };
    }
    const fallbackRecord: StoredFeedback = {
      ...normalizedPayload,
      id: `fb_local_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      reply: null,
      remoteDelivered: false,
    };
    const existing = readLocalFeedbacks();
    writeLocalFeedbacks([fallbackRecord, ...existing]);
    return { status: 'no-server', feedback: fallbackRecord };
  }
}

function mergeFeedbackLists(
  serverList: StoredFeedback[],
  localList: StoredFeedback[],
): StoredFeedback[] {
  const seenFingerprints = new Set(serverList.map((item) => buildFeedbackFingerprint(item)));
  const normalizedServer = serverList.map((srv) => {
    const localMatch = localList.find(
      (loc) => loc.id === srv.id || buildFeedbackFingerprint(loc) === buildFeedbackFingerprint(srv),
    );
    return {
      ...srv,
      reply: srv.reply ?? localMatch?.reply ?? null,
      remoteDelivered: true,
    };
  });
  const localOnly = localList.filter(
    (loc) => !seenFingerprints.has(buildFeedbackFingerprint(loc)),
  );
  return [...normalizedServer, ...localOnly].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export async function fetchAdminFeedbacks(): Promise<StoredFeedback[]> {
  const localList = readLocalFeedbacks();
  if (!isBackendConfigured()) {
    return localList;
  }
  try {
    const res = await apiRequest<{ feedbacks: StoredFeedback[] }>('/api/admin/feedbacks');
    return mergeFeedbackLists(res.feedbacks ?? [], localList);
  } catch {
    return localList;
  }
}

export async function fetchPublicCustomerReviews(): Promise<PublicCustomerReview[]> {
  const toPublic = (item: Pick<StoredFeedback, 'id' | 'name' | 'company' | 'rating' | 'message' | 'createdAt' | 'reply'>): PublicCustomerReview => ({
    id: item.id,
    name: item.name,
    company: item.company || '',
    rating: item.rating,
    message: item.message,
    createdAt: item.createdAt,
    reply: item.reply ?? null,
  });

  const localList = readLocalFeedbacks();
  if (!isBackendConfigured()) {
    return localList.map(toPublic);
  }
  try {
    const res = await apiRequest<{ feedbacks: PublicCustomerReview[] }>('/api/feedbacks');
    const serverAsStored: StoredFeedback[] = (res.feedbacks ?? []).map((item) => ({
      ...item,
      email: '',
      remoteDelivered: true,
    }));
    return mergeFeedbackLists(serverAsStored, localList).map(toPublic);
  } catch {
    return localList.map(toPublic);
  }
}

export async function replyToCustomerFeedback(
  feedback: StoredFeedback,
  replyText: string,
  repliedBy: string,
): Promise<StoredFeedback> {
  const cleanReply = replyText.trim();
  if (cleanReply.length < 2) {
    throw new Error('Please enter a reply message (min 2 characters).');
  }
  const cleanActor = repliedBy.trim() || 'Eagle GFS Team';
  const nextReply: FeedbackReply = {
    text: cleanReply,
    repliedBy: cleanActor,
    repliedAt: new Date().toISOString(),
  };

  let updatedRecord: StoredFeedback = {
    ...feedback,
    reply: nextReply,
  };

  if (isBackendConfigured() && !feedback.id.startsWith('fb_local_')) {
    const res = await apiRequest<{ ok: boolean; feedback: StoredFeedback }>(
      `/api/admin/feedbacks/${encodeURIComponent(feedback.id)}/reply`,
      {
        method: 'PUT',
        body: JSON.stringify({ replyText: cleanReply, repliedBy: cleanActor }),
      },
    );
    updatedRecord = {
      ...res.feedback,
      remoteDelivered: true,
    };
  }

  const localList = readLocalFeedbacks();
  const nextLocal = localList.some(
    (item) =>
      item.id === feedback.id ||
      buildFeedbackFingerprint(item) === buildFeedbackFingerprint(feedback),
  )
    ? localList.map((item) =>
        item.id === feedback.id ||
        buildFeedbackFingerprint(item) === buildFeedbackFingerprint(feedback)
          ? { ...item, reply: updatedRecord.reply }
          : item,
      )
    : [updatedRecord, ...localList];

  writeLocalFeedbacks(nextLocal);
  return updatedRecord;
}

export async function deleteCustomerFeedback(feedback: StoredFeedback): Promise<void> {
  const localList = readLocalFeedbacks();
  writeLocalFeedbacks(
    localList.filter(
      (item) =>
        item.id !== feedback.id &&
        buildFeedbackFingerprint(item) !== buildFeedbackFingerprint(feedback),
    ),
  );

  if (!isBackendConfigured() || feedback.id.startsWith('fb_local_')) {
    return;
  }

  try {
    await apiRequest<{ ok: boolean }>(
      `/api/admin/feedbacks/${encodeURIComponent(feedback.id)}`,
      { method: 'DELETE' },
    );
  } catch (err) {
    if (err instanceof ApiError) throw err;
  }
}
