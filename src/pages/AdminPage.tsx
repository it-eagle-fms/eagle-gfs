import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  History,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  MessageSquareQuote,
  Package,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Smartphone,
  Copy,
  Trash2,
  Upload,
  User,
  Wrench,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { gfsBgDeskFlatlayImg } from '@/constants/pageBackgroundPhotos';
import { PhotoField } from '@/components/admin/PhotoField';
import { CorporateSectionBackdrop } from '@/components/background/CorporateSectionBackdrop';
import { SectionBackgroundFX } from '@/components/background/SectionBackgroundFX';
import { ElectricalBackdrop } from '@/components/common/ElectricalBackdrop';
import { AdminFeedbackTab } from '@/features/admin/AdminFeedbackTab';
import { AdminPagesEditor } from '@/features/admin/AdminPagesEditor';
import {
  Button,
  Card,
  Container,
  Input,
  Textarea,
} from '@/components/ui';
import { DEFAULT_SITE_PHOTOS, PRODUCT_PHOTO_MAP, SERVICE_PHOTO_MAP } from '@/constants/serviceMedia';
import { type ServiceCategory } from '@/constants/servicesData';
import { resolveTeamMemberProfile } from '@/features/about/teamProfileDetails';
import { usePageSeo } from '@/hooks/usePageSeo';
import { ROUTES } from '@/routes/paths';
import { isBackendConfigured } from '@/services/apiClient';
import {
  DEFAULT_SITE_CONTENT,
  mergeSiteContentWithDefaults,
  type SiteContentState,
  useSiteContent,
} from '@/store/siteContentContext';
import { diffSiteContent } from '@/utils/adminHistory';
import {
  type DateBucket,
  formatClockTime,
  formatDayName,
  formatShortDate,
  getDateBucket,
  getLocalDateKey,
} from '@/utils/dateBuckets';
import {
  type StoredInquiry,
  type StoredSubscriber,
  clearServerLeads,
  deleteCustomerInquiry,
  deleteCustomerSubscriber,
  fetchServerLeads,
} from '@/utils/inquiryDelivery';
import {
  fetchAdminFeedbacks,
  type StoredFeedback,
} from '@/utils/feedbackDelivery';
import {
  type AdminSessionInfo,
  type RecoveryOptions,
  clearLockoutState,
  disableTotp,
  fetchActiveSession,
  fetchRecoveryOptions,
  getLockoutState,
  hasCustomLocalCredentials,
  loginAdmin,
  logoutAdmin,
  recordFailedAttempt,
  recoverAdminWithTotp,
  recoverPreviewAdminCredentials,
  recoverServerAdminCredentials,
  resetAdminCredentialsToDefault,
  startTotpSetup,
  updateAdminCredentials,
  verifyEnableTotp,
} from '@/utils/adminAuth';
import { cn } from '@/utils/cn';

type AdminTab =
  | 'enquiries'
  | 'feedbacks'
  | 'pages'
  | 'general'
  | 'headings'
  | 'photos'
  | 'services'
  | 'products'
  | 'stats-security'
  | 'history';

function TeamMemberOrderInput({
  position,
  total,
  memberLabel,
  onMove,
}: {
  position: number;
  total: number;
  memberLabel: string;
  onMove: (targetPosition: number) => void;
}) {
  const [rawValue, setRawValue] = useState(String(position));

  useEffect(() => {
    setRawValue(String(position));
  }, [position]);

  const commitValue = (val: string) => {
    const parsed = Number.parseInt(val.trim(), 10);
    if (Number.isNaN(parsed)) {
      setRawValue(String(position));
      return;
    }
    const clamped = Math.max(1, Math.min(total, parsed));
    setRawValue(String(clamped));
    if (clamped !== position) {
      onMove(clamped);
    }
  };

  return (
    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
      <span>Order (1-{total}):</span>
      <input
        type="number"
        min={1}
        max={total}
        aria-label={`Position number for ${memberLabel}`}
        value={rawValue}
        onChange={(e) => {
          const next = e.target.value;
          setRawValue(next);
          if (total <= 9) {
            const parsed = Number.parseInt(next.trim(), 10);
            if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= total && parsed !== position) {
              onMove(parsed);
            }
          }
        }}
        onBlur={() => commitValue(rawValue)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitValue(rawValue);
          }
        }}
        className="h-7 w-14 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--bg-surface)] px-2 text-center text-xs font-bold text-[var(--text-heading)] focus:border-[#D4AF37] focus:outline-none"
      />
    </label>
  );
}

