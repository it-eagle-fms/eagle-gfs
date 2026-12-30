const BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

function isLocalhostTarget(url: string): boolean {
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(url);
}

export function isBackendConfigured(): boolean {
  if (!BASE_URL) return false;
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    const isClientLocal = host === 'localhost' || host === '127.0.0.1';
    if (!isClientLocal && isLocalhostTarget(BASE_URL)) {
      return false;
    }
  }
  return true;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function performFetch(url: string, options: RequestInit): Promise<Response> {
  const method = (options.method || 'GET').toUpperCase();
  return fetch(url, {
    credentials: 'include',
    ...(method === 'GET' ? { cache: 'no-store' as RequestCache } : {}),
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  let response: Response;
  try {
    response = await performFetch(`${BASE_URL}${endpoint}`, options);
  } catch (networkErr) {
    // If cross-origin backend URL fails in browser (e.g. LAN IP or alternate Vite port),
    // automatically retry same-origin /api (handled by Vite proxy or reverse proxy).
    const canRetrySameOrigin =
      typeof window !== 'undefined' &&
      !import.meta.env.VITEST &&
      Boolean(BASE_URL) &&
      window.location.port !== '4000' &&
      endpoint.startsWith('/');
    if (!canRetrySameOrigin) {
      throw networkErr;
    }
    response = await performFetch(endpoint, options);
  }

  if (!response.ok) {
    let msg = `Request failed with status ${response.status}`;
    try {
      const errBody = (await response.json()) as { error?: string };
      if (errBody?.error) msg = errBody.error;
    } catch {
      // Non-JSON error body
    }
    throw new ApiError(response.status, msg);
  }

  return (await response.json()) as T;
}
