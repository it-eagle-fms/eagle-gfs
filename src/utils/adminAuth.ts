import { ApiError, apiRequest, isBackendConfigured } from '@/services/apiClient';
import {
  buildOtpAuthUri,
  generateQrDataUrl,
  generateTotpSecret,
  verifyTotpCode,
} from '@/utils/totp';

const ADMIN_SALT = 'egfs_v1_';
const DEFAULT_DIGEST =
  'bd9263fe2b08ac550b08da9d79e0bf580d750cd3517af34f173d209f482734d7';

const HASH_STORAGE_KEY = 'egfs_admin_cred_hash_v1';
const SESSION_STORAGE_KEY = 'egfs_admin_session_v1';
const LOCKOUT_STORAGE_KEY = 'egfs_admin_lockout_v1';
const TOTP_STORAGE_KEY = 'egfs_admin_totp_v1';

interface LocalTotpState {
  enabled: boolean;
  secret: string;
  pendingSecret?: string;
  enrolledAt?: string;
  lastUsedStep?: number;
}

const SESSION_DURATION_MS = 2 * 60 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 60 * 1000;

export interface AdminSessionInfo {
  user: string;
  role: 'owner' | 'editor';
  mode: 'server' | 'local-preview';
  expiresAt: number;
}

export interface LockoutState {
  attempts: number;
  lockedUntil: number;
}

// Pure-JS SHA-256 fallback so local preview auth works on non-HTTPS LAN origins
// (where window.crypto.subtle is unavailable).
function sha256FallbackHex(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const k = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const h = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c,
    0x1f83d9ab, 0x5be0cd19,
  ];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);

  const rotr = (n: number, bits: number) => (n >>> bits) | (n << (32 - bits));
  const w = new Uint32Array(64);

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (hh + S1 + ch + k[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      hh = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  return h.map((val) => val.toString(16).padStart(8, '0')).join('');
}

export async function sha256Hex(value: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle?.digest) {
    try {
      const bytes = new TextEncoder().encode(value);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // Fall through to pure-JS implementation when Web Crypto rejects
    }
  }
  return sha256FallbackHex(value);
}

export function hasCustomLocalCredentials(): boolean {
  try {
    return Boolean(window.localStorage.getItem(HASH_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function getActiveCredentialHash(): string {
  try {
    return (
      window.localStorage.getItem(HASH_STORAGE_KEY) ||
      import.meta.env.VITE_ADMIN_HASH ||
      DEFAULT_DIGEST
    );
  } catch {
    return DEFAULT_DIGEST;
  }
}

async function saveLocalCredHash(username: string, passcode: string): Promise<void> {
  const normalizedUser = username.trim().toLowerCase();
  const digest = await sha256Hex(`${ADMIN_SALT}${normalizedUser}:${passcode}`);
  try {
    window.localStorage.setItem(HASH_STORAGE_KEY, digest);
  } catch {
    // Ignore storage quota errors
  }
}

function readLocalSession(): AdminSessionInfo | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSessionInfo;
    if (!parsed.expiresAt || parsed.expiresAt < Date.now()) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function verifyLocalLogin(
  normalizedUser: string,
  passcode: string,
): Promise<{ ok: boolean; session?: AdminSessionInfo; error?: string }> {
  const candidate = await sha256Hex(`${ADMIN_SALT}${normalizedUser}:${passcode}`);
  if (candidate !== getActiveCredentialHash()) {
    return { ok: false, error: 'Invalid username or passcode.' };
  }

  const session: AdminSessionInfo = {
    user: normalizedUser,
    role: 'owner',
    mode: 'local-preview',
    expiresAt: Date.now() + SESSION_DURATION_MS,
  };
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage error
  }
  return { ok: true, session };
}

export async function loginAdmin(
  username: string,
  passcode: string,
): Promise<{ ok: boolean; session?: AdminSessionInfo; error?: string }> {
  const normalizedUser = username.trim().toLowerCase();

  if (isBackendConfigured()) {
    try {
      const res = await apiRequest<{
        ok: boolean;
        user: string;
        role: 'owner' | 'editor';
        expiresAt: number;
      }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username: normalizedUser, passcode }),
      });
      await saveLocalCredHash(normalizedUser, passcode);
      try {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      } catch {
        // Ignore storage error
      }
      return {
        ok: true,
        session: {
          user: res.user,
          role: res.role,
          mode: 'server',
          expiresAt: res.expiresAt,
        },
      };
    } catch (err) {
      if (err instanceof ApiError) {
        return {
          ok: false,
          error: err.message,
        };
      }
      // Server offline / unreachable: gracefully authenticate using local hash fallback
      return verifyLocalLogin(normalizedUser, passcode);
    }
  }

  return verifyLocalLogin(normalizedUser, passcode);
}

