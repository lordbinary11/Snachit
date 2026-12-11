import * as SecureStore from 'expo-secure-store';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from 'react';
import { ApiError, authApi, setSessionInvalidatedHandler, setTokens, type UserProfile } from '@/services/auth-api';

type AuthState = { user: UserProfile | null; ready: boolean; error: string | null; signIn: (username: string, password: string) => Promise<void>; register: (input: { displayName: string; username: string; email: string; password: string }) => Promise<void>; refreshProfile: () => Promise<void>; updateProfile: (input: Partial<Pick<UserProfile, 'displayName' | 'username' | 'bio' | 'avatarUrl'>>) => Promise<void>; signOut: () => Promise<void> };
const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setSessionInvalidatedHandler(() => { setUser(null); setError('Your session expired. Please sign in again.'); });
    return () => setSessionInvalidatedHandler(null);
  }, []);
  useEffect(() => {
    let alive = true;
    void (async () => {
      let storedRefreshToken: string | null = null;
      try {
        storedRefreshToken = await SecureStore.getItemAsync('snachit.refresh-token');
        if (storedRefreshToken) {
          const profile = await authApi.restore(storedRefreshToken);
          if (alive) setUser(profile);
        }
      } catch (cause) {
        if (cause instanceof ApiError && cause.status === 401) await SecureStore.deleteItemAsync('snachit.refresh-token');
        setTokens(null, cause instanceof ApiError && cause.status === null ? storedRefreshToken : null);
        if (cause instanceof Error) setError(cause.message);
      }
      finally { if (alive) setReady(true); }
    })();
    return () => { alive = false; };
  }, []);
  const persist = useCallback(async (session: Awaited<ReturnType<typeof authApi.login>>) => {
    setTokens(session.accessToken, session.refreshToken);
    await SecureStore.setItemAsync('snachit.refresh-token', session.refreshToken);
    setUser(session.user);
    setError(null);
  }, []);
  const signIn = useCallback(async (username: string, password: string) => { setError(null); try { await persist(await authApi.login({ username, password })); } catch (e) { setError(e instanceof Error ? e.message : 'Sign in failed'); throw e; } }, [persist]);
  const register = useCallback(async (input: { displayName: string; username: string; email: string; password: string }) => { setError(null); try { await persist(await authApi.register(input)); } catch (e) { setError(e instanceof Error ? e.message : 'Registration failed'); throw e; } }, [persist]);
  const refreshProfile = useCallback(async () => { const profile = await authApi.me(); setUser(profile); }, []);
  const updateProfile = useCallback(async (input: Parameters<typeof authApi.updateMe>[0]) => { const profile = await authApi.updateMe(input); setUser(profile); }, []);
  const signOut = useCallback(async () => { try { await authApi.logout(); } finally { await SecureStore.deleteItemAsync('snachit.refresh-token'); setTokens(null, null); setUser(null); } }, []);
  const value = useMemo(() => ({ user, ready, error, signIn, register, refreshProfile, updateProfile, signOut }), [user, ready, error, signIn, register, refreshProfile, updateProfile, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const value = useContext(AuthContext); if (!value) throw new Error('useAuth must be used within AuthProvider'); return value; }
