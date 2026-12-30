import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEFAULT_SITE_CONTENT } from '@/store/siteContentContext';
import {
  clearLockoutState,
  fetchActiveSession,
  getLockoutState,
  hasCustomLocalCredentials,
  loginAdmin,
  logoutAdmin,
  recordFailedAttempt,
  recoverAdminWithTotp,
  recoverPreviewAdminCredentials,
  resetAdminCredentialsToDefault,
  startTotpSetup,
  verifyEnableTotp,
} from '@/utils/adminAuth';
import {
  generateTotpCode,
  verifyTotpCode,
} from '@/utils/totp';
import {
  createHistoryEntry,
  diffSiteContent,
  getChangeCategories,
} from '@/utils/adminHistory';
import {
  formatDateGroupHeading,
  getDateBucket,
  getLocalDateKey,
  getYesterdayDateKey,
} from '@/utils/dateBuckets';
import {
  buildEnquiriesSheetRows,
  createCustomerEnquiriesWorkbook,
} from '@/utils/excelExport';
import {
  buildInquiryShareLinks,
  clearServerLeads,
  deleteCustomerInquiry,
  deleteCustomerSubscriber,
  dispatchInquiry,
  dispatchSubscriber,
  fetchServerLeads,
  isValidEmail,
  isValidPhone,
} from '@/utils/inquiryDelivery';
import {
  buildFeedbackReplyMailLinks,
  deleteCustomerFeedback,
  fetchAdminFeedbacks,
  replyToCustomerFeedback,
  submitCustomerFeedback,
} from '@/utils/feedbackDelivery';

describe('Inquiry validation and WhatsApp/Email link builders', () => {
  it('validates Indian and international phone numbers properly', () => {
    expect(isValidPhone('+91 95389 98799')).toBe(true);
    expect(isValidPhone('9876543210')).toBe(true);
    expect(isValidPhone('12345')).toBe(false);
    expect(isValidPhone('not-a-phone')).toBe(false);
  });

  it('validates customer email addresses properly', () => {
    expect(isValidEmail('facilities@company.com')).toBe(true);
    expect(isValidEmail('bad-email')).toBe(false);
    expect(isValidEmail('missing@domain')).toBe(false);
  });

  it('builds grounded WhatsApp and mailto inquiry links', () => {
    const links = buildInquiryShareLinks(
      {
        source: 'ContactPage',
        intent: 'visit',
        name: 'Kiran Rao',
        company: 'Horizon Suites',
        phone: '+91 98450 11223',
        email: 'kiran@horizonsuites.in',
        category: 'Electrical Works',
        details: 'Requesting switchgear inspection',
      },
      '+919538998799',
      'lingam@eaglegroupsindia.com',
    );

    expect(links.whatsappUrl).toContain('https://wa.me/919538998799?text=');
    expect(decodeURIComponent(links.whatsappUrl)).toContain('Kiran Rao');
    expect(links.mailtoUrl).toContain('mailto:lingam@eaglegroupsindia.com');
    expect(decodeURIComponent(links.mailtoUrl)).toContain('Site Visit Request');
  });

  it('stores customer inquiry messages and email subscribers in browser fallback when server is offline', async () => {
    window.localStorage.clear();
    const resInq = await dispatchInquiry({
      source: 'ContactPage',
      intent: 'quote',
      name: 'Ananya Sharma',
      company: 'Metro Heights',
      phone: '+91 98765 43210',
      email: 'ananya@metroheights.in',
      category: 'Plumbing Works',
      details: 'Need monthly AMC quote for Bengaluru tower',
    });
    expect(resInq.status).toBe('no-server');

    const resSub = await dispatchSubscriber('updates@metroheights.in');
    expect(resSub.status).toBe('no-server');

    const leads = await fetchServerLeads();
    expect(leads.inquiries).toHaveLength(1);
    expect(leads.inquiries[0].email).toBe('ananya@metroheights.in');
    expect(leads.inquiries[0].details).toContain('Bengaluru tower');
    expect(leads.subscribers).toHaveLength(1);
    expect(leads.subscribers[0].email).toBe('updates@metroheights.in');

    await deleteCustomerInquiry(leads.inquiries[0]);
    await deleteCustomerSubscriber(leads.subscribers[0]);
    const afterSingleDelete = await fetchServerLeads();
    expect(afterSingleDelete.inquiries).toHaveLength(0);
    expect(afterSingleDelete.subscribers).toHaveLength(0);

    await clearServerLeads();
    const cleared = await fetchServerLeads();
    expect(cleared.inquiries).toHaveLength(0);
    expect(cleared.subscribers).toHaveLength(0);
  });
});

