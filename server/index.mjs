import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import writeXlsxFile from 'write-excel-file/node';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const BACKUP_DIR = path.join(DATA_DIR, 'excel-backups');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function loadEnvFile() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

function rotateRecoveryKey(previousKey) {
  let nextKey = crypto.randomBytes(12).toString('hex');
  while (nextKey === previousKey) {
    nextKey = crypto.randomBytes(12).toString('hex');
  }
  process.env.ADMIN_RECOVERY_KEY = nextKey;

  const envPath = path.join(ROOT_DIR, '.env');
  try {
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
      let replaced = false;
      const updatedLines = lines.map((line) => {
        if (/^\s*ADMIN_RECOVERY_KEY\s*=/.test(line)) {
          replaced = true;
          return `ADMIN_RECOVERY_KEY=${nextKey}`;
        }
        return line;
      });
      if (!replaced) {
        if (updatedLines.length > 0 && updatedLines[updatedLines.length - 1] === '') {
          updatedLines.splice(updatedLines.length - 1, 0, `ADMIN_RECOVERY_KEY=${nextKey}`);
        } else {
          updatedLines.push(`ADMIN_RECOVERY_KEY=${nextKey}`);
        }
      }
      const tmpEnv = `${envPath}.tmp`;
      fs.writeFileSync(tmpEnv, updatedLines.join('\n'), 'utf8');
      fs.renameSync(tmpEnv, envPath);
    }
  } catch {
    // Process-level process.env.ADMIN_RECOVERY_KEY is still rotated cleanly
  }
  return nextKey;
}

const PORT = Number(process.env.PORT || 4000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_COOKIE_NAME = 'egfs_session';
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 60 * 1000;

const failedLoginTracker = new Map();

function buildInitialAdminUsers() {
  const initialUser = (process.env.ADMIN_INITIAL_USER || 'eagleadmin')
    .trim()
    .toLowerCase();
  const initialPass = process.env.ADMIN_INITIAL_PASS;
  if (initialPass && initialPass.length >= 8) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(initialPass, salt, 64).toString('hex');
    return [{ username: initialUser, role: 'owner', salt, hash }];
  }
  return [];
}

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const seed = {
      content: null,
      history: [],
      inquiries: [],
      subscribers: [],
      feedbacks: [],
      users: buildInitialAdminUsers(),
      totp: null,
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(seed, null, 2), 'utf8');
  }
}

function readDb() {
  ensureDb();
  let parsed = {};
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8').trim();
    parsed = raw ? JSON.parse(raw) : {};
  } catch {
    parsed = {};
  }
  const hasUsers = Array.isArray(parsed.users) && parsed.users.length > 0;
  const normalized = {
    content: parsed && typeof parsed.content === 'object' ? parsed.content : null,
    history: Array.isArray(parsed?.history) ? parsed.history : [],
    inquiries: Array.isArray(parsed?.inquiries) ? parsed.inquiries : [],
    subscribers: Array.isArray(parsed?.subscribers) ? parsed.subscribers : [],
    feedbacks: Array.isArray(parsed?.feedbacks) ? parsed.feedbacks : [],
    users: hasUsers ? parsed.users : buildInitialAdminUsers(),
    totp: parsed && typeof parsed.totp === 'object' ? parsed.totp : null,
  };
  return normalized;
}

const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function generateBase32Secret(byteLength = 20) {
  const bytes = crypto.randomBytes(byteLength);
  let bits = 0;
  let value = 0;
  let output = '';
  for (let i = 0; i < bytes.length; i += 1) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      output += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    output += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  }
  return output;
}

function decodeBase32(input) {
  const cleaned = String(input || '')
    .toUpperCase()
    .replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out = [];
  for (let i = 0; i < cleaned.length; i += 1) {
    const idx = BASE32_ALPHABET.indexOf(cleaned[i]);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

function computeServerTotpCode(secretBase32, step) {
  const key = decodeBase32(secretBase32);
  const counter = Buffer.alloc(8);
  counter.writeUInt32BE(Math.floor(step / 0x100000000), 0);
  counter.writeUInt32BE(step >>> 0, 4);
  const digest = crypto.createHmac('sha1', key).update(counter).digest();
  const offset = digest[digest.length - 1] & 0x0f;
  const binary =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff);
  return String(binary % 1_000_000).padStart(6, '0');
}

function verifyServerTotpToken(secretBase32, rawCode, lastUsedStep) {
  const cleanCode = String(rawCode || '').replace(/\s+/g, '');
  if (!/^\d{6}$/.test(cleanCode) || !secretBase32) {
    return { valid: false };
  }
  const currentStep = Math.floor(Date.now() / 1000 / 30);
  for (const offset of [-1, 0, 1]) {
    const step = currentStep + offset;
    if (typeof lastUsedStep === 'number' && step <= lastUsedStep) {
      continue;
    }
    const expected = computeServerTotpCode(secretBase32, step);
    const a = Buffer.from(cleanCode);
    const b = Buffer.from(expected);
    if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
      return { valid: true, matchedStep: step };
    }
  }
  return { valid: false };
}