export async function fetchActiveSession(): Promise<AdminSessionInfo | null> {
  if (isBackendConfigured()) {
    try {
      const res = await apiRequest<{
        authenticated: boolean;
        user: string;
        role: 'owner' | 'editor';
        expiresAt: number;
      }>('/api/auth/session');
      if (!res.authenticated) return null;
      return {
        user: res.user,
        role: res.role,
        mode: 'server',
        expiresAt: res.expiresAt,
      };
    } catch {
      return readLocalSession();
    }
  }

  return readLocalSession();
}

export async function logoutAdmin(): Promise<void> {
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore
  }
  if (isBackendConfigured()) {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network error on logout
    }
  }
}

export async function updateAdminCredentials(
  username: string,
  newPasscode: string,
): Promise<void> {
  const normalizedUser = username.trim().toLowerCase();
  if (isBackendConfigured()) {
    try {
      await apiRequest('/api/admin/credentials', {
        method: 'POST',
        body: JSON.stringify({ username: normalizedUser, passcode: newPasscode }),
      });
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }
  }
  await saveLocalCredHash(normalizedUser, newPasscode);
}

export function resetAdminCredentialsToDefault(): void {
  window.localStorage.removeItem(HASH_STORAGE_KEY);
}

export async function recoverPreviewAdminCredentials(
  username: string,
  newPasscode: string,
): Promise<void> {
  const normalizedUser = username.trim().toLowerCase();
  const digest = await sha256Hex(`${ADMIN_SALT}${normalizedUser}:${newPasscode}`);
  window.localStorage.setItem(HASH_STORAGE_KEY, digest);
  clearLockoutState();
}

export interface RecoveryOptions {
  totpConfigured: boolean;
  enrolledAt: string | null;
  recoveryKeyAvailable: boolean;
}

function readLocalTotp(): LocalTotpState | null {
  try {
    const raw = window.localStorage.getItem(TOTP_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LocalTotpState) : null;
  } catch {
    return null;
  }
}