describe('Admin authentication, forgot-password recovery & lockout', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    clearLockoutState();
    resetAdminCredentialsToDefault();
    await logoutAdmin();
  });

  it('rejects invalid credentials and triggers temporary lockout after 5 attempts', async () => {
    const bad = await loginAdmin('eagleadmin', 'wrong-pass');
    expect(bad.ok).toBe(false);

    for (let i = 0; i < 5; i += 1) {
      recordFailedAttempt();
    }
    const lock = getLockoutState();
    expect(lock.attempts).toBe(5);
    expect(lock.lockedUntil).toBeGreaterThan(Date.now());
  });

  it('recovers preview admin credentials via forgot-password helper and authenticates', async () => {
    await recoverPreviewAdminCredentials('siteeditor', 'NewPass@2026');
    expect(hasCustomLocalCredentials()).toBe(true);

    const loginOk = await loginAdmin('siteeditor', 'NewPass@2026');
    expect(loginOk.ok).toBe(true);
    expect(loginOk.session?.user).toBe('siteeditor');

    resetAdminCredentialsToDefault();
    expect(hasCustomLocalCredentials()).toBe(false);
  });

  it('authenticates valid default credentials without Failed to fetch when backend is offline', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new TypeError('Failed to fetch'));
    try {
      const res = await loginAdmin('eagleadmin', 'Eagle123@');
      expect(res.ok).toBe(true);
      expect(res.session?.user).toBe('eagleadmin');

      const restored = await fetchActiveSession();
      expect(restored?.user).toBe('eagleadmin');
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('links Google Authenticator TOTP, prevents code replay, and resets password cleanly', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(new TypeError('Failed to fetch'));
    try {
      const setup = await startTotpSetup('eagleadmin');
      expect(setup.secret.length).toBeGreaterThanOrEqual(16);
      expect(setup.otpauthUrl).toContain('otpauth://totp/');
      expect(setup.qrDataUrl).toContain('data:image/png;base64,');

      const liveCode = generateTotpCode(setup.secret);
      expect(liveCode).toMatch(/^\d{6}$/);
      expect(verifyTotpCode(setup.secret, liveCode).valid).toBe(true);
      expect(verifyTotpCode(setup.secret, '000000').valid).toBe(false);

      const enabled = await verifyEnableTotp(liveCode, setup.secret);
      expect(enabled.ok).toBe(true);

      // Simulate replay in the same time window should be rejected after single use
      const recoverFirst = await recoverAdminWithTotp('eagleadmin', liveCode, 'FreshPass@2026');
      expect(recoverFirst.ok).toBe(false);

      const nextWindowCode = generateTotpCode(setup.secret, Date.now() + 30_000);
      vi.setSystemTime(Date.now() + 30_000);
      const recoverOk = await recoverAdminWithTotp('eagleadmin', nextWindowCode, 'FreshPass@2026');
      expect(recoverOk.ok).toBe(true);

      const signIn = await loginAdmin('eagleadmin', 'FreshPass@2026');
      expect(signIn.ok).toBe(true);
    } finally {
      vi.useRealTimers();
      fetchSpy.mockRestore();
    }
  });
});