function writeDb(nextDb) {
  ensureDb();
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(nextDb, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash };
}

function verifyPassword(password, salt, storedHashHex) {
  const candidate = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(storedHashHex, 'hex');
  if (candidate.length !== stored.length) return false;
  return crypto.timingSafeEqual(candidate, stored);
}

function signSessionToken(payload) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const out = {};
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) {
      out[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return out;
}

function isLocalDevOrigin(origin) {
  try {
    const parsed = new URL(origin);
    const host = parsed.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return true;
    if (host.startsWith('192.168.') || host.startsWith('10.')) return true;
    return /^172\.(1[6-9]|2\d|3[0-1])\./.test(host);
  } catch {
    return false;
  }
}

function setSecurityHeaders(res, origin) {
  const allowedOrigins = CORS_ORIGIN.split(',').map((o) => o.trim());
  if (origin && (allowedOrigins.includes(origin) || isLocalDevOrigin(origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

function resolveDesktopExportDir() {
  const candidates = [
    path.join(os.homedir(), 'Desktop'),
    path.join(os.homedir(), 'OneDrive', 'Desktop'),
    DATA_DIR,
  ];
  return candidates.find((dir) => fs.existsSync(dir)) || DATA_DIR;
}

function buildDesktopExcelHeader(label) {
  return {
    value: label,
    type: String,
    fontWeight: 'bold',
    textColor: '#FFFFFF',
    backgroundColor: '#182B49',
    alignVertical: 'center',
    height: 26,
    borderColor: '#D4AF37',
    borderStyle: 'thin',
  };
}

function buildDesktopExcelText(value, wrap = false) {
  return {
    value: String(value ?? ''),
    type: String,
    alignVertical: 'top',
    wrap,
  };
}

function getLocalDateKey(input = new Date()) {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayKey(now = new Date()) {
  const prev = new Date(now);
  prev.setDate(prev.getDate() - 1);
  return getLocalDateKey(prev);
}

function getDayName(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-IN', { weekday: 'long' });
}

function getDateText(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
}

function getTimeText(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
}

function getBucketLabel(iso, now = new Date()) {
  const key = getLocalDateKey(iso);
  if (!key) return 'Earlier Backup';
  if (key === getLocalDateKey(now)) return 'Today';
  if (key === getYesterdayKey(now)) return 'Yesterday Backup';
  return 'Earlier Backup';
}

function buildDesktopEnquiryRows(list) {
  return [
    [
      buildDesktopExcelHeader('Sr. No.'),
      buildDesktopExcelHeader('Day'),
      buildDesktopExcelHeader('Date'),
      buildDesktopExcelHeader('Time'),
      buildDesktopExcelHeader('Schedule Group'),
      buildDesktopExcelHeader('Customer Name'),
      buildDesktopExcelHeader('Company / Property'),
      buildDesktopExcelHeader('Phone Number'),
      buildDesktopExcelHeader('Email Address'),
      buildDesktopExcelHeader('Enquiry Type'),
      buildDesktopExcelHeader('Requirement / Category'),
      buildDesktopExcelHeader('Source Page'),
      buildDesktopExcelHeader('Customer Message'),
      buildDesktopExcelHeader('Storage'),
    ],
    ...list.map((inq, idx) => [
      { value: idx + 1, type: Number, align: 'center', alignVertical: 'top' },
      buildDesktopExcelText(getDayName(inq.createdAt)),
      buildDesktopExcelText(getDateText(inq.createdAt)),
      buildDesktopExcelText(getTimeText(inq.createdAt)),
      buildDesktopExcelText(getBucketLabel(inq.createdAt)),
      buildDesktopExcelText(inq.name || ''),
      buildDesktopExcelText(inq.company || ''),
      buildDesktopExcelText(inq.phone || ''),
      buildDesktopExcelText(inq.email || ''),
      buildDesktopExcelText(inq.intent === 'visit' ? 'Site Visit' : 'Quote'),
      buildDesktopExcelText(inq.category || ''),
      buildDesktopExcelText(inq.source || ''),
      buildDesktopExcelText(inq.details || '', true),
      buildDesktopExcelText(inq.remoteDelivered ? 'Server db.json' : 'Browser Local'),
    ]),
  ];
}

const DESKTOP_ENQUIRY_COLUMNS = [
  { width: 9 },
  { width: 14 },
  { width: 15 },
  { width: 12 },
  { width: 18 },
  { width: 22 },
  { width: 24 },
  { width: 18 },
  { width: 28 },
  { width: 14 },
  { width: 26 },
  { width: 18 },
  { width: 46 },
  { width: 16 },
];

function buildDesktopWorkbookSheets(inquiries, subscribers) {
  const todayKey = getLocalDateKey();
  const yesterdayKey = getYesterdayKey();
  const sortedAll = [...inquiries].sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime(),
  );
  const todayList = sortedAll.filter((inq) => getLocalDateKey(inq.createdAt) === todayKey);
  const yesterdayList = sortedAll.filter(
    (inq) => getLocalDateKey(inq.createdAt) === yesterdayKey,
  );

  const sheets = [
    {
      sheet: 'Today Enquiries',
      data: buildDesktopEnquiryRows(todayList),
      columns: DESKTOP_ENQUIRY_COLUMNS,
      stickyRowsCount: 1,
    },
    {
      sheet: 'Yesterday Backup',
      data: buildDesktopEnquiryRows(yesterdayList),
      columns: DESKTOP_ENQUIRY_COLUMNS,
      stickyRowsCount: 1,
    },
    {
      sheet: 'All By Day & Date',
      data: buildDesktopEnquiryRows(sortedAll),
      columns: DESKTOP_ENQUIRY_COLUMNS,
      stickyRowsCount: 1,
    },
  ];

  if (subscribers.length > 0) {
    sheets.push({
      sheet: 'Email Subscribers',
      data: [
        [
          buildDesktopExcelHeader('Sr. No.'),
          buildDesktopExcelHeader('Day'),
          buildDesktopExcelHeader('Date'),
          buildDesktopExcelHeader('Time'),
          buildDesktopExcelHeader('Email Address'),
        ],
        ...subscribers.map((sub, idx) => [
          { value: idx + 1, type: Number, align: 'center', alignVertical: 'top' },
          buildDesktopExcelText(getDayName(sub.createdAt)),
          buildDesktopExcelText(getDateText(sub.createdAt)),
          buildDesktopExcelText(getTimeText(sub.createdAt)),
          buildDesktopExcelText(sub.email || ''),
        ]),
      ],
      columns: [
        { width: 9 },
        { width: 14 },
        { width: 15 },
        { width: 12 },
        { width: 34 },
      ],
      stickyRowsCount: 1,
    });
  }

  return sheets;
}

async function syncDailyExcelBackups(db) {
  try {
    if (!fs.existsSync(BACKUP_DIR)) {
      fs.mkdirSync(BACKUP_DIR, { recursive: true });
    }
    const todayKey = getLocalDateKey();
    const yesterdayKey = getYesterdayKey();

    for (const dateKey of [todayKey, yesterdayKey]) {
      const dayInquiries = (db.inquiries || []).filter(
        (item) => getLocalDateKey(item.createdAt) === dateKey,
      );
      const daySubscribers = (db.subscribers || []).filter(
        (item) => getLocalDateKey(item.createdAt) === dateKey,
      );
      if (dateKey === yesterdayKey && dayInquiries.length === 0 && daySubscribers.length === 0) {
        continue;
      }

      const labelPrefix = dateKey === todayKey ? 'Today' : 'Yesterday Backup';
      const dailyFile = path.join(BACKUP_DIR, `Eagle-GFS-Enquiries-${dateKey}.xlsx`);
      const dailySheets = [
        {
          sheet: `${labelPrefix} (${dateKey})`,
          data: buildDesktopEnquiryRows(dayInquiries),
          columns: DESKTOP_ENQUIRY_COLUMNS,
          stickyRowsCount: 1,
        },
        ...(daySubscribers.length > 0
          ? [buildDesktopWorkbookSheets([], daySubscribers).slice(-1)[0]]
          : []),
      ];

      await writeXlsxFile(dailySheets, {
        fontFamily: 'Calibri',
        fontSize: 11,
      }).toFile(dailyFile);
    }

    const exportDir = resolveDesktopExportDir();
    const masterPath = path.join(exportDir, 'Eagle-GFS-Customer-Enquiries.xlsx');
    await writeXlsxFile(
      buildDesktopWorkbookSheets(db.inquiries || [], db.subscribers || []),
      { fontFamily: 'Calibri', fontSize: 11 },
    ).toFile(masterPath);
  } catch {
    // Ignore file-lock errors if staff currently has Desktop Excel open
  }
}

function openFileInDesktopApp(filePath) {
  if (process.platform === 'win32') {
    const child = spawn('cmd.exe', ['/c', 'start', '', filePath], {
      detached: true,
      stdio: 'ignore',
    });
    child.unref();
    return true;
  }
  if (process.platform === 'darwin') {
    const child = spawn('open', [filePath], { detached: true, stdio: 'ignore' });
    child.unref();
    return true;
  }
  const child = spawn('xdg-open', [filePath], { detached: true, stdio: 'ignore' });
  child.unref();
  return true;
}

function readJsonBody(req, maxBytes = 512 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function validatePhone(phone) {
  const compact = String(phone || '').replace(/[\s\-().]/g, '');
  return /^\+?\d{8,15}$/.test(compact);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  setSecurityHeaders(res, req.headers.origin);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, service: 'eagle-gfs-api' });
    }

    if (req.method === 'GET' && url.pathname === '/api/content') {
      const db = readDb();
      return sendJson(
        res,
        200,
        { content: db.content },
        { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      );
    }

    if (req.method === 'POST' && url.pathname === '/api/inquiries') {
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').trim();
      const email = String(body.email || '').trim();
      const details = String(body.details || '').trim();
      if (name.length < 2 || !validatePhone(phone) || !validateEmail(email) || !details) {
        return sendJson(res, 400, {
          error: 'Valid name, phone number (8–15 digits), email, and details are required.',
        });
      }

      const entry = {
        id: `inq_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
        source: String(body.source || 'Website').slice(0, 60),
        intent: String(body.intent || 'quote').slice(0, 20),
        name: name.slice(0, 120),
        company: String(body.company || '').trim().slice(0, 140),
        phone,
        email: email.toLowerCase(),
        category: String(body.category || '').trim().slice(0, 140),
        location: String(body.location || '').trim().slice(0, 140),
        details: details.slice(0, 2000),
        createdAt: new Date().toISOString(),
        remoteDelivered: true,
      };

      const db = readDb();
      db.inquiries.unshift(entry);
      writeDb(db);
      void syncDailyExcelBackups(db);

      if (process.env.INQUIRY_WEBHOOK_URL) {
        try {
          await fetch(process.env.INQUIRY_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(entry),
          });
        } catch {
          // Persisted cleanly in DB even if downstream webhook fails
        }
      }

      return sendJson(res, 201, { ok: true, inquiry: entry });
    }

    if (req.method === 'POST' && url.pathname === '/api/subscribers') {
      const body = await readJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      if (!validateEmail(email)) {
        return sendJson(res, 400, { error: 'Valid work email address is required.' });
      }
      const db = readDb();
      let subscriber = db.subscribers.find((s) => s.email === email);
      if (!subscriber) {
        subscriber = {
          id: `sub_${Date.now()}`,
          email,
          createdAt: new Date().toISOString(),
        };
        db.subscribers.unshift(subscriber);
        writeDb(db);
        void syncDailyExcelBackups(db);
      }
      return sendJson(res, 201, { ok: true, subscriber });
    }

    if (req.method === 'GET' && url.pathname === '/api/feedbacks') {
      const db = readDb();
      const publicFeedbacks = db.feedbacks.map((item) => ({
        id: item.id,
        name: item.name,
        company: item.company || '',
        rating: item.rating,
        message: item.message,
        createdAt: item.createdAt,
        reply: item.reply ?? null,
      }));
      return sendJson(
        res,
        200,
        { feedbacks: publicFeedbacks },
        { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      );
    }

    if (req.method === 'POST' && url.pathname === '/api/feedbacks') {
      const body = await readJsonBody(req);
      const name = String(body.name || '').trim();
      const company = String(body.company || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const message = String(body.message || '').trim();
      const rawRating = Number(body.rating);
      const rating = Number.isFinite(rawRating)
        ? Math.min(5, Math.max(1, Math.round(rawRating)))
        : 5;

      if (name.length < 2 || !validateEmail(email) || message.length < 5) {
        return sendJson(res, 400, {
          error:
            'Valid name (min 2 characters), valid customer email address, and feedback message (min 5 characters) are required.',
        });
      }

      const entry = {
        id: `fb_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
        name: name.slice(0, 80),
        company: company.slice(0, 120),
        email: email.slice(0, 120),
        rating,
        message: message.slice(0, 1500),
        createdAt: new Date().toISOString(),
        reply: null,
      };
      const db = readDb();
      db.feedbacks.unshift(entry);
      writeDb(db);

      return sendJson(res, 201, { ok: true, feedback: entry });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/login') {
      const ip = req.socket.remoteAddress || 'unknown';
      const tracker = failedLoginTracker.get(ip) || { count: 0, lockedUntil: 0 };
      if (tracker.lockedUntil > Date.now()) {
        return sendJson(res, 429, {
          error: 'Too many failed attempts. Please wait before retrying.',
          retryAfterSec: Math.ceil((tracker.lockedUntil - Date.now()) / 1000),
        });
      }

      const body = await readJsonBody(req);
      const username = String(body.username || '').trim().toLowerCase();
      const passcode = String(body.passcode || '');
      const db = readDb();

      if (!db.users.length) {
        return sendJson(res, 503, {
          error: 'Admin user not seeded. Configure ADMIN_INITIAL_PASS on server.',
        });
      }

      const user = db.users.find((u) => u.username === username);
      const valid = user && verifyPassword(passcode, user.salt, user.hash);
      if (!valid) {
        const nextCount = tracker.count + 1;
        failedLoginTracker.set(ip, {
          count: nextCount,
          lockedUntil: nextCount >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
        });
        return sendJson(res, 401, { error: 'Invalid username or passcode.' });
      }

      failedLoginTracker.delete(ip);
      const expiresAt = Date.now() + SESSION_TTL_MS;
      const token = signSessionToken({
        user: user.username,
        role: user.role,
        exp: expiresAt,
      });
      const isSecure = url.protocol === 'https:' || req.headers['x-forwarded-proto'] === 'https';
      const cookieFlags = [
        `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
        'HttpOnly',
        'Path=/',
        'SameSite=Lax',
        `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`,
        isSecure ? 'Secure' : null,
      ]
        .filter(Boolean)
        .join('; ');

      return sendJson(
        res,
        200,
        { ok: true, user: user.username, role: user.role, expiresAt },
        { 'Set-Cookie': cookieFlags },
      );
    }

    if (req.method === 'GET' && url.pathname === '/api/auth/recovery-options') {
      const db = readDb();
      const configuredKey = String(process.env.ADMIN_RECOVERY_KEY || '');
      return sendJson(res, 200, {
        totpConfigured: Boolean(db.totp?.enabled && db.totp?.secret),
        enrolledAt: db.totp?.enrolledAt || null,
        recoveryKeyAvailable: configuredKey.length >= 12,
      });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/recover') {
      const ip = req.socket.remoteAddress || 'unknown';
      const tracker = failedLoginTracker.get(ip) || { count: 0, lockedUntil: 0 };
      if (tracker.lockedUntil > Date.now()) {
        return sendJson(res, 429, {
          error: 'Too many recovery attempts. Please wait before retrying.',
          retryAfterSec: Math.ceil((tracker.lockedUntil - Date.now()) / 1000),
        });
      }

      const body = await readJsonBody(req);
      const username = String(body.username || '').trim().toLowerCase();
      const nextPass = String(body.passcode || '');
      const method = String(body.method || (body.code ? 'totp' : 'key'));
      const db = readDb();

      if (method === 'totp') {
        if (!db.totp?.enabled || !db.totp?.secret) {
          return sendJson(res, 400, {
            error:
              'Google Authenticator is not linked yet. Sign in and scan the QR code under Stats, Backup & Passcode, or use Server Recovery Key.',
          });
        }
        const totpResult = verifyServerTotpToken(
          db.totp.secret,
          body.code,
          db.totp.lastUsedStep,
        );
        if (!totpResult.valid) {
          const nextCount = tracker.count + 1;
          failedLoginTracker.set(ip, {
            count: nextCount,
            lockedUntil: nextCount >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
          });
          return sendJson(res, 401, {
            error: 'Invalid or expired 6-digit Authenticator code.',
          });
        }

        if (username.length < 3 || nextPass.length < 8) {
          return sendJson(res, 400, {
            error: 'Username (min 3 chars) and new passcode (min 8 chars) are required.',
          });
        }

        failedLoginTracker.delete(ip);
        const { salt, hash } = hashPassword(nextPass);
        const existingIdx = db.users.findIndex((u) => u.username === username);
        const record = { username, role: 'owner', salt, hash };
        if (existingIdx >= 0) db.users[existingIdx] = record;
        else db.users.unshift(record);
        db.totp = {
          ...db.totp,
          lastUsedStep: totpResult.matchedStep,
        };
        writeDb(db);
        return sendJson(res, 200, { ok: true, method: 'totp' });
      }

      const configuredKey = String(process.env.ADMIN_RECOVERY_KEY || '');
      if (configuredKey.length < 12) {
        return sendJson(res, 503, {
          error:
            'Server recovery key is disabled. Set ADMIN_RECOVERY_KEY (>= 12 chars) in .env.',
        });
      }

      const recoveryKey = String(body.recoveryKey || '');
      const keyBuf = Buffer.from(recoveryKey);
      const expectedBuf = Buffer.from(configuredKey);
      const keyMatches =
        keyBuf.length === expectedBuf.length && crypto.timingSafeEqual(keyBuf, expectedBuf);

      if (!keyMatches) {
        const nextCount = tracker.count + 1;
        failedLoginTracker.set(ip, {
          count: nextCount,
          lockedUntil: nextCount >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0,
        });
        return sendJson(res, 401, { error: 'Invalid server recovery key.' });
      }

      if (username.length < 3 || nextPass.length < 8) {
        return sendJson(res, 400, {
          error: 'Username (min 3 chars) and new passcode (min 8 chars) are required.',
        });
      }

      failedLoginTracker.delete(ip);
      const { salt, hash } = hashPassword(nextPass);
      const existingIdx = db.users.findIndex((u) => u.username === username);
      const record = { username, role: 'owner', salt, hash };
      if (existingIdx >= 0) db.users[existingIdx] = record;
      else db.users.unshift(record);
      writeDb(db);
      rotateRecoveryKey(configuredKey);
      return sendJson(res, 200, { ok: true, method: 'key', recoveryKeyRotated: true });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/logout') {
      return sendJson(
        res,
        200,
        { ok: true },
        { 'Set-Cookie': `${SESSION_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax` },
      );
    }

    if (req.method === 'GET' && url.pathname === '/api/auth/session') {
      const cookies = parseCookies(req);
      const session = verifySessionToken(cookies[SESSION_COOKIE_NAME]);
      if (!session) {
        return sendJson(res, 401, { authenticated: false });
      }
      return sendJson(res, 200, {
        authenticated: true,
        user: session.user,
        role: session.role,
        expiresAt: session.exp,
      });
    }

    // Protected Admin Endpoints
    const cookies = parseCookies(req);
    const session = verifySessionToken(cookies[SESSION_COOKIE_NAME]);
    if (!session) {
      return sendJson(res, 401, { error: 'Unauthorized. Please sign in.' });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/totp/setup') {
      if (session.role !== 'owner') {
        return sendJson(res, 403, { error: 'Owner role required to link Google Authenticator.' });
      }
      const db = readDb();
      const pendingSecret = generateBase32Secret(20);
      db.totp = {
        enabled: Boolean(db.totp?.enabled && db.totp?.secret),
        secret: db.totp?.secret || '',
        enrolledAt: db.totp?.enrolledAt || null,
        lastUsedStep: db.totp?.lastUsedStep ?? -1,
        pendingSecret,
      };
      writeDb(db);
      const label = encodeURIComponent(`Eagle GFS:${session.user}`);
      const otpauthUrl = `otpauth://totp/${label}?secret=${pendingSecret}&issuer=${encodeURIComponent('Eagle GFS')}&algorithm=SHA1&digits=6&period=30`;
      return sendJson(res, 200, {
        ok: true,
        secret: pendingSecret,
        otpauthUrl,
      });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/totp/verify-enable') {
      if (session.role !== 'owner') {
        return sendJson(res, 403, { error: 'Owner role required to link Google Authenticator.' });
      }
      const body = await readJsonBody(req);
      const db = readDb();
      const pendingSecret = db.totp?.pendingSecret || '';
      if (!pendingSecret) {
        return sendJson(res, 400, { error: 'Generate a QR code first before verifying.' });
      }
      const check = verifyServerTotpToken(pendingSecret, body.code, -1);
      if (!check.valid) {
        return sendJson(res, 400, {
          error: 'Invalid 6-digit code. Check the live code in Google Authenticator and try again.',
        });
      }
      const enrolledAt = new Date().toISOString();
      db.totp = {
        enabled: true,
        secret: pendingSecret,
        pendingSecret: '',
        enrolledAt,
        lastUsedStep: check.matchedStep,
      };
      writeDb(db);
      return sendJson(res, 200, {
        ok: true,
        enabled: true,
        enrolledAt,
      });
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/totp/disable') {
      if (session.role !== 'owner') {
        return sendJson(res, 403, { error: 'Owner role required.' });
      }
      const db = readDb();
      db.totp = null;
      writeDb(db);
      return sendJson(res, 200, { ok: true, enabled: false });
    }

    if (req.method === 'PUT' && url.pathname === '/api/admin/content') {
      if (!['owner', 'editor'].includes(session.role)) {
        return sendJson(res, 403, { error: 'Forbidden' });
      }
      const body = await readJsonBody(req, 25 * 1024 * 1024);
      if (
        !body ||
        typeof body !== 'object' ||
        !('content' in body) ||
        (body.content !== null && typeof body.content !== 'object')
      ) {
        return sendJson(res, 400, { error: 'Invalid content payload.' });
      }
      const db = readDb();
      db.content = body.content;
      if (body.historyEntry && typeof body.historyEntry === 'object') {
        const currentHistory = Array.isArray(db.history) ? db.history : [];
        db.history = [body.historyEntry, ...currentHistory].slice(0, 25);
      }
      writeDb(db);
      return sendJson(
        res,
        200,
        {
          ok: true,
          content: db.content,
          history: Array.isArray(db.history) ? db.history : [],
        },
        { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      );
    }

    if (req.method === 'GET' && url.pathname === '/api/admin/history') {
      const db = readDb();
      return sendJson(
        res,
        200,
        {
          history: Array.isArray(db.history) ? db.history : [],
        },
        { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      );
    }

    if (req.method === 'DELETE' && url.pathname === '/api/admin/history') {
      if (session.role !== 'owner') {
        return sendJson(res, 403, { error: 'Owner role required to clear history.' });
      }
      const db = readDb();
      db.history = [];
      writeDb(db);
      return sendJson(res, 200, { ok: true, history: [] });
    }

    if (req.method === 'GET' && url.pathname === '/api/admin/inquiries') {
      const db = readDb();
      return sendJson(res, 200, {
        inquiries: db.inquiries,
        subscribers: db.subscribers,
      });
    }

    if (req.method === 'DELETE' && url.pathname === '/api/admin/inquiries') {
      if (session.role !== 'owner') {
        return sendJson(res, 403, { error: 'Owner role required to clear leads.' });
      }
      const scope = url.searchParams.get('scope');
      const db = readDb();
      if (scope === 'inquiries') {
        db.inquiries = [];
      } else if (scope === 'subscribers') {
        db.subscribers = [];
      } else {
        db.inquiries = [];
        db.subscribers = [];
      }
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/inquiries/')) {
      if (!['owner', 'editor'].includes(session.role)) {
        return sendJson(res, 403, { error: 'Forbidden' });
      }
      const targetId = decodeURIComponent(
        url.pathname.slice('/api/admin/inquiries/'.length),
      ).trim();
      const db = readDb();
      db.inquiries = db.inquiries.filter((item) => item.id !== targetId);
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/subscribers/')) {
      if (!['owner', 'editor'].includes(session.role)) {
        return sendJson(res, 403, { error: 'Forbidden' });
      }
      const targetId = decodeURIComponent(
        url.pathname.slice('/api/admin/subscribers/'.length),
      ).trim();
      const db = readDb();
      db.subscribers = db.subscribers.filter((item) => item.id !== targetId);
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'GET' && url.pathname === '/api/admin/feedbacks') {
      const db = readDb();
      return sendJson(
        res,
        200,
        { feedbacks: db.feedbacks },
        { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      );
    }

    if (
      req.method === 'PUT' &&
      url.pathname.startsWith('/api/admin/feedbacks/') &&
      url.pathname.endsWith('/reply')
    ) {
      if (!['owner', 'editor'].includes(session.role)) {
        return sendJson(res, 403, { error: 'Forbidden' });
      }
      const targetId = decodeURIComponent(
        url.pathname
          .slice('/api/admin/feedbacks/'.length)
          .slice(0, -'/reply'.length),
      ).trim();
      const body = await readJsonBody(req);
      const replyText = String(body.replyText || '').trim();
      const repliedBy = String(body.repliedBy || session.user || 'Eagle GFS Team').trim();
      if (replyText.length < 2) {
        return sendJson(res, 400, { error: 'Reply message must be at least 2 characters.' });
      }
      const db = readDb();
      const index = db.feedbacks.findIndex((item) => item.id === targetId);
      if (index === -1) {
        return sendJson(res, 404, { error: 'Feedback entry not found.' });
      }
      const nextReply = {
        text: replyText.slice(0, 1500),
        repliedBy: repliedBy.slice(0, 80) || 'Eagle GFS Team',
        repliedAt: new Date().toISOString(),
      };
      db.feedbacks[index] = {
        ...db.feedbacks[index],
        reply: nextReply,
      };
      writeDb(db);

      const replyWebhook =
        process.env.FEEDBACK_REPLY_WEBHOOK_URL || process.env.INQUIRY_WEBHOOK_URL;
      if (replyWebhook && db.feedbacks[index].email) {
        try {
          await fetch(replyWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              event: 'feedback_reply',
              toEmail: db.feedbacks[index].email,
              customerName: db.feedbacks[index].name,
              customerMessage: db.feedbacks[index].message,
              replyText: nextReply.text,
              repliedBy: nextReply.repliedBy,
              repliedAt: nextReply.repliedAt,
            }),
          });
        } catch {
          // Persisted cleanly in DB even if downstream webhook fails
        }
      }

      return sendJson(
        res,
        200,
        { ok: true, feedback: db.feedbacks[index] },
        { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
      );
    }

    if (req.method === 'DELETE' && url.pathname.startsWith('/api/admin/feedbacks/')) {
      if (!['owner', 'editor'].includes(session.role)) {
        return sendJson(res, 403, { error: 'Forbidden' });
      }
      const targetId = decodeURIComponent(
        url.pathname.slice('/api/admin/feedbacks/'.length),
      ).trim();
      const db = readDb();
      db.feedbacks = db.feedbacks.filter((item) => item.id !== targetId);
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && url.pathname === '/api/admin/open-enquiries-excel') {
      if (!['owner', 'editor'].includes(session.role)) {
        return sendJson(res, 403, { error: 'Forbidden' });
      }
      const remoteAddr = req.socket.remoteAddress || '';
      const isLocalRequest =
        remoteAddr === '127.0.0.1' ||
        remoteAddr === '::1' ||
        remoteAddr === '::ffff:127.0.0.1';
      if (!isLocalRequest) {
        return sendJson(res, 200, {
          ok: true,
          opened: false,
          reason: 'Desktop Excel launch is only available when running locally.',
        });
      }

      const body = await readJsonBody(req, 4 * 1024 * 1024);
      const db = readDb();
      const mode = body.mode === 'subscribers' ? 'subscribers' : 'enquiries';
      const inquiriesList = Array.isArray(body.inquiries)
        ? body.inquiries
        : db.inquiries;
      const subscribersList = Array.isArray(body.subscribers)
        ? body.subscribers
        : db.subscribers;

      const exportDir = resolveDesktopExportDir();
      const baseFileName =
        mode === 'subscribers'
          ? 'Eagle-GFS-Email-Subscribers'
          : 'Eagle-GFS-Customer-Enquiries';
      const primaryPath = path.join(exportDir, `${baseFileName}.xlsx`);
      const allSheets = buildDesktopWorkbookSheets(inquiriesList, subscribersList);
      const sheets =
        mode === 'subscribers'
          ? [buildDesktopWorkbookSheets([], subscribersList).slice(-1)[0]]
          : allSheets;
      let writtenPath = primaryPath;

      try {
        await writeXlsxFile(sheets, {
          fontFamily: 'Calibri',
          fontSize: 11,
        }).toFile(primaryPath);
      } catch {
        // Fallback filename in case Excel currently holds a lock on the primary file
        const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        writtenPath = path.join(exportDir, `${baseFileName}-${stamp}.xlsx`);
        await writeXlsxFile(sheets, {
          fontFamily: 'Calibri',
          fontSize: 11,
        }).toFile(writtenPath);
      }

      openFileInDesktopApp(writtenPath);
      return sendJson(res, 200, {
        ok: true,
        opened: true,
        filePath: writtenPath,
      });
    }

    if (req.method === 'POST' && url.pathname === '/api/admin/credentials') {
      if (session.role !== 'owner') {
        return sendJson(res, 403, { error: 'Owner role required to change credentials.' });
      }
      const body = await readJsonBody(req);
      const nextUser = String(body.username || '').trim().toLowerCase();
      const nextPass = String(body.passcode || '');
      if (nextUser.length < 3 || nextPass.length < 8) {
        return sendJson(res, 400, {
          error: 'Username (min 3 chars) and passcode (min 8 chars) required.',
        });
      }
      const db = readDb();
      const { salt, hash } = hashPassword(nextPass);
      const existingIdx = db.users.findIndex((u) => u.role === 'owner');
      const record = { username: nextUser, role: 'owner', salt, hash };
      if (existingIdx >= 0) db.users[existingIdx] = record;
      else db.users.unshift(record);
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (
      (req.method === 'GET' || req.method === 'HEAD') &&
      !url.pathname.startsWith('/api/')
    ) {
      const distDir = path.join(ROOT_DIR, 'dist');
      if (fs.existsSync(distDir)) {
        const cleanRel = url.pathname === '/' ? 'index.html' : url.pathname.replace(/^\/+/, '');
        const candidatePath = path.resolve(distDir, cleanRel);
        const insideDist =
          candidatePath === distDir || candidatePath.startsWith(`${distDir}${path.sep}`);
        const targetPath =
          insideDist && fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()
            ? candidatePath
            : path.join(distDir, 'index.html');
        if (fs.existsSync(targetPath)) {
          const ext = path.extname(targetPath).toLowerCase();
          const mimeMap = {
            '.html': 'text/html; charset=utf-8',
            '.js': 'application/javascript; charset=utf-8',
            '.css': 'text/css; charset=utf-8',
            '.json': 'application/json; charset=utf-8',
            '.svg': 'image/svg+xml',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.webp': 'image/webp',
            '.woff2': 'font/woff2',
            '.txt': 'text/plain; charset=utf-8',
            '.xml': 'application/xml; charset=utf-8',
          };
          res.writeHead(200, {
            'Content-Type': mimeMap[ext] || 'application/octet-stream',
          });
          if (req.method === 'HEAD') {
            res.end();
          } else {
            fs.createReadStream(targetPath).pipe(res);
          }
          return;
        }
      }
    }

    return sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Internal server error',
    });
  }
});

server.listen(PORT, () => {
  ensureDb();
  void syncDailyExcelBackups(readDb());
  console.log(`Eagle GFS API running on http://localhost:${PORT}`);
});