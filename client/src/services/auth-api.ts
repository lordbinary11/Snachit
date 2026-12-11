import Constants from 'expo-constants';
import { Platform } from 'react-native';

export type UserProfile = { id: string; email: string; username: string; displayName: string; avatarUrl: string | null; bio: string | null; createdAt?: string; updatedAt?: string };
export type AuthResponse = { user: UserProfile; accessToken: string; refreshToken: string };

function resolveApiUrl() {
  const configuredUrl = process.env.EXPO_PUBLIC_API_URL;
  if (configuredUrl) return configuredUrl.replace(/\/$/, '');

  if (Platform.OS !== 'web') {
    const host = Constants.expoConfig?.hostUri?.split(':')[0];
    if (host && host !== 'localhost' && host !== '127.0.0.1') return `http://${host}:3000`;
  }

  return 'http://localhost:3000';
}

const API_URL = resolveApiUrl();
let accessToken: string | null = null;
let refreshToken: string | null = null;
let refreshInFlight: Promise<boolean> | null = null;
let sessionInvalidated: (() => void) | null = null;
export class ApiError extends Error { constructor(message: string, readonly status: number | null) { super(message); this.name = 'ApiError'; } }
export function setTokens(access: string | null, refresh: string | null) { accessToken = access; refreshToken = refresh; }
export function setSessionInvalidatedHandler(handler: (() => void) | null) { sessionInvalidated = handler; }

async function request<T>(path: string, init: RequestInit = {}, allowRefresh = true): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/v1${path}`, { ...init, headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...init.headers } });
  } catch {
    throw new ApiError(`Can't reach Snachit right now. Check your connection and API address (${API_URL}).`, null);
  }
  if (response.status === 401 && allowRefresh && refreshToken && !path.startsWith('/auth/refresh')) {
    refreshInFlight ??= rotateSession().finally(() => { refreshInFlight = null; });
    if (await refreshInFlight) return request<T>(path, init, false);
  }
  const body = await response.json().catch(() => ({})) as { message?: unknown } & T;
  if (!response.ok) {
    const errorMessage = body.message && typeof body.message === 'object' && 'message' in body.message
      ? body.message.message
      : body.message;
    const message = Array.isArray(errorMessage)
      ? errorMessage.join('\n')
      : typeof errorMessage === 'string'
        ? errorMessage
        : `Request failed (${response.status})`;
    throw new ApiError(message, response.status);
  }
  return body as T;
}

async function rotateSession() {
  if (!refreshToken) return false;
  const SecureStore = await import('expo-secure-store');
  try {
    const session = await request<AuthResponse>('/auth/refresh', { method: 'POST', body: JSON.stringify({ refreshToken }) }, false);
    setTokens(session.accessToken, session.refreshToken);
    await SecureStore.setItemAsync('snachit.refresh-token', session.refreshToken);
    return true;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      setTokens(null, null);
      await SecureStore.deleteItemAsync('snachit.refresh-token').catch(() => undefined);
      sessionInvalidated?.();
      return false;
    }
    throw error;
  }
}

export const authApi = {
  register: (input: { displayName: string; username: string; email: string; password: string }) => request<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(input) }, false),
  login: (input: { username: string; password: string }) => request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(input) }, false),
  checkUsername: (username: string) => request<{ available: boolean }>(`/auth/check-username?username=${encodeURIComponent(username.trim().toLowerCase())}`),
  async restore(token: string) {
    setTokens(null, token);
    const valid = await rotateSession();
    if (!valid) throw new ApiError('Your session has expired. Please sign in again.', 401);
    return this.me();
  },
  me: () => request<UserProfile>('/users/me'),
  updateMe: (input: Partial<Pick<UserProfile, 'displayName' | 'username' | 'bio' | 'avatarUrl'>>) => request<UserProfile>('/users/me', { method: 'PATCH', body: JSON.stringify(input) }),
  async logout() {
    const token = refreshToken;
    try { await request('/auth/logout', { method: 'POST', body: JSON.stringify({ refreshToken: token }) }, false); } finally { setTokens(null, null); }
  },
};