describe('Admin CMS change history diffs & attribution', () => {
  it('computes category, Before -> After diffs, and editor name', () => {
    const updated = {
      ...DEFAULT_SITE_CONTENT,
      email: 'support@eaglegfs.com',
      homeCopy: {
        ...DEFAULT_SITE_CONTENT.homeCopy,
        introHeading: 'RELIABLE FACILITY CARE &',
      },
    };

    const diffs = diffSiteContent(DEFAULT_SITE_CONTENT, updated);
    expect(diffs).toHaveLength(2);
    expect(getChangeCategories(diffs)).toEqual(['Contact Details', 'Home Copy']);

    const entry = createHistoryEntry({
      prev: DEFAULT_SITE_CONTENT,
      next: updated,
      actor: 'Operations Lead',
      action: 'save',
    });

    expect(entry.actor).toBe('Operations Lead');
    expect(entry.changedFields).toEqual(['Contact Details', 'Home Copy']);
    expect(entry.diffs[0].label).toBe('Contact Email');
    expect(entry.diffs[0].after).toBe('support@eaglegfs.com');
  });

  it('builds valid Excel (.xlsx) workbook with Customer Enquiries and Email Subscribers sheets', async () => {
    const sampleInquiries = [
      {
        id: 'inq_1',
        source: 'ContactPage',
        intent: 'quote' as const,
        name: 'Vikram Nair',
        company: 'Emerald Suites',
        phone: '+91 98450 22334',
        email: 'vikram@emeraldsuites.in',
        category: 'Electrical Works',
        details: 'Quarterly panel checkup',
        createdAt: '2026-12-16T10:00:00.000Z',
        remoteDelivered: true,
      },
    ];
    const sampleSubscribers = [
      {
        id: 'sub_1',
        email: 'ops@emeraldsuites.in',
        createdAt: '2026-12-16T10:05:00.000Z',
      },
    ];

    const rows = buildEnquiriesSheetRows(sampleInquiries);
    expect(rows).toHaveLength(2);

    const workbook = await createCustomerEnquiriesWorkbook(
      sampleInquiries,
      sampleSubscribers,
    );
    const buffer = await workbook.toArrayBuffer();
    const bytes = new Uint8Array(buffer);
    expect(bytes.byteLength).toBeGreaterThan(500);
    // Standard XLSX / OOXML ZIP magic header ('PK')
    expect(bytes[0]).toBe(0x50);
    expect(bytes[1]).toBe(0x4b);
  });

  it('allocates enquiries accurately into Today, Yesterday Backup, and Earlier date buckets', () => {
    const fixedNow = new Date(2026, 11, 16, 16, 30, 0);
    const todayIso = new Date(2026, 11, 16, 10, 15, 0).toISOString();
    const yesterdayIso = new Date(2026, 11, 15, 19, 45, 0).toISOString();
    const olderIso = new Date(2026, 11, 12, 9, 0, 0).toISOString();

    expect(getDateBucket(todayIso, fixedNow)).toBe('today');
    expect(getDateBucket(yesterdayIso, fixedNow)).toBe('yesterday');
    expect(getDateBucket(olderIso, fixedNow)).toBe('older');

    const todayKey = getLocalDateKey(fixedNow);
    const yesterdayKey = getYesterdayDateKey(fixedNow);
    expect(formatDateGroupHeading(todayKey, fixedNow)).toContain('Today ·');
    expect(formatDateGroupHeading(yesterdayKey, fixedNow)).toContain('Yesterday (Backup) ·');
  });

  it('detects Dedicated Team phone, email, bio, and keyPoints edits in diffSiteContent', () => {
    const updated = {
      ...DEFAULT_SITE_CONTENT,
      teamSection: {
        ...DEFAULT_SITE_CONTENT.teamSection,
        members: DEFAULT_SITE_CONTENT.teamSection.members.map((m, i) =>
          i === 0
            ? {
                ...m,
                phone: '+91 99999 11111',
                email: 'audit-updated@eaglegroupsindia.com',
                bio: 'Custom executive bio summary',
                keyPoints: ['Custom Point 1', 'Custom Point 2'],
              }
            : m,
        ),
      },
    };

    const diffs = diffSiteContent(DEFAULT_SITE_CONTENT, updated);
    expect(diffs.some((d) => d.label.includes('WhatsApp / Phone'))).toBe(true);
    expect(diffs.some((d) => d.label.includes('Email'))).toBe(true);
    expect(diffs.some((d) => d.label.includes('Profile Summary'))).toBe(true);
    expect(diffs.some((d) => d.label.includes('Key Points'))).toBe(true);
  });

  it('stores customer feedback with email, attaches Admin reply, and builds customer email reply links', async () => {
    window.localStorage.clear();
    const submitted = await submitCustomerFeedback({
      name: 'Arjun Nair',
      company: 'Grand Orion Hotel',
      email: 'arjun@grandorion.in',
      rating: 5,
      message: 'Prompt AMC servicing and spotless electrical inspection team.',
    });
    expect(submitted.feedback).toBeDefined();

    const adminList = await fetchAdminFeedbacks();
    expect(adminList).toHaveLength(1);
    expect(adminList[0].email).toBe('arjun@grandorion.in');
    expect(adminList[0].reply).toBeNull();

    const replyMessage = 'Thank you Arjun! Our Bengaluru AMC desk appreciates your kind words.';
    const replied = await replyToCustomerFeedback(
      adminList[0],
      replyMessage,
      'eagleadmin',
    );
    expect(replied.reply?.repliedBy).toBe('eagleadmin');

    const mailLinks = buildFeedbackReplyMailLinks(replied, replyMessage);
    expect(mailLinks.gmailUrl).toContain('https://mail.google.com/mail/?view=cm&fs=1&to=arjun%40grandorion.in');
    expect(mailLinks.mailtoUrl).toContain('mailto:arjun%40grandorion.in');

    const refreshedAdminList = await fetchAdminFeedbacks();
    expect(refreshedAdminList).toHaveLength(1);
    expect(refreshedAdminList[0].reply?.text).toContain('Thank you Arjun!');

    await deleteCustomerFeedback(refreshedAdminList[0]);
    expect(await fetchAdminFeedbacks()).toHaveLength(0);
  });

  it('tracks diffs for numbered Admin All-Pages sections (Why Choose Us, FAQs, Blog, AMC pillars, and Material Showcases)', () => {
    const updated = {
      ...DEFAULT_SITE_CONTENT,
      whyChoosePoints: DEFAULT_SITE_CONTENT.whyChoosePoints.map((pt, idx) =>
        idx === 0 ? { ...pt, title: 'Updated Pillar 01' } : pt,
      ),
      faqs: DEFAULT_SITE_CONTENT.faqs.map((f, idx) =>
        idx === 0 ? { ...f, question: 'Updated FAQ #01?' } : f,
      ),
      blogCopy: {
        ...DEFAULT_SITE_CONTENT.blogCopy,
        title: 'Updated Blog Hero',
      },
      blogArticles: DEFAULT_SITE_CONTENT.blogArticles.map((art, idx) =>
        idx === 0 ? { ...art, title: 'Updated Article 01' } : art,
      ),
      amcPillars: DEFAULT_SITE_CONTENT.amcPillars.map((pil, idx) =>
        idx === 0 ? { ...pil, benefit: 'Updated AMC 01 Benefit' } : pil,
      ),
      photos: {
        ...DEFAULT_SITE_CONTENT.photos,
        materialShowcases: {
          ...DEFAULT_SITE_CONTENT.photos.materialShowcases,
          'electricals-lightings': '/custom-electrical-showroom.webp',
        },
      },
    };

    const diffs = diffSiteContent(DEFAULT_SITE_CONTENT, updated);
    expect(diffs.some((d) => d.label === 'Why Choose Us Points')).toBe(true);
    expect(diffs.some((d) => d.label === 'Frequently Asked Questions')).toBe(true);
    expect(diffs.some((d) => d.label === 'Blog Index Headings & Copy')).toBe(true);
    expect(diffs.some((d) => d.label === 'Blog Articles')).toBe(true);
    expect(diffs.some((d) => d.label === 'AMC Preventive Pillars')).toBe(true);
    expect(diffs.some((d) => d.label.includes('Material 3D Showcase Photo'))).toBe(true);
  });
});