function writeLocalTotp(state: LocalTotpState | null): void {
  try {
    if (!state) {
      window.localStorage.removeItem(TOTP_STORAGE_KEY);
    } else {
      window.localStorage.setItem(TOTP_STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage errors
  }
}

export async function fetchRecoveryOptions(): Promise<RecoveryOptions> {
  if (isBackendConfigured()) {
    try {
      return await apiRequest<RecoveryOptions>('/api/auth/recovery-options');
    } catch {
      // Offline fallback cleanly reads local authenticator state
    }
  }
  const local = readLocalTotp();
  return {
    totpConfigured: Boolean(local?.enabled && local?.secret),
    enrolledAt: local?.enrolledAt ?? null,
    recoveryKeyAvailable: false,
  };
}

export async function startTotpSetup(
  accountName: string,
): Promise<{ secret: string; otpauthUrl: string; qrDataUrl: string }> {
  let secret = '';
  let otpauthUrl = '';

  if (isBackendConfigured()) {
    try {
      const res = await apiRequest<{ ok: boolean; secret: string; otpauthUrl: string }>(
        '/api/auth/totp/setup',
        { method: 'POST' },
      );
      secret = res.secret;
      otpauthUrl = res.otpauthUrl;
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }
  }

  if (!secret) {
    secret = generateTotpSecret(20);
    otpauthUrl = buildOtpAuthUri(accountName, secret);
  }

  const prev = readLocalTotp();
  writeLocalTotp({
    enabled: Boolean(prev?.enabled),
    secret: prev?.secret || '',
    enrolledAt: prev?.enrolledAt,
    lastUsedStep: prev?.lastUsedStep,
    pendingSecret: secret,
  });

  const qrDataUrl = await generateQrDataUrl(otpauthUrl);
  return { secret, otpauthUrl, qrDataUrl };
}

export async function verifyEnableTotp(
  code: string,
  pendingSecretFallback?: string,
): Promise<{ ok: boolean; enrolledAt?: string; error?: string }> {
  const local = readLocalTotp();
  const pending = pendingSecretFallback || local?.pendingSecret || '';

  if (isBackendConfigured()) {
    try {
      const res = await apiRequest<{ ok: boolean; enabled: boolean; enrolledAt: string }>(
        '/api/auth/totp/verify-enable',
        {
          method: 'POST',
          body: JSON.stringify({ code }),
        },
      );
      if (pending) {
        writeLocalTotp({
          enabled: true,
          secret: pending,
          enrolledAt: res.enrolledAt,
          lastUsedStep: -1,
        });
      }
      return { ok: true, enrolledAt: res.enrolledAt };
    } catch (err) {
      if (err instanceof ApiError) {
        return { ok: false, error: err.message };
      }
    }
  }

  if (!pending) {
    return { ok: false, error: 'Generate a QR code first before verifying.' };
  }
  const check = verifyTotpCode(pending, code);
  if (!check.valid) {
    return {
      ok: false,
      error: 'Invalid 6-digit code. Check Google Authenticator and try again.',
    };
  }
  const enrolledAt = new Date().toISOString();
  writeLocalTotp({
    enabled: true,
    secret: pending,
    enrolledAt,
    lastUsedStep: check.matchedStep,
  });
  return { ok: true, enrolledAt };
}

export async function disableTotp(): Promise<void> {
  writeLocalTotp(null);
  if (isBackendConfigured()) {
    try {
      await apiRequest('/api/auth/totp/disable', { method: 'POST' });
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }
  }
}

export async function recoverAdminWithTotp(
  username: string,
  code: string,
  newPasscode: string,
): Promise<{ ok: boolean; error?: string }> {
  const normalizedUser = username.trim().toLowerCase();

  if (isBackendConfigured()) {
    try {
      await apiRequest('/api/auth/recover', {
        method: 'POST',
        body: JSON.stringify({
          method: 'totp',
          username: normalizedUser,
          code,
          passcode: newPasscode,
        }),
      });
      await saveLocalCredHash(normalizedUser, newPasscode);
      clearLockoutState();
      return { ok: true };
    } catch (err) {
      if (err instanceof ApiError) {
        return { ok: false, error: err.message };
      }
    }
  }

  const local = readLocalTotp();
  if (!local?.enabled || !local.secret) {
    return {
      ok: false,
      error: 'Google Authenticator is not linked yet.',
    };
  }
  const check = verifyTotpCode(local.secret, code, {
    lastUsedStep: local.lastUsedStep,
  });
  if (!check.valid) {
    return {
      ok: false,
      error: 'Invalid or expired 6-digit Authenticator code.',
    };
  }
  writeLocalTotp({
    ...local,
    lastUsedStep: check.matchedStep,
  });
  await saveLocalCredHash(normalizedUser, newPasscode);
  clearLockoutState();
  return { ok: true };
}

export async function recoverServerAdminCredentials(
  username: string,
  recoveryKey: string,
  newPasscode: string,
): Promise<{ ok: boolean; error?: string }> {
  const normalizedUser = username.trim().toLowerCase();
  try {
    await apiRequest('/api/auth/recover', {
      method: 'POST',
      body: JSON.stringify({
        method: 'key',
        username: normalizedUser,
        recoveryKey,
        passcode: newPasscode,
      }),
    });
    await saveLocalCredHash(normalizedUser, newPasscode);
    clearLockoutState();
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to recover password.',
    };
  }
}

export function getLockoutState(): LockoutState {
  try {
    const raw = window.localStorage.getItem(LOCKOUT_STORAGE_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as LockoutState;
    if (parsed.lockedUntil && parsed.lockedUntil < Date.now()) {
      return { attempts: 0, lockedUntil: 0 };
    }
    return parsed;
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
}

export function recordFailedAttempt(): LockoutState {
  const current = getLockoutState();
  const nextAttempts = current.attempts + 1;
  const lockedUntil =
    nextAttempts >= MAX_FAILED_ATTEMPTS ? Date.now() + LOCKOUT_DURATION_MS : 0;
  const state: LockoutState = { attempts: nextAttempts, lockedUntil };
  try {
    window.localStorage.setItem(LOCKOUT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore
  }
  return state;
}

export function clearLockoutState(): void {
  try {
    window.localStorage.removeItem(LOCKOUT_STORAGE_KEY);
  } catch {
    // Ignore
  }
}