export default function AdminPage() {
  const location = useLocation();
  const isEnquiriesShortcut =
    location.pathname === ROUTES.ENQUIRIES ||
    new URLSearchParams(location.search).get('tab') === 'enquiries';

  usePageSeo({
    title: isEnquiriesShortcut ? 'Customer Enquiries Dashboard' : 'Admin Content Manager',
    description: 'Authorized content administration portal for Eagle GFS.',
    canonicalPath: isEnquiriesShortcut ? ROUTES.ENQUIRIES : ROUTES.ADMIN,
    noIndex: true,
  });
  const {
    content,
    hasCustomEdits,
    history,
    updateContent,
    clearHistory,
    refreshServerHistory,
    resetToDefaults,
  } = useSiteContent();

  const backendEnabled = isBackendConfigured();

  // Captured lead inbox & customer feedback (loaded from server when backend API is connected)
  const [inquiries, setInquiries] = useState<StoredInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<StoredSubscriber[]>([]);
  const [feedbacks, setFeedbacks] = useState<StoredFeedback[]>([]);

  // Auth states
  const [session, setSession] = useState<AdminSessionInfo | null>(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [forgotMode, setForgotMode] = useState(false);
  const [recoverMethod, setRecoverMethod] = useState<'totp' | 'key'>('totp');
  const [recoveryOptions, setRecoveryOptions] = useState<RecoveryOptions>({
    totpConfigured: false,
    enrolledAt: null,
    recoveryKeyAvailable: true,
  });
  const [recoverUser, setRecoverUser] = useState('eagleadmin');
  const [recoverEmail, setRecoverEmail] = useState('');
  const [recoverTotpCode, setRecoverTotpCode] = useState('');
  const [recoverKey, setRecoverKey] = useState('');
  const [recoverNewPass, setRecoverNewPass] = useState('');
  const [recoverConfirmPass, setRecoverConfirmPass] = useState('');
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoverError, setRecoverError] = useState<string | null>(null);
  const [lockRemainingSec, setLockRemainingSec] = useState<number>(() => {
    const lock = getLockoutState();
    return lock.lockedUntil > Date.now()
      ? Math.ceil((lock.lockedUntil - Date.now()) / 1000)
      : 0;
  });

  // Editor states
  const [activeTab, setActiveTab] = useState<AdminTab>(() =>
    isEnquiriesShortcut ? 'enquiries' : 'general',
  );
  const [leadSearch, setLeadSearch] = useState('');
  const [leadIntentFilter, setLeadIntentFilter] = useState<'all' | 'quote' | 'visit'>('all');
  const [leadDateFilter, setLeadDateFilter] = useState<'all' | DateBucket>('today');
  const [leadExactDate, setLeadExactDate] = useState('');
  const [isRefreshingLeads, setIsRefreshingLeads] = useState(false);
  const [draft, setDraft] = useState<SiteContentState>(content);
  const [editorName, setEditorName] = useState('');
  const [expandedHistoryId, setExpandedHistoryId] = useState<string | null>(null);
  const [isSavingChanges, setIsSavingChanges] = useState(false);
  const [saveBanner, setSaveBanner] = useState<{
    text: string;
    tone: 'success' | 'error';
  } | null>(null);
  const prevContentRef = useRef<SiteContentState>(content);

  // Security update & Google Authenticator setup states
  const [newAdminUser, setNewAdminUser] = useState('admin');
  const [newAdminPass, setNewAdminPass] = useState('');
  const [confirmAdminPass, setConfirmAdminPass] = useState('');
  const [securityMsg, setSecurityMsg] = useState<string | null>(null);
  const [totpSetupData, setTotpSetupData] = useState<{
    secret: string;
    otpauthUrl: string;
    qrDataUrl: string;
  } | null>(null);
  const [totpConfirmCode, setTotpConfirmCode] = useState('');
  const [totpBusy, setTotpBusy] = useState(false);
  const [totpMsg, setTotpMsg] = useState<string | null>(null);

  // Restore server/preview session & authenticator recovery status on mount
  useEffect(() => {
    let active = true;
    fetchRecoveryOptions()
      .then((opts) => {
        if (!active) return;
        setRecoveryOptions(opts);
        setRecoverMethod(opts.totpConfigured ? 'totp' : backendEnabled ? 'totp' : 'key');
      })
      .catch(() => { });
    fetchActiveSession()
      .then((s) => {
        if (!active) return;
        setSession(s);
        setAuthChecking(false);
      })
      .catch(() => {
        if (active) setAuthChecking(false);
      });
    return () => {
      active = false;
    };
  }, [backendEnabled]);

  // Load server & browser-captured leads and change history when authenticated
  useEffect(() => {
    if (!session) return;
    let active = true;
    fetchServerLeads()
      .then((res) => {
        if (!active) return;
        setInquiries(res.inquiries);
        setSubscribers(res.subscribers);
      })
      .catch(() => { });
    fetchAdminFeedbacks()
      .then((list) => {
        if (!active) return;
        setFeedbacks(list);
      })
      .catch(() => { });
    void refreshServerHistory();
    return () => {
      active = false;
    };
  }, [session, backendEnabled, refreshServerHistory]);

  // Sync draft when server content loads or an external reset occurs,
  // without wiping unsaved local edits in progress.
  useEffect(() => {
    const prevSerialized = JSON.stringify(prevContentRef.current);
    prevContentRef.current = content;
    setDraft((currentDraft) => {
      if (JSON.stringify(currentDraft) === prevSerialized) {
        return content;
      }
      return currentDraft;
    });
  }, [content]);

  // Lockout countdown tick
  useEffect(() => {
    if (lockRemainingSec <= 0) return undefined;
    const t = window.setInterval(() => {
      const lock = getLockoutState();
      if (!lock.lockedUntil || lock.lockedUntil <= Date.now()) {
        setLockRemainingSec(0);
      } else {
        setLockRemainingSec(Math.ceil((lock.lockedUntil - Date.now()) / 1000));
      }
    }, 1000);
    return () => window.clearInterval(t);
  }, [lockRemainingSec]);

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLoggingIn) return;
    const lock = getLockoutState();
    if (lock.lockedUntil > Date.now()) {
      setLockRemainingSec(Math.ceil((lock.lockedUntil - Date.now()) / 1000));
      return;
    }

    setIsLoggingIn(true);
    let result: Awaited<ReturnType<typeof loginAdmin>>;
    try {
      result = await loginAdmin(loginUser, loginPass);
    } catch (err) {
      result = {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to sign in.',
      };
    } finally {
      setIsLoggingIn(false);
    }

    if (!result.ok || !result.session) {
      const next = recordFailedAttempt();
      if (next.lockedUntil > Date.now()) {
        setLockRemainingSec(Math.ceil((next.lockedUntil - Date.now()) / 1000));
        setAuthError('Too many failed attempts. Login temporarily locked for security.');
      } else {
        const remaining = Math.max(0, 5 - next.attempts);
        setAuthError(
          `${result.error ?? 'Invalid username or passcode.'} (${remaining} ${remaining === 1 ? 'attempt' : 'attempts'} remaining)`,
        );
      }
      return;
    }

    clearLockoutState();
    setSession(result.session);
    setLoginPass('');
    setAuthError(null);
    setAuthNotice(null);
  };

  const handleRecoverSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isRecovering) return;

    const minPassLen = backendEnabled ? 8 : 6;
    if (recoverUser.trim().length < 3 || recoverNewPass.length < minPassLen) {
      setRecoverError(
        `Username (min 3 chars) and new passcode (min ${minPassLen} characters) are required.`,
      );
      return;
    }
    if (recoverNewPass !== recoverConfirmPass) {
      setRecoverError('New passcodes do not match.');
      return;
    }

    setRecoverError(null);
    setIsRecovering(true);
    try {
      if (recoverMethod === 'totp') {
        const cleanCode = recoverTotpCode.replace(/\D/g, '');
        if (cleanCode.length !== 6) {
          setRecoverError('Enter the 6-digit code shown in Google Authenticator.');
          return;
        }
        const res = await recoverAdminWithTotp(recoverUser, cleanCode, recoverNewPass);
        if (!res.ok) {
          setRecoverError(res.error ?? 'Invalid 6-digit Authenticator code.');
          return;
        }
      } else if (backendEnabled) {
        if (!recoverKey.trim()) {
          setRecoverError('Please enter your server recovery key.');
          return;
        }
        const res = await recoverServerAdminCredentials(
          recoverUser,
          recoverKey,
          recoverNewPass,
        );
        if (!res.ok) {
          setRecoverError(res.error ?? 'Unable to reset admin password.');
          return;
        }
      } else {
        if (
          recoverEmail.trim().toLowerCase() !== content.email.trim().toLowerCase()
        ) {
          setRecoverError(
            `Registered admin contact email does not match (${content.email}).`,
          );
          return;
        }
        await recoverPreviewAdminCredentials(recoverUser, recoverNewPass);
      }

      setLoginUser(recoverUser.trim().toLowerCase());
      setLoginPass('');
      setRecoverTotpCode('');
      setRecoverKey('');
      setRecoverNewPass('');
      setRecoverConfirmPass('');
      setLockRemainingSec(0);
      setForgotMode(false);
      setAuthError(null);
      setAuthNotice(
        recoverMethod === 'totp'
          ? 'Admin passcode updated cleanly via Google Authenticator. Sign in with your new passcode.'
          : backendEnabled
            ? 'Admin passcode updated. Your previous recovery key is replaced in .env.'
            : 'Admin passcode has been updated. Sign in with your new credentials below.',
      );
    } finally {
      setIsRecovering(false);
    }
  };

  const handleGenerateTotpQr = async () => {
    setTotpBusy(true);
    setTotpMsg(null);
    try {
      const setup = await startTotpSetup(session?.user || 'eagleadmin');
      setTotpSetupData(setup);
      setTotpConfirmCode('');
    } catch (err) {
      setTotpMsg(err instanceof Error ? err.message : 'Unable to generate Authenticator QR.');
    } finally {
      setTotpBusy(false);
    }
  };

  const handleActivateTotp = async (e: FormEvent) => {
    e.preventDefault();
    if (!totpSetupData) return;
    setTotpBusy(true);
    setTotpMsg(null);
    try {
      const res = await verifyEnableTotp(totpConfirmCode, totpSetupData.secret);
      if (!res.ok) {
        setTotpMsg(res.error ?? 'Unable to verify code.');
        return;
      }
      setRecoveryOptions((prev) => ({
        ...prev,
        totpConfigured: true,
        enrolledAt: res.enrolledAt ?? new Date().toISOString(),
      }));
      setRecoverMethod('totp');
      setTotpSetupData(null);
      setTotpConfirmCode('');
      setTotpMsg('Google Authenticator linked! You can now reset forgot password using your phone.');
    } finally {
      setTotpBusy(false);
    }
  };

  const handleDisableTotp = async () => {
    setTotpBusy(true);
    setTotpMsg(null);
    try {
      await disableTotp();
      setRecoveryOptions((prev) => ({
        ...prev,
        totpConfigured: false,
        enrolledAt: null,
      }));
      setTotpSetupData(null);
      setTotpMsg('Google Authenticator unlinked.');
    } catch (err) {
      setTotpMsg(err instanceof Error ? err.message : 'Unable to unlink authenticator.');
    } finally {
      setTotpBusy(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setSession(null);
    setSaveBanner(null);
  };

  const flashBanner = (text: string, tone: 'success' | 'error' = 'success') => {
    setSaveBanner({ text, tone });
    window.setTimeout(
      () => setSaveBanner((cur) => (cur?.text === text ? null : cur)),
      tone === 'error' ? 7000 : 4500,
    );
  };

  const getActorName = () => editorName.trim() || session?.user || 'admin';

  const pendingDiffs = diffSiteContent(content, draft);
  const hasUnsavedChanges =
    pendingDiffs.length > 0 || JSON.stringify(content) !== JSON.stringify(draft);

  const handleSaveAll = async () => {
    if (isSavingChanges) return;
    if (!hasUnsavedChanges) {
      flashBanner('No content changes detected to save.');
      return;
    }
    setIsSavingChanges(true);
    try {
      const result = await updateContent(draft, { actor: getActorName(), action: 'save' });
      if (!result.ok) {
        flashBanner(
          result.error || 'Could not save changes. Please sign in again and retry.',
          'error',
        );
        return;
      }
      const changeCount = Math.max(pendingDiffs.length, 1);
      flashBanner(
        `Saved ${changeCount} ${changeCount === 1 ? 'change' : 'changes'} by ${getActorName()}${result.synced ? ' to live database' : ' (browser preview)'} and logged in History!`,
        'success',
      );
    } finally {
      setIsSavingChanges(false);
    }
  };

  const handleResetAll = async () => {
    if (isSavingChanges) return;
    setIsSavingChanges(true);
    try {
      const result = await resetToDefaults(getActorName());
      if (!result.ok) {
        flashBanner(result.error || 'Unable to reset defaults.', 'error');
        return;
      }
      setDraft(DEFAULT_SITE_CONTENT);
      flashBanner(`Restored default Eagle GFS website content by ${getActorName()}.`);
    } finally {
      setIsSavingChanges(false);
    }
  };

  const handleExportSnapshot = (snapshot: SiteContentState, prefix = 'eagle-gfs-content') => {
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${prefix}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    handleExportSnapshot(draft);
  };

  const handleRefreshLeads = async () => {
    setIsRefreshingLeads(true);
    try {
      const res = await fetchServerLeads();
      setInquiries(res.inquiries);
      setSubscribers(res.subscribers);
      flashBanner('Refreshed customer enquiries & email subscribers.');
    } catch {
      flashBanner('Unable to refresh leads right now.');
    } finally {
      setIsRefreshingLeads(false);
    }
  };

  const handleDeleteInquiry = async (inquiry: StoredInquiry) => {
    try {
      await deleteCustomerInquiry(inquiry);
      setInquiries((prev) => prev.filter((item) => item.id !== inquiry.id));
      flashBanner(`Deleted enquiry from ${inquiry.name}.`);
    } catch (err) {
      flashBanner(
        err instanceof Error ? err.message : 'Unable to delete enquiry.',
      );
    }
  };

  const handleDeleteSubscriber = async (subscriber: StoredSubscriber) => {
    try {
      await deleteCustomerSubscriber(subscriber);
      setSubscribers((prev) => prev.filter((item) => item.id !== subscriber.id));
      flashBanner(`Deleted subscriber ${subscriber.email}.`);
    } catch (err) {
      flashBanner(
        err instanceof Error ? err.message : 'Unable to delete subscriber.',
      );
    }
  };

  const handleClearAllInquiries = async () => {
    try {
      await clearServerLeads('inquiries');
      setInquiries([]);
      flashBanner('Deleted all customer enquiries.');
    } catch (err) {
      flashBanner(
        err instanceof Error ? err.message : 'Unable to delete enquiries.',
      );
    }
  };

  const handleClearAllSubscribers = async () => {
    try {
      await clearServerLeads('subscribers');
      setSubscribers([]);
      flashBanner('Deleted all email subscribers.');
    } catch (err) {
      flashBanner(
        err instanceof Error ? err.message : 'Unable to delete subscribers.',
      );
    }
  };

  const todayInquiriesCount = inquiries.filter(
    (inq) => getDateBucket(inq.createdAt) === 'today',
  ).length;
  const yesterdayInquiriesCount = inquiries.filter(
    (inq) => getDateBucket(inq.createdAt) === 'yesterday',
  ).length;
  const olderInquiriesCount = inquiries.filter(
    (inq) => getDateBucket(inq.createdAt) === 'older',
  ).length;

  const normalizedSearch = leadSearch.trim().toLowerCase();
  const filteredInquiries = [...inquiries]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .filter((inq) => {
      if (leadIntentFilter !== 'all' && inq.intent !== leadIntentFilter) {
        return false;
      }
      if (leadExactDate) {
        if (getLocalDateKey(inq.createdAt) !== leadExactDate) {
          return false;
        }
      } else if (
        leadDateFilter !== 'all' &&
        getDateBucket(inq.createdAt) !== leadDateFilter
      ) {
        return false;
      }
      if (!normalizedSearch) return true;
      return [
        inq.name,
        inq.company ?? '',
        inq.phone,
        inq.email,
        inq.category ?? '',
        inq.source,
        inq.details,
        formatDayName(inq.createdAt),
        formatShortDate(inq.createdAt),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedSearch);
    });

  const moveTeamMember = (fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex || toIndex < 0) return;
    setDraft((prev) => {
      const list = [...prev.teamSection.members];
      if (fromIndex >= list.length || toIndex >= list.length) return prev;
      const [moved] = list.splice(fromIndex, 1);
      list.splice(toIndex, 0, moved);
      return {
        ...prev,
        teamSection: { ...prev.teamSection, members: list },
      };
    });
  };

  const renderTeamMemberCard = (
    member: SiteContentState['teamSection']['members'][number],
    idx: number,
  ) => (
    <div
      key={member.id}
      className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--bg-subtle)] p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#182B49] uppercase dark:text-[#F5E08E]">
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#182B49] px-1.5 text-[11px] font-black text-[#F5E08E] dark:bg-[#D4AF37] dark:text-[#111E33]">
            {idx + 1}
          </span>
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          Slot #{idx + 1}
        </span>
        <div className="flex items-center gap-3">
          <TeamMemberOrderInput
            position={idx + 1}
            total={draft.teamSection.members.length}
            memberLabel={member.name || `Member #${idx + 1}`}
            onMove={(targetPos) => moveTeamMember(idx, targetPos - 1)}
          />
          <button
            type="button"
            onClick={() =>
              setDraft((p) => ({
                ...p,
                teamSection: {
                  ...p.teamSection,
                  members: p.teamSection.members.filter((m) => m.id !== member.id),
                },
              }))
            }
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="Name"
          value={member.name}
          placeholder="Enter team member name"
          onChange={(e) =>
            setDraft((p) => ({
              ...p,
              teamSection: {
                ...p.teamSection,
                members: p.teamSection.members.map((m) =>
                  m.id === member.id ? { ...m, name: e.target.value } : m,
                ),
              },
            }))
          }
        />
        <Input
          label="Position / Role"
          value={member.role}
          placeholder="Enter position or designation"
          onChange={(e) =>
            setDraft((p) => ({
              ...p,
              teamSection: {
                ...p.teamSection,
                members: p.teamSection.members.map((m) =>
                  m.id === member.id ? { ...m, role: e.target.value } : m,
                ),
              },
            }))
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Input
          label="WhatsApp / Phone Number"
          value={member.phone ?? ''}
          placeholder="+91 95389 98799"
          onChange={(e) =>
            setDraft((p) => ({
              ...p,
              teamSection: {
                ...p.teamSection,
                members: p.teamSection.members.map((m) =>
                  m.id === member.id ? { ...m, phone: e.target.value } : m,
                ),
              },
            }))
          }
        />
        <Input
          label="Gmail / Email Address"
          value={member.email ?? ''}
          placeholder="name@eaglegroupsindia.com"
          onChange={(e) =>
            setDraft((p) => ({
              ...p,
              teamSection: {
                ...p.teamSection,
                members: p.teamSection.members.map((m) =>
                  m.id === member.id ? { ...m, email: e.target.value } : m,
                ),
              },
            }))
          }
        />
      </div>

      <Textarea
        label="Profile Summary (Optional — leave blank to auto-match role)"
        rows={2}
        value={member.bio ?? ''}
        placeholder={resolveTeamMemberProfile({ ...member, bio: undefined }).bio}
        onChange={(e) =>
          setDraft((p) => ({
            ...p,
            teamSection: {
              ...p.teamSection,
              members: p.teamSection.members.map((m) =>
                m.id === member.id ? { ...m, bio: e.target.value } : m,
              ),
            },
          }))
        }
      />

      <Textarea
        label="Key Points (Optional, one per line — auto-filled by role if empty)"
        rows={3}
        value={(member.keyPoints ?? []).join('\n')}
        placeholder={resolveTeamMemberProfile({ ...member, keyPoints: undefined }).keyPoints.join('\n')}
        onChange={(e) =>
          setDraft((p) => ({
            ...p,
            teamSection: {
              ...p.teamSection,
              members: p.teamSection.members.map((m) =>
                m.id === member.id
                  ? {
                    ...m,
                    keyPoints: e.target.value
                      .split('\n')
                      .map((line) => line.replace(/^\s*[-•]\s*/, '')),
                  }
                  : m,
              ),
            },
          }))
        }
      />

      <PhotoField
        label={`#${idx + 1} · ${member.name || `Member #${idx + 1}`} Portrait`}
        hint="Upload photo or choose from presets"
        value={member.photo}
        defaultValue={
          (DEFAULT_SITE_CONTENT.teamSection.members.find((d) => d.id === member.id) ??
            DEFAULT_SITE_CONTENT.teamSection.members[idx])?.photo
        }
        onChange={(url) =>
          setDraft((p) => ({
            ...p,
            teamSection: {
              ...p.teamSection,
              members: p.teamSection.members.map((m) =>
                m.id === member.id ? { ...m, photo: url } : m,
              ),
            },
          }))
        }
      />
    </div>
  );

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<SiteContentState>;
        const merged = mergeSiteContentWithDefaults(parsed);
        setDraft(merged);
        const result = await updateContent(merged, { actor: getActorName(), action: 'import' });
        if (!result.ok) {
          flashBanner(result.error || 'Unable to save imported backup.', 'error');
          return;
        }
        flashBanner(`Imported backup JSON by ${getActorName()} and logged in History!`);
      } catch {
        flashBanner('Invalid JSON backup file.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleUpdatePasscode = async (e: FormEvent) => {
    e.preventDefault();
    const minPassLen = backendEnabled ? 8 : 6;
    if (newAdminUser.trim().length < 3 || newAdminPass.length < minPassLen) {
      setSecurityMsg(
        `Username (min 3 chars) and passcode (min ${minPassLen} characters) are required.`,
      );
      return;
    }
    if (newAdminPass !== confirmAdminPass) {
      setSecurityMsg('New passcodes do not match.');
      return;
    }
    try {
      await updateAdminCredentials(newAdminUser, newAdminPass);
      setNewAdminPass('');
      setConfirmAdminPass('');
      setSecurityMsg(
        backendEnabled
          ? 'Admin login credentials updated on the backend server.'
          : 'Admin login credentials updated securely on this browser.',
      );
    } catch (err) {
      setSecurityMsg(
        err instanceof Error ? err.message : 'Unable to update admin credentials.',
      );
    }
  };

  if (authChecking) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-white dark:bg-[#0D1627]">
        <p className="text-sm font-medium text-[var(--text-muted)]">Verifying admin session…</p>
      </section>
    );
  }

  // Unauthenticated: Clean Protected Admin Sign-In Card
  if (!session) {
    return (
      <section className="relative flex min-h-[78vh] items-center overflow-hidden bg-white/55 py-16 dark:bg-[#0D1627]/60">
        <CorporateSectionBackdrop
          imageSrc={gfsBgDeskFlatlayImg}
          tone="hero"
          priority
          dataPageBg="admin-login-hero"
        />
        <ElectricalBackdrop variant="hero" className="opacity-45" />
        <SectionBackgroundFX variant="contact" tone="light" />
        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-md"
          >
            <Card padding="lg" className="border-[#D4AF37]/50 shadow-2xl">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-white p-1.5 shadow-md">
                  <img
                    src={content.photos.brandLogo}
                    alt={`${content.brand.name} Admin emblem`}
                    width={64}
                    height={64}
                    decoding="async"
                    className="h-full w-full rounded-full object-contain"
                  />
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#FFF8E7] px-3 py-1 text-[11px] font-bold tracking-wider text-[#8A6811] uppercase dark:bg-[#182B49] dark:text-[#F5E08E]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Protected Admin Portal</span>
                </span>
                <h1 className="text-h3 mt-3 text-[#182B49] dark:text-white">
                  Website Content Manager Login
                </h1>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  Sign in with authorized {content.brand.name} credentials to update
                  services, materials, headings, wording, photos, stats, or contact details easily.
                </p>
              </div>

              {forgotMode ? (
                <form onSubmit={handleRecoverSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-2 gap-2 rounded-[var(--radius-md)] border border-slate-200 bg-slate-50 p-1 dark:border-white/10 dark:bg-[#111E33]">
                    <button
                      type="button"
                      onClick={() => {
                        setRecoverMethod('totp');
                        setRecoverError(null);
                      }}
                      className={cn(
                        'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-xs font-bold transition-colors',
                        recoverMethod === 'totp'
                          ? 'bg-[#182B49] text-[#F5E08E] shadow-xs dark:bg-[#D4AF37] dark:text-[#182B49]'
                          : 'text-slate-600 hover:text-[#182B49] dark:text-slate-300',
                      )}
                    >
                      <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Authenticator App</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRecoverMethod('key');
                        setRecoverError(null);
                      }}
                      className={cn(
                        'inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-2 text-xs font-bold transition-colors',
                        recoverMethod === 'key'
                          ? 'bg-[#182B49] text-[#F5E08E] shadow-xs dark:bg-[#D4AF37] dark:text-[#182B49]'
                          : 'text-slate-600 hover:text-[#182B49] dark:text-slate-300',
                      )}
                    >
                      <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{backendEnabled ? 'Server Key' : 'Company Email'}</span>
                    </button>
                  </div>

                  <div className="rounded-[var(--radius-sm)] border border-[#D4AF37]/40 bg-[#FFF8E7] px-3 py-2.5 text-xs leading-relaxed text-[#182B49] dark:bg-[#182B49] dark:text-slate-200">
                    {recoverMethod === 'totp'
                      ? recoveryOptions.totpConfigured
                        ? 'Open Google Authenticator on your phone and enter the live 6-digit code to set a new passcode.'
                        : 'Once linked in Stats, Backup & Passcode, open Google Authenticator and enter the 6-digit code here. Not linked yet? Switch to the backup tab above.'
                      : backendEnabled
                        ? 'Enter your admin username and server recovery key (ADMIN_RECOVERY_KEY) to set a new passcode.'
                        : `Verify the registered company email (${content.email}) to set a new browser preview passcode.`}
                  </div>

                  <Input
                    label="Admin Username"
                    value={recoverUser}
                    onChange={(e) => setRecoverUser(e.target.value)}
                    placeholder="eagleadmin"
                    autoComplete="username"
                    required
                  />

                  {recoverMethod === 'totp' ? (
                    <Input
                      label="Google Authenticator 6-Digit Code"
                      inputMode="numeric"
                      maxLength={6}
                      value={recoverTotpCode}
                      onChange={(e) => setRecoverTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="Enter 6-digit phone code (e.g. 482910)"
                      autoComplete="one-time-code"
                      required
                    />
                  ) : backendEnabled ? (
                    <Input
                      label="Server Recovery Key"
                      type="password"
                      value={recoverKey}
                      onChange={(e) => setRecoverKey(e.target.value)}
                      placeholder="Enter ADMIN_RECOVERY_KEY"
                      required
                    />
                  ) : (
                    <Input
                      label="Registered Admin Email"
                      type="email"
                      value={recoverEmail}
                      onChange={(e) => setRecoverEmail(e.target.value)}
                      placeholder={content.email}
                      required
                    />
                  )}

                  <Input
                    label={`New Passcode (min ${backendEnabled ? 8 : 6} characters)`}
                    type="password"
                    value={recoverNewPass}
                    onChange={(e) => setRecoverNewPass(e.target.value)}
                    placeholder="Enter new passcode"
                    autoComplete="new-password"
                    required
                  />

                  <Input
                    label="Confirm New Passcode"
                    type="password"
                    value={recoverConfirmPass}
                    onChange={(e) => setRecoverConfirmPass(e.target.value)}
                    placeholder="Re-enter new passcode"
                    autoComplete="new-password"
                    required
                  />

                  {recoverError && (
                    <p
                      role="alert"
                      className="rounded-[var(--radius-sm)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs font-medium text-[var(--status-error-text)]"
                    >
                      {recoverError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isRecovering}
                    className="w-full"
                    leftIcon={<KeyRound className="h-4 w-4" />}
                  >
                    {isRecovering ? 'Resetting Passcode...' : 'Reset Admin Passcode'}
                  </Button>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(false);
                        setRecoverError(null);
                      }}
                      className="cursor-pointer font-semibold text-[#182B49] hover:text-[#8A6811] hover:underline dark:text-slate-200 dark:hover:text-[#F5E08E]"
                    >
                      &larr; Back to Sign In
                    </button>

                    {!backendEnabled && (
                      <button
                        type="button"
                        onClick={() => {
                          resetAdminCredentialsToDefault();
                          clearLockoutState();
                          setLockRemainingSec(0);
                          setLoginUser('eagleadmin');
                          setLoginPass('');
                          setForgotMode(false);
                          setRecoverError(null);
                          setAuthError(null);
                          setAuthNotice(
                            'Preview credentials restored to defaults. Enter your default username and passcode to sign in.',
                          );
                        }}
                        className="cursor-pointer font-semibold text-[#8A6811] hover:underline dark:text-[#F5E08E]"
                      >
                        Restore Default Preview Login
                      </button>
                    )}
                  </div>
                </form>
              ) : (
                <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
                  <Input
                    label="Admin Username"
                    value={loginUser}
                    onChange={(e) => setLoginUser(e.target.value)}
                    placeholder="Enter admin username"
                    autoComplete="username"
                    required
                  />

                  <div>
                    <div className="relative">
                      <Input
                        label="Passcode"
                        type={showPass ? 'text' : 'password'}
                        value={loginPass}
                        onChange={(e) => setLoginPass(e.target.value)}
                        placeholder="Enter admin passcode"
                        autoComplete="current-password"
                        className="pr-10"
                        leftIcon={<KeyRound className="h-4 w-4" />}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass((p) => !p)}
                        aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                        className="absolute right-3 bottom-2.5 cursor-pointer text-slate-400 hover:text-[#182B49]"
                      >
                        {showPass ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <div className="mt-1.5 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(true);
                          setRecoverError(null);
                          setAuthError(null);
                          setAuthNotice(null);
                          if (loginUser.trim()) setRecoverUser(loginUser.trim());
                        }}
                        className="cursor-pointer text-xs font-semibold text-[#8A6811] hover:underline dark:text-[#F5E08E]"
                      >
                        Forgot password?
                      </button>
                    </div>
                  </div>

                  {authNotice && (
                    <p
                      role="status"
                      className="rounded-[var(--radius-sm)] border border-emerald-400 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-200"
                    >
                      {authNotice}
                    </p>
                  )}

                  {authError && (
                    <div
                      role="alert"
                      className="space-y-1.5 rounded-[var(--radius-sm)] border border-[var(--status-error-border)] bg-[var(--status-error-bg)] px-3 py-2 text-xs font-medium text-[var(--status-error-text)]"
                    >
                      <p>{authError}</p>
                      {!backendEnabled && hasCustomLocalCredentials() && (
                        <button
                          type="button"
                          onClick={() => {
                            resetAdminCredentialsToDefault();
                            clearLockoutState();
                            setLockRemainingSec(0);
                            setAuthError(
                              'Browser preview login restored to defaults. Enter the default username and passcode to sign in.',
                            );
                          }}
                          className="cursor-pointer font-semibold underline"
                        >
                          Reset browser preview credentials to default
                        </button>
                      )}
                    </div>
                  )}

                  {lockRemainingSec > 0 && (
                    <p className="rounded-[var(--radius-sm)] border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                      Security cooldown active. Try again in {lockRemainingSec}s.
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={lockRemainingSec > 0 || isLoggingIn}
                    className="w-full"
                    leftIcon={<ShieldCheck className="h-4 w-4" />}
                  >
                    {isLoggingIn ? 'Signing In...' : 'Sign In to Admin Editor'}
                  </Button>
                </form>
              )}

              <p className="mt-5 border-t border-[var(--border-default)] pt-4 text-center text-[11px] leading-relaxed text-[var(--text-muted)]">
                {backendEnabled
                  ? 'Authenticated against server API via scrypt password verification & HttpOnly session cookies.'
                  : 'Static preview mode (VITE_API_BASE_URL not configured): browser-local preview only — configure server/index.mjs for production security.'}
              </p>
            </Card>
          </motion.div>
        </Container>
      </section>
    );
  }

  // Authenticated: Visual Easy-To-Edit CMS Dashboard
  return (
    <div className="relative min-h-screen bg-[#F8FAFD] py-10 dark:bg-[#0D1627]">
      <Container>
        {/* Single Sticky Top Admin Header Bar */}
        <div className="sticky top-[78px] z-30 mb-6 flex flex-col justify-between gap-4 rounded-[var(--radius-xl)] border border-[#D4AF37]/45 bg-[#182B49]/95 p-5 text-white shadow-lg backdrop-blur-md lg:flex-row lg:items-center">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1 ring-2 ring-[#D4AF37]">
              <img
                src={content.photos.brandLogo}
                alt={`${content.brand.name} logo`}
                width={44}
                height={44}
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-h4 font-bold text-white">
                  {content.brand.name} Live Editor
                </h1>
                {hasCustomEdits && (
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-300">
                    Custom Edits Active
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300">
                Signed in as <strong className="text-[#F5E08E]">{session.user}</strong> (
                {session.role}) ·{' '}
                {session.mode === 'server'
                  ? 'Connected to live backend database'
                  : 'Preview mode (browser-local storage only — connect VITE_API_BASE_URL for live sync)'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] border border-white/20 bg-white/10 px-2.5 text-xs text-slate-200">
              <User className="h-3.5 w-3.5 text-[#F5E08E]" aria-hidden="true" />
              <span className="sr-only">Updated by</span>
              <input
                type="text"
                value={editorName}
                onChange={(e) => setEditorName(e.target.value)}
                placeholder={`Edited by: ${session.user}`}
                aria-label="Edited by name"
                className="w-36 bg-transparent text-xs font-medium text-white placeholder:text-slate-300 focus:outline-none"
              />
            </label>
            <Link
              to={ROUTES.HOME}
              className="inline-flex h-9 items-center gap-1.5 rounded-[var(--radius-md)] border border-white/25 bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-white/20"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Live Site</span>
            </Link>
            <Button
              size="sm"
              disabled={isSavingChanges}
              onClick={() => void handleSaveAll()}
              leftIcon={<Save className="h-3.5 w-3.5" />}
            >
              {isSavingChanges
                ? 'Saving...'
                : hasUnsavedChanges
                  ? `Save All Changes (${Math.max(pendingDiffs.length, 1)})`
                  : 'Save All Changes'}
            </Button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border border-red-400/50 bg-red-500/15 px-3 text-xs font-semibold text-red-200 hover:bg-red-500/25"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {saveBanner && (
          <div
            role={saveBanner.tone === 'error' ? 'alert' : 'status'}
            className={cn(
              'mb-5 flex items-center gap-2 rounded-[var(--radius-md)] border px-4 py-3 text-xs font-semibold shadow-xs',
              saveBanner.tone === 'error'
                ? 'border-red-400 bg-red-50 text-red-800 dark:border-red-500/60 dark:bg-red-950/50 dark:text-red-200'
                : 'border-emerald-400 bg-emerald-50 text-emerald-800',
            )}
          >
            <CheckCircle2
              className={cn(
                'h-4 w-4 shrink-0',
                saveBanner.tone === 'error' ? 'text-red-600 dark:text-red-300' : 'text-emerald-600',
              )}
            />
            <span>{saveBanner.text}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              { id: 'enquiries', label: `Enquiries (${inquiries.length})`, icon: Inbox },
              { id: 'feedbacks', label: `Feedback (${feedbacks.length})`, icon: MessageSquareQuote },
              { id: 'pages', label: 'All Pages (01–10)', icon: Layers },
              { id: 'general', label: 'Brand, Hero & Contact', icon: Building2 },
              { id: 'headings', label: 'Headings & Wording', icon: FileText },
              { id: 'photos', label: 'Photos & Media', icon: ImageIcon },
              { id: 'services', label: `Services (${draft.services.length})`, icon: Wrench },
              { id: 'products', label: `Materials (${draft.products.length})`, icon: Package },
              { id: 'history', label: `History (${history.length})`, icon: History },
              { id: 'stats-security', label: 'Stats, Backup & Passcode', icon: ShieldCheck },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-[13px]',
                  active
                    ? 'eg-btn-gold text-[#182B49]'
                    : 'border border-slate-200 bg-white text-[#182B49] hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#172742] dark:text-white',
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 0: Customer Enquiries & Email Analysis Workspace */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Today Enquiries', value: todayInquiriesCount },
                { label: 'Yesterday', value: yesterdayInquiriesCount },
                { label: 'Total Stored Leads', value: inquiries.length },
                { label: 'Email Subscribers', value: subscribers.length },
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

            {/* Customer Enquiries Register (Zero-Scroll ERP Format) */}
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-slate-200 bg-white shadow-xs dark:border-white/15 dark:bg-[#141A22]">
              {/* Top ERP Tabs + Compact Filter Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-white/10 dark:bg-[#111E33]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className="mr-2 text-sm font-extrabold text-[#182B49] dark:text-white">
                    Customer Enquiries
                  </h2>
                  {(
                    [
                      { id: 'today', label: `Today (${todayInquiriesCount})` },
                      { id: 'yesterday', label: `Yesterday (${yesterdayInquiriesCount})` },
                      { id: 'older', label: `Older (${olderInquiriesCount})` },
                      { id: 'all', label: `All (${inquiries.length})` },
                    ] as const
                  ).map((bucket) => (
                    <button
                      key={bucket.id}
                      type="button"
                      onClick={() => {
                        setLeadExactDate('');
                        setLeadDateFilter(bucket.id);
                      }}
                      className={cn(
                        'cursor-pointer rounded-md px-2.5 py-1 text-[11.5px] font-bold transition-colors',
                        !leadExactDate && leadDateFilter === bucket.id
                          ? 'bg-[#182B49] text-[#F5E08E] shadow-2xs dark:bg-[#D4AF37] dark:text-[#182B49]'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-[#D4AF37] dark:border-white/15 dark:bg-[#182B49] dark:text-slate-200',
                      )}
                    >
                      {bucket.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="date"
                    value={leadExactDate}
                    onChange={(e) => {
                      setLeadExactDate(e.target.value);
                      setLeadDateFilter('all');
                    }}
                    aria-label="Filter enquiries by calendar date"
                    className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs font-medium text-slate-800 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-[#182B49] dark:text-white"
                  />
                  <select
                    value={leadIntentFilter}
                    onChange={(e) =>
                      setLeadIntentFilter(e.target.value as 'all' | 'quote' | 'visit')
                    }
                    aria-label="Filter by enquiry type"
                    className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-800 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-[#182B49] dark:text-white"
                  >
                    <option value="all">All Types</option>
                    <option value="quote">Quotes</option>
                    <option value="visit">Site Visits</option>
                  </select>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={leadSearch}
                      onChange={(e) => setLeadSearch(e.target.value)}
                      placeholder="Search..."
                      aria-label="Search customer enquiries"
                      className="h-8 w-44 rounded-md border border-slate-200 bg-white pr-2.5 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-white/15 dark:bg-[#182B49] dark:text-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleRefreshLeads}
                    disabled={isRefreshingLeads}
                    title="Refresh"
                    aria-label="Refresh enquiries"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-emerald-700 hover:bg-slate-50 dark:border-white/15 dark:bg-[#182B49] dark:text-[#F5E08E]"
                  >
                    <RefreshCw
                      className={cn('h-3.5 w-3.5', isRefreshingLeads && 'animate-spin')}
                      aria-hidden="true"
                    />
                  </button>
                  {inquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={() => void handleClearAllInquiries()}
                      className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md border border-red-300 bg-red-50 px-2.5 text-[11px] font-bold text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete All</span>
                    </button>
                  )}
                </div>
              </div>

              {filteredInquiries.length === 0 ? (
                <div className="p-8 text-center">
                  <Inbox className="mx-auto h-7 w-7 text-[#B8860B] opacity-75" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold text-[var(--text-heading)]">
                    {leadDateFilter === 'today' && !leadExactDate
                      ? 'No enquiries for Today'
                      : 'No enquiries found'}
                  </p>
                  {leadDateFilter === 'today' && !leadExactDate && yesterdayInquiriesCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setLeadDateFilter('yesterday')}
                      className="eg-btn-gold mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-[#182B49]"
                    >
                      <History className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Yesterday Backup ({yesterdayInquiriesCount})</span>
                    </button>
                  )}
                </div>
              ) : (
                <table className="w-full table-fixed border-collapse text-left text-[12px]">
                  <colgroup>
                    <col className="w-[48px]" />
                    <col className="w-[11%]" />
                    <col className="w-[11%]" />
                    <col className="w-[10%]" />
                    <col className="w-[16%]" />
                    <col className="w-[15%]" />
                    <col className="w-[18%]" />
                    <col className="w-[10%]" />
                    <col className="w-[104px]" />
                  </colgroup>
                  <thead>
                    <tr className="divide-x divide-slate-200 border-b border-slate-200 bg-slate-50 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase dark:divide-white/10 dark:border-white/10 dark:bg-[#111E33] dark:text-slate-300">
                      <th className="px-2 py-2.5 text-center">S NO</th>
                      <th className="px-2.5 py-2.5">DATE &amp; TIME</th>
                      <th className="px-2.5 py-2.5">CUSTOMER NAME</th>
                      <th className="px-2.5 py-2.5">PHONE</th>
                      <th className="px-2.5 py-2.5">EMAIL</th>
                      <th className="px-2.5 py-2.5">REQUIREMENT</th>
                      <th className="px-2.5 py-2.5">MESSAGE</th>
                      <th className="px-2 py-2.5 text-center">STATUS</th>
                      <th className="px-2 py-2.5 text-center">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-white/10 dark:bg-[#141A22]">
                    {filteredInquiries.map((inq, idx) => {
                      const bucket = getDateBucket(inq.createdAt);
                      const waDigits = inq.phone.replace(/\D/g, '');
                      const waReplyUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
                        `Hello ${inq.name}, thank you for contacting Eagle GFS regarding ${inq.category || 'your facility enquiry'}.`,
                      )}`;
                      return (
                        <tr
                          key={inq.id}
                          className="divide-x divide-slate-200 align-top transition-colors hover:bg-slate-50/90 dark:divide-white/10 dark:hover:bg-[#1A2536]"
                        >
                          <td className="px-2 py-3 text-center font-semibold text-slate-600 dark:text-slate-300">
                            {idx + 1}
                          </td>
                          <td className="px-2.5 py-3 text-slate-800 dark:text-slate-200">
                            <p className="font-semibold">{formatShortDate(inq.createdAt)}</p>
                            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {formatDayName(inq.createdAt).slice(0, 3)} · {formatClockTime(inq.createdAt)}
                            </p>
                          </td>
                          <td className="px-2.5 py-3 break-words">
                            <p className="font-bold text-slate-900 uppercase dark:text-white">
                              {inq.name}
                            </p>
                            {inq.company && (
                              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                {inq.company}
                              </p>
                            )}
                          </td>
                          <td className="px-2.5 py-3 break-all">
                            <a
                              href={`tel:${inq.phone}`}
                              className="font-semibold text-[#1D4ED8] hover:underline dark:text-[#F5E08E]"
                            >
                              {inq.phone}
                            </a>
                          </td>
                          <td className="px-2.5 py-3 break-all">
                            <a
                              href={`mailto:${inq.email}`}
                              className="text-slate-700 hover:underline dark:text-slate-200"
                            >
                              {inq.email}
                            </a>
                          </td>
                          <td className="px-2.5 py-3 break-words">
                            <p className="font-medium text-[#1D4ED8] dark:text-[#F5E08E]">
                              {inq.category || 'General'}
                            </p>
                            <p className="mt-0.5 text-[10.5px] font-semibold text-slate-500 uppercase">
                              {inq.intent === 'visit' ? 'Site Visit' : 'Quote'}
                            </p>
                          </td>
                          <td className="px-2.5 py-3 leading-snug break-words text-slate-700 dark:text-slate-300">
                            {inq.details}
                          </td>
                          <td className="px-2 py-3 text-center">
                            <span
                              className={cn(
                                'inline-block rounded-md px-2 py-1 text-[10px] leading-tight font-bold uppercase',
                                bucket === 'today'
                                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200'
                                  : bucket === 'yesterday'
                                    ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-[#232018] dark:text-[#F5E08E]'
                                    : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200',
                              )}
                            >
                              {bucket === 'today'
                                ? 'Today'
                                : bucket === 'yesterday'
                                  ? 'Yesterday Backup'
                                  : 'Backup'}
                            </span>
                          </td>
                          <td className="px-2 py-3">
                            <div className="flex items-center justify-center gap-1">
                              {waDigits.length >= 10 && (
                                <a
                                  href={waReplyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="WhatsApp"
                                  aria-label={`WhatsApp ${inq.name}`}
                                  className="inline-flex h-7 w-7 items-center justify-center rounded border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              )}
                              <a
                                href={`mailto:${inq.email}?subject=${encodeURIComponent(
                                  `Re: Eagle GFS Enquiry — ${inq.category || 'Support'}`,
                                )}`}
                                title="Reply Email"
                                aria-label={`Email ${inq.name}`}
                                className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:border-[#D4AF37]"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => void handleDeleteInquiry(inq)}
                                title="Delete enquiry"
                                aria-label={`Delete enquiry from ${inq.name}`}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-slate-200 bg-slate-50/90 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-[#111E33] dark:text-slate-200">
                      <td colSpan={2} className="px-3 py-2">
                        &Sigma; {filteredInquiries.length}
                      </td>
                      <td colSpan={7} className="px-3 py-2 text-right">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                          Record Count : <strong className="text-slate-900 dark:text-white">{filteredInquiries.length}</strong>
                        </span>
                        <span className="ml-2 rounded bg-blue-50 px-2 py-0.5 text-[10.5px] font-bold text-[#1D4ED8] dark:bg-[#182B49] dark:text-[#F5E08E]">
                          {leadExactDate
                            ? leadExactDate
                            : leadDateFilter === 'today'
                              ? 'Today'
                              : leadDateFilter === 'yesterday'
                                ? 'Yesterday Backup'
                                : leadDateFilter === 'older'
                                  ? 'Older'
                                  : 'All'}
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              )}
            </div>

            {/* Footer Email Subscribers Register */}
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-slate-200 bg-white shadow-xs dark:border-white/15 dark:bg-[#141A22]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5 dark:border-white/10 dark:bg-[#111E33]">
                <h2 className="text-sm font-extrabold text-[#182B49] dark:text-white">
                  Email Subscribers ({subscribers.length})
                </h2>
                {subscribers.length > 0 && (
                  <button
                    type="button"
                    onClick={() => void handleClearAllSubscribers()}
                    className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md border border-red-300 bg-red-50 px-2.5 text-[11px] font-bold text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete All</span>
                  </button>
                )}
              </div>

              {subscribers.length === 0 ? (
                <p className="px-4 py-5 text-xs text-[var(--text-muted)]">
                  No email subscribers found.
                </p>
              ) : (
                <table className="w-full table-fixed border-collapse text-left text-[12px]">
                  <colgroup>
                    <col className="w-[50px]" />
                    <col className="w-[22%]" />
                    <col className="w-[42%]" />
                    <col className="w-[18%]" />
                    <col className="w-[104px]" />
                  </colgroup>
                  <thead>
                    <tr className="divide-x divide-slate-200 border-b border-slate-200 bg-slate-50 text-[10.5px] font-bold tracking-wider text-slate-500 uppercase dark:divide-white/10 dark:border-white/10 dark:bg-[#111E33] dark:text-slate-300">
                      <th className="px-2 py-2.5 text-center">S NO</th>
                      <th className="px-3 py-2.5">DATE &amp; TIME</th>
                      <th className="px-3 py-2.5">EMAIL</th>
                      <th className="px-3 py-2.5 text-center">STATUS</th>
                      <th className="px-2 py-2.5 text-center">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-white/10 dark:bg-[#141A22]">
                    {subscribers.map((sub, idx) => {
                      const subBucket = getDateBucket(sub.createdAt);
                      return (
                        <tr
                          key={sub.id}
                          className="divide-x divide-slate-200 transition-colors hover:bg-slate-50/90 dark:divide-white/10 dark:hover:bg-[#1A2536]"
                        >
                          <td className="px-2 py-2.5 text-center font-semibold text-slate-600 dark:text-slate-300">
                            {idx + 1}
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                            {formatShortDate(sub.createdAt)} · {formatClockTime(sub.createdAt)}
                          </td>
                          <td className="px-3 py-2.5 break-all">
                            <a
                              href={`mailto:${sub.email}`}
                              className="font-semibold text-[#1D4ED8] hover:underline dark:text-[#F5E08E]"
                            >
                              {sub.email}
                            </a>
                          </td>
                          <td className="px-3 py-2.5 text-center">
                            <span
                              className={cn(
                                'inline-block rounded-md px-2 py-1 text-[10px] font-bold uppercase',
                                subBucket === 'today'
                                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200'
                                  : subBucket === 'yesterday'
                                    ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-[#232018] dark:text-[#F5E08E]'
                                    : 'bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200',
                              )}
                            >
                              {subBucket === 'today'
                                ? 'Today'
                                : subBucket === 'yesterday'
                                  ? 'Yesterday Backup'
                                  : 'Backup'}
                            </span>
                          </td>
                          <td className="px-2 py-2.5">
                            <div className="flex items-center justify-center gap-1">
                              <a
                                href={`mailto:${sub.email}`}
                                title="Email subscriber"
                                aria-label={`Email ${sub.email}`}
                                className="inline-flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:border-[#D4AF37]"
                              >
                                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => void handleDeleteSubscriber(sub)}
                                title="Delete subscriber"
                                aria-label={`Delete subscriber ${sub.email}`}
                                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-slate-200 bg-slate-50/90 text-xs font-bold text-slate-700 dark:border-white/10 dark:bg-[#111E33] dark:text-slate-200">
                      <td colSpan={2} className="px-3 py-2">
                        &Sigma; {subscribers.length}
                      </td>
                      <td colSpan={3} className="px-3 py-2 text-right">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-300">
                          Record Count : <strong className="text-slate-900 dark:text-white">{subscribers.length}</strong>
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              )}
            </div>
          </div>
        )}

        {/* TAB 0B: Customer Feedback & Admin Replies */}
        {activeTab === 'feedbacks' && (
          <AdminFeedbackTab
            feedbacks={feedbacks}
            editorActor={getActorName()}
            onFeedbacksChange={setFeedbacks}
            onNotify={flashBanner}
          />
        )}

        {/* TAB P: Numbered All Website Pages (01–10) */}
        {activeTab === 'pages' && (
          <AdminPagesEditor draft={draft} setDraft={setDraft} />
        )}

        {/* TAB 1: Brand, Hero & Contact Details */}
        {activeTab === 'general' && (
          <Card padding="lg" className="space-y-6">
            <div>
              <h2 className="text-h4 text-[var(--text-heading)]">
                Brand Name, Tagline &amp; Legal Identity
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Updates Header, Footer, Intro Splash, and page badges everywhere on the site.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Brand Short Name"
                  value={draft.brand.name}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, name: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Brand Tagline"
                  value={draft.brand.tagline}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, tagline: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4">
                <Input
                  label="Full Legal Company Name"
                  value={draft.brand.legalName}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, legalName: e.target.value },
                    }))
                  }
                />
                <Textarea
                  label="Footer Brand Summary"
                  rows={2}
                  value={draft.brand.footerDescription}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, footerDescription: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <div className="border-t border-[var(--border-default)] pt-6">
              <h2 className="text-h4 text-[var(--text-heading)]">Homepage Hero Text</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Updates the main animated headline and description immediately.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Hero Headline (Top Line)"
                  value={draft.heroTitleLine1}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, heroTitleLine1: e.target.value }))
                  }
                />
                <Input
                  label="Hero Headline (Gold Accent Line)"
                  value={draft.heroTitleLine2}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, heroTitleLine2: e.target.value }))
                  }
                />
              </div>
              <div className="mt-4">
                <Textarea
                  label="Hero Supporting Description"
                  rows={3}
                  value={draft.heroSubtitle}
                  onChange={(e) =>
                    setDraft((p) => ({ ...p, heroSubtitle: e.target.value }))
                  }
                />
              </div>
            </div>

            <div className="border-t border-[var(--border-default)] pt-6">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Company Contact &amp; Office Details
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Updates phone numbers, emails, hours, and office address across Header, Footer &amp; Contact pages.
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Phone Number"
                  value={draft.phone}
                  onChange={(e) => setDraft((p) => ({ ...p, phone: e.target.value }))}
                />
                <Input
                  label="Contact Email"
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))}
                />
                <Input
                  label="Working Hours"
                  value={draft.hours}
                  onChange={(e) => setDraft((p) => ({ ...p, hours: e.target.value }))}
                />
                <Input
                  label="Head Office Address"
                  value={draft.address}
                  onChange={(e) => setDraft((p) => ({ ...p, address: e.target.value }))}
                />
              </div>
            </div>
          </Card>
        )}

        {/* TAB 2: All Headings & Wording Across Website */}
        {activeTab === 'headings' && (
          <div className="space-y-6">
            <Card padding="lg" className="space-y-5">
              <div>
                <h2 className="text-h4 text-[var(--text-heading)]">
                  Homepage Sections Wording
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Edit every section eyebrow, heading, gold highlight, and subtitle on the Home page, then click Save All Changes at the top.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Input
                  label="Intro Eyebrow"
                  value={draft.homeCopy.introEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, introEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Intro Heading"
                  value={draft.homeCopy.introHeading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, introHeading: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Intro Gold Highlight"
                  value={draft.homeCopy.introHighlightedHeading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, introHighlightedHeading: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Intro Overview Paragraph"
                rows={2}
                value={draft.homeCopy.introParagraph}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    homeCopy: { ...p.homeCopy, introParagraph: e.target.value },
                  }))
                }
              />

              <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-default)] pt-4 sm:grid-cols-3">
                <Input
                  label="Services Section Eyebrow"
                  value={draft.homeCopy.servicesEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, servicesEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Services Section Title"
                  value={draft.homeCopy.servicesTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, servicesTitle: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Services Gold Highlight"
                  value={draft.homeCopy.servicesHighlightedTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, servicesHighlightedTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Services Section Subtitle"
                rows={2}
                value={draft.homeCopy.servicesSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    homeCopy: { ...p.homeCopy, servicesSubtitle: e.target.value },
                  }))
                }
              />

              <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-default)] pt-4 sm:grid-cols-2">
                <Input
                  label="Why Choose Us Eyebrow"
                  value={draft.homeCopy.whyEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, whyEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Why Choose Us Title"
                  value={draft.homeCopy.whyTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, whyTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Why Choose Us Subtitle"
                rows={2}
                value={draft.homeCopy.whySubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    homeCopy: { ...p.homeCopy, whySubtitle: e.target.value },
                  }))
                }
              />

              <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-default)] pt-4 sm:grid-cols-2">
                <Input
                  label="Bottom CTA Eyebrow"
                  value={draft.homeCopy.ctaEyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, ctaEyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Bottom CTA Heading"
                  value={draft.homeCopy.ctaTitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      homeCopy: { ...p.homeCopy, ctaTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Bottom CTA Description"
                rows={2}
                value={draft.homeCopy.ctaSubtitle}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    homeCopy: { ...p.homeCopy, ctaSubtitle: e.target.value },
                  }))
                }
              />
            </Card>

            <Card padding="lg" className="space-y-4">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Managing Director Message (About Page)
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Managing Director Name"
                  value={draft.mdSection.name}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      mdSection: { ...p.mdSection, name: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Title / Designation"
                  value={draft.mdSection.role}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      mdSection: { ...p.mdSection, role: e.target.value },
                    }))
                  }
                />
              </div>
              <Textarea
                label="Leadership Quote Paragraphs (One paragraph per line)"
                rows={5}
                value={draft.mdSection.quoteParagraphs.join('\n')}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    mdSection: {
                      ...p.mdSection,
                      quoteParagraphs: e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean),
                    },
                  }))
                }
              />
            </Card>

            <Card padding="lg" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-h4 text-[var(--text-heading)]">
                    Dedicated Team Members (About Page)
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Edit member names, designations, and circular portrait photos displayed below the Managing Director section.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<Plus className="h-4 w-4" />}
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        teamSection: {
                          ...p.teamSection,
                          members: [
                            ...p.teamSection.members,
                            {
                              id: `member-${Date.now()}`,
                              name: `Team Member ${p.teamSection.members.length + 1}`,
                              role: 'FACILITY OPERATIONS',
                              photo: '',
                            },
                          ],
                        },
                      }))
                    }
                  >
                    Add Member
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label="Section Eyebrow"
                  value={draft.teamSection.eyebrow}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      teamSection: { ...p.teamSection, eyebrow: e.target.value },
                    }))
                  }
                />
                <Input
                  label="Section Heading"
                  value={draft.teamSection.heading}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      teamSection: { ...p.teamSection, heading: e.target.value },
                    }))
                  }
                />
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {draft.teamSection.members.map((member, idx) =>
                  renderTeamMemberCard(member, idx),
                )}
              </div>
            </Card>

            <Card padding="lg" className="space-y-5">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Subpage Hero Headings &amp; Wording
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Customize the top banner titles and descriptions across About, Services, Materials, AMC Services, and Contact pages.
              </p>

              {/* About */}
              <div className="space-y-3 border-t border-[var(--border-default)] pt-4">
                <span className="text-xs font-bold text-[#B8860B] uppercase">About Page Hero</span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    label="Title Prefix"
                    value={draft.pagesCopy.aboutTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, aboutTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Gold Highlighted Words"
                    value={draft.pagesCopy.aboutHighlightedTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, aboutHighlightedTitle: e.target.value },
                      }))
                    }
                  />
                </div>
                <Textarea
                  label="About Hero Description"
                  rows={2}
                  value={draft.pagesCopy.aboutSubtitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, aboutSubtitle: e.target.value },
                    }))
                  }
                />
              </div>

              {/* Services */}
              <div className="space-y-3 border-t border-[var(--border-default)] pt-4">
                <span className="text-xs font-bold text-[#B8860B] uppercase">Services Page Hero</span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Input
                    label="Title Prefix"
                    value={draft.pagesCopy.servicesTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, servicesTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Gold Highlighted Words"
                    value={draft.pagesCopy.servicesHighlightedTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, servicesHighlightedTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Title Suffix"
                    value={draft.pagesCopy.servicesTitleSuffix}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, servicesTitleSuffix: e.target.value },
                      }))
                    }
                  />
                </div>
                <Textarea
                  label="Services Hero Description"
                  rows={2}
                  value={draft.pagesCopy.servicesSubtitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, servicesSubtitle: e.target.value },
                    }))
                  }
                />
              </div>

              {/* Products / Materials */}
              <div className="space-y-3 border-t border-[var(--border-default)] pt-4">
                <span className="text-xs font-bold text-[#B8860B] uppercase">Materials Supply Page Hero</span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Input
                    label="Title Prefix"
                    value={draft.pagesCopy.productsTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, productsTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Gold Highlighted Words"
                    value={draft.pagesCopy.productsHighlightedTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, productsHighlightedTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Title Suffix"
                    value={draft.pagesCopy.productsTitleSuffix}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, productsTitleSuffix: e.target.value },
                      }))
                    }
                  />
                </div>
                <Textarea
                  label="Materials Hero Description"
                  rows={2}
                  value={draft.pagesCopy.productsSubtitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, productsSubtitle: e.target.value },
                    }))
                  }
                />
              </div>

              {/* AMC Services */}
              <div className="space-y-3 border-t border-[var(--border-default)] pt-4">
                <span className="text-xs font-bold text-[#B8860B] uppercase">AMC Services Page Hero</span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    label="Title Prefix"
                    value={draft.pagesCopy.coverageTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, coverageTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Gold Highlighted Words"
                    value={draft.pagesCopy.coverageHighlightedTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, coverageHighlightedTitle: e.target.value },
                      }))
                    }
                  />
                </div>
                <Textarea
                  label="AMC Services Hero Description (Optional)"
                  rows={2}
                  value={draft.pagesCopy.coverageSubtitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, coverageSubtitle: e.target.value },
                    }))
                  }
                />
              </div>

              {/* Contact */}
              <div className="space-y-3 border-t border-[var(--border-default)] pt-4">
                <span className="text-xs font-bold text-[#B8860B] uppercase">Contact Page Hero</span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Input
                    label="Title Prefix"
                    value={draft.pagesCopy.contactTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, contactTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Gold Highlighted Words"
                    value={draft.pagesCopy.contactHighlightedTitle}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, contactHighlightedTitle: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Title Suffix"
                    value={draft.pagesCopy.contactTitleSuffix}
                    onChange={(e) =>
                      setDraft((p) => ({
                        ...p,
                        pagesCopy: { ...p.pagesCopy, contactTitleSuffix: e.target.value },
                      }))
                    }
                  />
                </div>
                <Textarea
                  label="Contact Hero Description"
                  rows={2}
                  value={draft.pagesCopy.contactSubtitle}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      pagesCopy: { ...p.pagesCopy, contactSubtitle: e.target.value },
                    }))
                  }
                />
              </div>
            </Card>
          </div>
        )}

        {/* TAB 3: Website Photos & Media Editor */}
        {activeTab === 'photos' && (
          <div className="space-y-6">
            <Card padding="lg" className="space-y-4">
              <div>
                <h2 className="text-h4 text-[var(--text-heading)]">
                  Core Brand, Leadership &amp; Page Showcase Photos
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Upload a new photo, paste any image URL, or pick a built-in photo, then click Save All Changes at the top.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <PhotoField
                  label="Brand Logo Emblem"
                  hint="Navbar, Footer, Splash Intro & 3D Hero Emblem"
                  value={draft.photos.brandLogo}
                  defaultValue={DEFAULT_SITE_PHOTOS.brandLogo}
                  onChange={(url) =>
                    setDraft((p) => ({ ...p, photos: { ...p.photos, brandLogo: url } }))
                  }
                />
                <PhotoField
                  label="Managing Director Portrait"
                  hint="Displayed in the Leadership Note on About Us"
                  value={draft.photos.mdPortrait}
                  defaultValue={DEFAULT_SITE_PHOTOS.mdPortrait}
                  onChange={(url) =>
                    setDraft((p) => ({ ...p, photos: { ...p.photos, mdPortrait: url } }))
                  }
                />
                <PhotoField
                  label="About Us Corporate Boardroom Banner"
                  hint="Wide team banner on the About page"
                  value={draft.photos.aboutBoardroom}
                  defaultValue={DEFAULT_SITE_PHOTOS.aboutBoardroom}
                  onChange={(url) =>
                    setDraft((p) => ({ ...p, photos: { ...p.photos, aboutBoardroom: url } }))
                  }
                />
                <PhotoField
                  label="AMC Services Page 3D Campus Photo"
                  hint="Featured 3D card on the AMC Services page"
                  value={draft.photos.coverageCampus}
                  defaultValue={DEFAULT_SITE_PHOTOS.coverageCampus}
                  onChange={(url) =>
                    setDraft((p) => ({ ...p, photos: { ...p.photos, coverageCampus: url } }))
                  }
                />
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Homepage Hero Carousel Photos ({draft.photos.heroSlides.length} Slides)
              </h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {draft.photos.heroSlides.map((slideSrc, idx) => (
                  <PhotoField
                    key={`hero-slide-${idx}`}
                    label={`Homepage Hero Slide #${idx + 1}`}
                    value={slideSrc}
                    defaultValue={DEFAULT_SITE_PHOTOS.heroSlides[idx]}
                    onChange={(url) =>
                      setDraft((p) => {
                        const nextSlides = [...p.photos.heroSlides];
                        nextSlides[idx] = url;
                        return { ...p, photos: { ...p.photos, heroSlides: nextSlides } };
                      })
                    }
                  />
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Subpage 3D Hero Panel Photos (About, Services, Materials &amp; Contact)
              </h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {(['about', 'services', 'products', 'contact'] as const).map((variant) =>
                  draft.photos.heroPanelPhotos[variant].map((src, idx) => (
                    <PhotoField
                      key={`${variant}-panel-${idx}`}
                      label={`${variant.charAt(0).toUpperCase() + variant.slice(1)} Hero 3D Panel — Photo #${idx + 1}`}
                      value={src}
                      defaultValue={DEFAULT_SITE_PHOTOS.heroPanelPhotos[variant][idx]}
                      onChange={(url) =>
                        setDraft((p) => {
                          const nextArr = [...p.photos.heroPanelPhotos[variant]];
                          nextArr[idx] = url;
                          return {
                            ...p,
                            photos: {
                              ...p.photos,
                              heroPanelPhotos: {
                                ...p.photos.heroPanelPhotos,
                                [variant]: nextArr,
                              },
                            },
                          };
                        })
                      }
                    />
                  )),
                )}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <h2 className="text-h4 text-[var(--text-heading)]">
                Featured Electrical Appliances Gallery ({draft.photos.electricalGallery.length} Photos)
              </h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {draft.photos.electricalGallery.map((src, idx) => (
                  <PhotoField
                    key={`electrical-gallery-${idx}`}
                    label={`Electrical Featured Frame #${idx + 1}`}
                    value={src}
                    defaultValue={DEFAULT_SITE_PHOTOS.electricalGallery[idx]}
                    onChange={(url) =>
                      setDraft((p) => {
                        const nextGallery = [...p.photos.electricalGallery];
                        nextGallery[idx] = url;
                        return {
                          ...p,
                          photos: { ...p.photos, electricalGallery: nextGallery },
                        };
                      })
                    }
                  />
                ))}
              </div>
            </Card>

            <Card padding="lg" className="space-y-4">
              <div>
                <h2 className="text-h4 text-[var(--text-heading)]">
                  Dedicated Team Portraits ({draft.teamSection.members.length} Members)
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Quickly update portrait photos shown in Our Dedicated Team For Your Service on the About page.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {draft.teamSection.members.map((member, idx) =>
                  renderTeamMemberCard(member, idx),
                )}
              </div>
            </Card>
          </div>
        )}

        {/* TAB 4: Facility Services Editor */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-[var(--text-muted)]">
                Edit service titles, category labels, descriptions, deliverables, or photos below, then click Save.
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Plus className="h-4 w-4" />}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      services: [
                        ...p.services,
                        {
                          id: `custom-service-${Date.now()}`,
                          title: 'New Facility Service',
                          category: 'mep' as Exclude<ServiceCategory, 'all'>,
                          categoryLabel: 'Electrical & Plumbing',
                          shortDesc: 'Describe the work provided by our technical team.',
                          deliverables: ['Inspection & scope confirmation', 'Scheduled site execution'],
                          sla: 'Scheduled Visit',
                        },
                      ],
                    }))
                  }
                >
                  Add New Service
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {draft.services.map((svc, idx) => (
                <Card key={svc.id} padding="md" className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#B8860B] uppercase">
                      Service #{idx + 1}
                    </span>
                    {draft.services.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove ${svc.title}`}
                        onClick={() =>
                          setDraft((p) => ({
                            ...p,
                            services: p.services.filter((_, i) => i !== idx),
                          }))
                        }
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <Input
                      label="Service Title"
                      value={svc.title}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.services];
                          next[idx] = { ...svc, title: e.target.value };
                          return { ...p, services: next };
                        })
                      }
                    />
                    <Input
                      label="Category Label"
                      value={svc.categoryLabel}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.services];
                          next[idx] = { ...svc, categoryLabel: e.target.value };
                          return { ...p, services: next };
                        })
                      }
                    />
                    <Input
                      label="Badge / Turnaround"
                      value={svc.sla}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.services];
                          next[idx] = { ...svc, sla: e.target.value };
                          return { ...p, services: next };
                        })
                      }
                    />
                  </div>
                  <Textarea
                    label="Short Description"
                    rows={2}
                    value={svc.shortDesc}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.services];
                        next[idx] = { ...svc, shortDesc: e.target.value };
                        return { ...p, services: next };
                      })
                    }
                  />
                  <Textarea
                    label="Deliverables (One per line)"
                    rows={3}
                    value={svc.deliverables.join('\n')}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.services];
                        next[idx] = {
                          ...svc,
                          deliverables: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        };
                        return { ...p, services: next };
                      })
                    }
                  />
                  <PhotoField
                    label={`${svc.title} Photo`}
                    value={
                      draft.photos.services[svc.id] ??
                      SERVICE_PHOTO_MAP[svc.id] ??
                      DEFAULT_SITE_PHOTOS.heroSlides[0]
                    }
                    defaultValue={SERVICE_PHOTO_MAP[svc.id]}
                    onChange={(url) =>
                      setDraft((p) => ({
                        ...p,
                        photos: {
                          ...p.photos,
                          services: { ...p.photos.services, [svc.id]: url },
                        },
                      }))
                    }
                  />
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Materials Supply Editor */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-[var(--text-muted)]">
                Update material categories, taglines, product lines, or photos cleanly.
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Plus className="h-4 w-4" />}
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      products: [
                        ...p.products,
                        {
                          id: `custom-material-${Date.now()}`,
                          title: 'New Supply Category',
                          tagline: 'Genuine commercial supplies delivered across scheduled orders.',
                          items: ['Commercial grade materials', 'Bulk & recurring supply'],
                        },
                      ],
                    }))
                  }
                >
                  Add Material Category
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {draft.products.map((cat, idx) => (
                <Card key={cat.id} padding="md" className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#B8860B] uppercase">
                      Category #{idx + 1}
                    </span>
                    {draft.products.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((p) => ({
                            ...p,
                            products: p.products.filter((_, i) => i !== idx),
                          }))
                        }
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                  <Input
                    label="Category Title"
                    value={cat.title}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.products];
                        next[idx] = { ...cat, title: e.target.value };
                        return { ...p, products: next };
                      })
                    }
                  />
                  <Textarea
                    label="Tagline"
                    rows={2}
                    value={cat.tagline}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.products];
                        next[idx] = { ...cat, tagline: e.target.value };
                        return { ...p, products: next };
                      })
                    }
                  />
                  <Textarea
                    label="Supplied Items (One per line)"
                    rows={3}
                    value={cat.items.join('\n')}
                    onChange={(e) =>
                      setDraft((p) => {
                        const next = [...p.products];
                        next[idx] = {
                          ...cat,
                          items: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        };
                        return { ...p, products: next };
                      })
                    }
                  />
                  <PhotoField
                    label={`${cat.title} Photo`}
                    value={
                      draft.photos.products[cat.id] ??
                      PRODUCT_PHOTO_MAP[cat.id] ??
                      DEFAULT_SITE_PHOTOS.electricalGallery[0]
                    }
                    defaultValue={PRODUCT_PHOTO_MAP[cat.id]}
                    onChange={(url) =>
                      setDraft((p) => ({
                        ...p,
                        photos: {
                          ...p.photos,
                          products: { ...p.photos.products, [cat.id]: url },
                        },
                      }))
                    }
                  />
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Company Stats, Backup & Admin Security */}
        {activeTab === 'stats-security' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Company Stats Editor */}
            <Card padding="lg" className="space-y-4">
              <h2 className="text-h4 text-[var(--text-heading)]">Company KPI Stats</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {draft.stats.map((st, idx) => (
                  <div
                    key={st.id}
                    className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border-default)] p-3"
                  >
                    <Input
                      label={`Label #${idx + 1}`}
                      value={st.label}
                      onChange={(e) =>
                        setDraft((p) => {
                          const next = [...p.stats];
                          next[idx] = { ...st, label: e.target.value };
                          return { ...p, stats: next };
                        })
                      }
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        label="Number"
                        type="number"
                        value={String(st.target)}
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...st, target: Number(e.target.value) || 0 };
                            return { ...p, stats: next };
                          })
                        }
                      />
                      <Input
                        label="Suffix"
                        value={st.suffix}
                        placeholder="+"
                        onChange={(e) =>
                          setDraft((p) => {
                            const next = [...p.stats];
                            next[idx] = { ...st, suffix: e.target.value };
                            return { ...p, stats: next };
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Backup & Security Credentials */}
            <div className="space-y-6">
              <Card padding="lg" className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-h4 text-[var(--text-heading)]">
                      Customer Enquiries ({inquiries.length}) &amp; Email Subscribers ({subscribers.length})
                    </h2>
                    <p className="text-xs text-[var(--text-muted)]">
                      {backendEnabled
                        ? 'Stored in server database (server/data/db.json) with browser localStorage backup.'
                        : 'Stored in browser localStorage (run `npm run server` to persist in server/data/db.json).'}
                    </p>
                  </div>
                </div>

                {inquiries.length === 0 ? (
                  <p className="rounded-[var(--radius-sm)] border border-[var(--border-default)] p-3 text-xs text-[var(--text-muted)]">
                    No customer enquiry messages recorded yet.
                  </p>
                ) : (
                  <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-[var(--radius-sm)] border border-[var(--border-default)] p-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[var(--text-heading)]">
                            {inq.name} · {inq.phone}
                          </span>
                          <span className="rounded-full bg-[#FFF8E7] px-2 py-0.5 text-[10px] font-bold text-[#8A6811] uppercase">
                            {inq.source} ({inq.intent}) · {inq.remoteDelivered ? 'Server DB' : 'Browser'}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                          {inq.email}
                          {inq.company ? ` · ${inq.company}` : ''}
                          {inq.category ? ` · ${inq.category}` : ''}
                        </p>
                        <p className="mt-1 text-[11.5px] text-[var(--text-body)]">
                          {inq.details}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {subscribers.length > 0 && (
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Subscribers: {subscribers.map((s) => s.email).join(', ')}
                  </p>
                )}
              </Card>

              <Card padding="lg" className="space-y-4">
                <h2 className="text-h4 text-[var(--text-heading)]">
                  Backup &amp; Restore Website Data
                </h2>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  Export your updated text/services to a `.json` file to share with other
                  staff browsers or restore anytime.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExportJson}
                    leftIcon={<Download className="h-4 w-4" />}
                  >
                    Export JSON Backup
                  </Button>
                  <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-white px-3.5 text-xs font-semibold text-[#182B49] hover:border-[#D4AF37] dark:bg-[#182B49] dark:text-white">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Import JSON</span>
                    <input
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={handleImportJson}
                    />
                  </label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleResetAll}
                    leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  >
                    Reset Defaults
                  </Button>
                </div>
              </Card>

              <Card padding="lg">
                <h2 className="text-h4 text-[var(--text-heading)]">
                  Change Admin Username / Passcode
                </h2>
                <form onSubmit={handleUpdatePasscode} className="mt-4 space-y-3">
                  <Input
                    label="New Admin Username"
                    value={newAdminUser}
                    onChange={(e) => setNewAdminUser(e.target.value)}
                    required
                  />
                  <Input
                    label={`New Passcode (min ${backendEnabled ? 8 : 6} characters)`}
                    type="password"
                    value={newAdminPass}
                    onChange={(e) => setNewAdminPass(e.target.value)}
                    required
                  />
                  <Input
                    label="Confirm New Passcode"
                    type="password"
                    value={confirmAdminPass}
                    onChange={(e) => setConfirmAdminPass(e.target.value)}
                    required
                  />
                  {securityMsg && (
                    <p className="text-xs font-semibold text-[#8A6811] dark:text-[#F5E08E]">
                      {securityMsg}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Button
                      type="submit"
                      size="sm"
                      leftIcon={<KeyRound className="h-3.5 w-3.5" />}
                    >
                      Update Credentials
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        resetAdminCredentialsToDefault();
                        setSecurityMsg('Reset admin credentials back to default.');
                      }}
                      className="cursor-pointer text-xs font-medium text-[var(--text-muted)] underline"
                    >
                      Reset Default Passcode
                    </button>
                  </div>
                </form>
              </Card>

              {/* Google Authenticator (2-Step Phone OTP) Setup Card */}
              <Card padding="lg" className="space-y-4 border-[#D4AF37]/45">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#182B49] text-[#F5E08E]">
                      <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-h4 text-[var(--text-heading)]">
                        Google Authenticator Password Reset
                      </h2>
                      <p className="text-xs text-[var(--text-muted)]">
                        Scan once on your phone to reset forgotten passwords anytime using a live 6-digit code.
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 text-[11px] font-bold uppercase',
                      recoveryOptions.totpConfigured
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200',
                    )}
                  >
                    {recoveryOptions.totpConfigured ? 'Linked & Active' : 'Not Linked Yet'}
                  </span>
                </div>

                {!totpSetupData ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <Button
                      size="sm"
                      disabled={totpBusy}
                      onClick={() => void handleGenerateTotpQr()}
                      leftIcon={<QrCode className="h-4 w-4" />}
                    >
                      {recoveryOptions.totpConfigured
                        ? 'Replace Authenticator QR Code'
                        : 'Setup Google Authenticator QR'}
                    </Button>
                    {recoveryOptions.totpConfigured && (
                      <button
                        type="button"
                        disabled={totpBusy}
                        onClick={() => void handleDisableTotp()}
                        className="cursor-pointer rounded-[var(--radius-sm)] border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                      >
                        Unlink Authenticator
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 items-center gap-5 rounded-[var(--radius-lg)] border border-[#D4AF37]/40 bg-[#FFFDF7] p-4 sm:grid-cols-12 dark:bg-[#141A22]">
                    <div className="flex flex-col items-center sm:col-span-4">
                      <img
                        src={totpSetupData.qrDataUrl}
                        alt="Google Authenticator Setup QR Code"
                        width={176}
                        height={176}
                        decoding="async"
                        className="h-44 w-44 rounded-lg border-2 border-[#D4AF37] bg-white p-1.5 shadow-sm"
                      />
                      <span className="mt-2 text-[11px] font-semibold text-[var(--text-muted)]">
                        Scan with Google Authenticator app
                      </span>
                    </div>

                    <form onSubmit={handleActivateTotp} className="space-y-3 sm:col-span-8">
                      <div className="rounded-[var(--radius-sm)] border border-slate-200 bg-white p-2.5 text-xs dark:border-white/10 dark:bg-[#182B49]">
                        <p className="text-[10.5px] font-bold text-[var(--text-muted)] uppercase">
                          Manual Setup Key (if camera unavailable)
                        </p>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <code className="font-mono text-xs font-bold tracking-wider text-[#182B49] dark:text-[#F5E08E]">
                            {totpSetupData.secret}
                          </code>
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard?.writeText(totpSetupData.secret);
                              setTotpMsg('Copied setup key to clipboard.');
                            }}
                            className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-200 px-2 py-1 text-[11px] font-semibold text-[#182B49] hover:border-[#D4AF37] dark:border-white/15 dark:text-white"
                          >
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy</span>
                          </button>
                        </div>
                      </div>

                      <Input
                        label="Enter 6-Digit Code Shown in App"
                        inputMode="numeric"
                        maxLength={6}
                        value={totpConfirmCode}
                        onChange={(e) =>
                          setTotpConfirmCode(e.target.value.replace(/\D/g, '').slice(0, 6))
                        }
                        placeholder="e.g. 123456"
                        required
                      />

                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={totpBusy || totpConfirmCode.length !== 6}
                          leftIcon={<ShieldCheck className="h-3.5 w-3.5" />}
                        >
                          {totpBusy ? 'Verifying...' : 'Activate Authenticator'}
                        </Button>
                        <button
                          type="button"
                          onClick={() => setTotpSetupData(null)}
                          className="cursor-pointer px-2 text-xs font-medium text-[var(--text-muted)] underline"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {totpMsg && (
                  <p className="text-xs font-semibold text-[#8A6811] dark:text-[#F5E08E]">
                    {totpMsg}
                  </p>
                )}
              </Card>
            </div>
          </div>
        )}

        {/* TAB 7: Change History (Click Any Entry to See What Changed) */}
        {activeTab === 'history' && (
          <Card padding="lg" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-default)] pb-4">
              <div>
                <h2 className="text-h4 text-[var(--text-heading)]">
                  Admin Change History ({history.length})
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Shows what kind of changes were made and who updated them. Click any entry below to inspect what was updated.
                </p>
              </div>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearHistory();
                    setExpandedHistoryId(null);
                    flashBanner('Cleared admin change history.');
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-red-300 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear History</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] p-8 text-center">
                <History className="mx-auto h-8 w-8 text-[#B8860B] opacity-75" aria-hidden="true" />
                <p className="mt-2.5 text-sm font-semibold text-[var(--text-heading)]">
                  No updates recorded yet
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  When anyone edits headings, wording, contact details, services, materials, or photos and saves, the change details and editor name will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((entry, idx) => {
                  const isExpanded = expandedHistoryId === entry.id;
                  const entryDiffs =
                    entry.diffs && entry.diffs.length > 0
                      ? entry.diffs
                      : diffSiteContent(
                        entry.previousSnapshot ??
                        history[idx + 1]?.snapshot ??
                        DEFAULT_SITE_CONTENT,
                        entry.snapshot,
                      );

                  return (
                    <div
                      key={entry.id}
                      className={cn(
                        'overflow-hidden rounded-[var(--radius-lg)] border transition-colors',
                        isExpanded
                          ? 'border-[#D4AF37] bg-[var(--bg-surface)] shadow-sm'
                          : 'border-[var(--border-default)] bg-[var(--bg-surface-muted)] hover:border-[#D4AF37]/60',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedHistoryId((cur) => (cur === entry.id ? null : entry.id))
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full cursor-pointer flex-col justify-between gap-3 p-4 text-left sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {idx === 0 && (
                              <span className="rounded-full border border-[#D4AF37]/60 bg-[#FFF8E7] px-2.5 py-0.5 text-[10px] font-bold text-[#8A6811] uppercase dark:bg-[#182B49] dark:text-[#F5E08E]">
                                Latest
                              </span>
                            )}
                            {entry.action === 'import' && (
                              <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[10px] font-bold text-sky-700 uppercase dark:text-sky-300">
                                Backup Import
                              </span>
                            )}
                            {entry.action === 'reset' && (
                              <span className="rounded-full bg-red-500/15 px-2.5 py-0.5 text-[10px] font-bold text-red-700 uppercase dark:text-red-300">
                                Default Reset
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#182B49] ring-1 ring-slate-200 dark:bg-[#172742] dark:text-[#F5E08E] dark:ring-white/10">
                              <User className="h-3 w-3 text-[#B8860B]" aria-hidden="true" />
                              <span>Updated by {entry.actor}</span>
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              <span>{new Date(entry.timestamp).toLocaleString()}</span>
                            </span>
                          </div>

                          <p className="text-sm font-bold text-[var(--text-heading)]">
                            {entry.summary}
                          </p>

                          {entry.changedFields.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                                Change Type:
                              </span>
                              {entry.changedFields.map((field) => (
                                <span
                                  key={`${entry.id}-${field}`}
                                  className="rounded-full bg-[#FFF8E7] px-2.5 py-0.5 text-[11px] font-bold text-[#8A6811] ring-1 ring-[#D4AF37]/35 dark:bg-[#182B49] dark:text-[#F5E08E]"
                                >
                                  {field}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#8A6811] dark:text-[#F5E08E]">
                          <span>
                            {isExpanded
                              ? 'Hide updates'
                              : `View ${entryDiffs.length || ''} ${entryDiffs.length === 1 ? 'update' : 'updates'}`}
                          </span>
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-200',
                              isExpanded && 'rotate-180',
                            )}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="border-t border-[var(--border-default)] bg-[var(--bg-surface)] p-4">
                          {entryDiffs.length > 0 ? (
                            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                              {entryDiffs.map((diff) => (
                                <div
                                  key={`${entry.id}-${diff.label}`}
                                  className="rounded-[var(--radius-md)] border border-[#D4AF37]/30 bg-[var(--bg-surface-muted)] p-3 text-xs"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-bold text-[var(--text-heading)]">
                                      {diff.label}
                                    </span>
                                    <span className="rounded bg-[#FFF8E7] px-2 py-0.5 text-[10px] font-bold text-[#8A6811] dark:bg-[#182B49] dark:text-[#F5E08E]">
                                      {diff.category}
                                    </span>
                                  </div>

                                  {diff.isPhoto ? (
                                    <div className="mt-2.5 flex items-center gap-3">
                                      {diff.beforePhoto && (
                                        <div className="text-center">
                                          <img
                                            src={diff.beforePhoto}
                                            alt={`${diff.label} previous`}
                                            width={80}
                                            height={56}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-14 w-20 rounded border border-slate-300 object-cover opacity-75"
                                          />
                                          <span className="mt-1 block text-[10px] text-[var(--text-muted)]">
                                            Before
                                          </span>
                                        </div>
                                      )}
                                      <span className="font-bold text-[#B8860B]">&rarr;</span>
                                      {diff.afterPhoto && (
                                        <div className="text-center">
                                          <img
                                            src={diff.afterPhoto}
                                            alt={`${diff.label} updated`}
                                            width={80}
                                            height={56}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-14 w-20 rounded border-2 border-[#D4AF37] object-cover"
                                          />
                                          <span className="mt-1 block text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                            Updated
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  ) : (
                                    <div className="mt-2 space-y-1.5">
                                      <p className="rounded bg-white/80 px-2.5 py-1.5 text-[11px] text-[var(--text-muted)] dark:bg-black/20">
                                        <strong className="text-red-700 dark:text-red-300">
                                          Before:
                                        </strong>{' '}
                                        {diff.before}
                                      </p>
                                      <p className="rounded bg-emerald-50/70 px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--text-heading)] dark:bg-emerald-950/30">
                                        <strong className="text-emerald-700 dark:text-emerald-300">
                                          Updated:
                                        </strong>{' '}
                                        {diff.after}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-xs text-[var(--text-muted)]">
                              Updated fields: {entry.changedFields.join(', ') || entry.summary}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        )}
      </Container>
    </div>
  );
}
