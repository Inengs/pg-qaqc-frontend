import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { queryClient } from '../../lib/queryClient';
import { api, configureApi } from '../../lib/api';
import type { Session, User } from './types';

// sessionStorage (not localStorage): the session ends with the tab. Swap this
// for an httpOnly refresh cookie once the backend issues one.
const STORAGE_KEY = 'pivotgis.session';

function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function writeSession(session: Session | null) {
  try {
    if (session) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable (private mode etc.) — session stays in memory only */
  }
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(readSession);
  const tokenRef = useRef<string | null>(session?.access_token ?? null);

  const logout = useCallback(() => {
    tokenRef.current = null;
    writeSession(null);
    setSession(null);
    queryClient.clear();
    navigate('/login', { replace: true });
  }, [navigate]);

  // Layout effect so the token getter is wired before any child effect fires a request.
  useLayoutEffect(() => {
    configureApi({ getToken: () => tokenRef.current, onUnauthorized: logout });
  }, [logout]);

  const login = useCallback(async (email: string, password: string) => {
    const next = await api.post<Session>(
      '/auth/login',
      { email, password },
      { auth: false },
    );
    tokenRef.current = next.access_token;
    writeSession(next);
    setSession(next);
    return next.user;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      isAuthenticated: session !== null,
      login,
      logout,
    }),
    [session, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
