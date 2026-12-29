import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { AuthSession, SafeAdmin } from './authTypes';
import { authenticateAdmin, toSafeAdmin } from './authService';
import { clearSession, createDemoSession, loadSession, saveSession } from './sessionService';
import { useDataStore } from '../context/DataStoreContext';

interface AdminAuthContextValue {
  admin: SafeAdmin | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  login: (identifier: string, password: string, rememberMe: boolean) => { ok: boolean; error?: string };
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const { admins } = useDataStore();
  const [session, setSession] = useState<AuthSession | null>(() => loadSession('ADMIN'));

  const currentAccount = useMemo(() => {
    if (!session) return undefined;
    const found = admins.find((a) => a.id === session.accountId && a.role === 'ADMIN');
    if (!found || found.status === 'INACTIVE') return undefined;
    return found;
  }, [session, admins]);

  const admin = useMemo(
    () => (currentAccount ? toSafeAdmin(currentAccount) : null),
    [currentAccount]
  );

  const login = useCallback(
    (identifier: string, password: string, rememberMe: boolean) => {
      const result = authenticateAdmin(admins, identifier, password);
      if (!result.ok) return { ok: false, error: result.error };
      const nextSession = createDemoSession(result.account.id, 'ADMIN', rememberMe);
      saveSession(nextSession);
      setSession(nextSession);
      return { ok: true };
    },
    [admins]
  );

  const logout = useCallback(() => {
    clearSession('ADMIN');
    setSession(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        session: admin ? session : null,
        isAuthenticated: Boolean(admin),
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}
