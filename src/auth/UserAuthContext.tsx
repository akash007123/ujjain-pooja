import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { AuthSession, SafeUser } from './authTypes';
import {
  OTP_RESEND_COOLDOWN_MS,
  authenticateUser,
  createEmailOtpRecord,
  registerNewUserAccount,
  toSafeUser,
  verifyEmailOtp,
  type RegisterUserPayload,
} from './authService';
import { generateSalt, hashDemoPassword, verifyDemoPassword } from './passwordService';
import { clearSession, createDemoSession, loadSession, saveSession } from './sessionService';
import { useDataStore } from '../context/DataStoreContext';

interface UserAuthContextValue {
  user: SafeUser | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  login: (
    identifier: string,
    password: string,
    rememberMe: boolean
  ) => { ok: boolean; error?: string; code?: 'EMAIL_NOT_VERIFIED' | 'INACTIVE' | 'INVALID'; email?: string };
  signup: (payload: RegisterUserPayload) => { ok: boolean; error?: string; email?: string; demoOtpPreview?: string };
  verifyEmailOtpCode: (email: string, otp: string) => { ok: boolean; error?: string; locked?: boolean };
  resendEmailOtp: (email: string) => { ok: boolean; error?: string; demoOtpPreview?: string; retryAfterSec?: number };
  logout: () => void;
  updateProfile: (patch: {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    address: string;
    avatarUrl?: string;
  }) => { ok: boolean; error?: string };
  changePassword: (currentPassword: string, newPassword: string) => { ok: boolean; error?: string };
}

const UserAuthContext = createContext<UserAuthContextValue | null>(null);

export function UserAuthProvider({ children }: { children: React.ReactNode }) {
  const { users, addUser, updateUser } = useDataStore();
  const [session, setSession] = useState<AuthSession | null>(() => loadSession('USER'));

  const currentAccount = useMemo(() => {
    if (!session) return undefined;
    const found = users.find((u) => u.id === session.accountId && u.role === 'USER');
    if (!found || found.status === 'INACTIVE' || found.deletedAt || found.isEmailVerified === false) {
      return undefined;
    }
    return found;
  }, [session, users]);

  const user = useMemo(
    () => (currentAccount ? toSafeUser(currentAccount) : null),
    [currentAccount]
  );

  const login = useCallback(
    (identifier: string, password: string, rememberMe: boolean) => {
      const result = authenticateUser(users, identifier, password);
      if (!result.ok) {
        return { ok: false, error: result.error, code: result.code, email: result.email };
      }
      const nextSession = createDemoSession(result.account.id, 'USER', rememberMe);
      saveSession(nextSession);
      setSession(nextSession);
      return { ok: true };
    },
    [users]
  );

  const signup = useCallback(
    (payload: RegisterUserPayload) => {
      const result = registerNewUserAccount(users, {
        ...payload,
        requireEmailVerification: true,
      });
      if (!result.ok) return { ok: false, error: result.error };
      addUser(result.account);
      // Do NOT auto-login unverified user — navigate to /verify-email instead
      return {
        ok: true,
        email: result.account.email,
        demoOtpPreview: result.plainOtp,
      };
    },
    [users, addUser]
  );

  const verifyEmailOtpCode = useCallback(
    (email: string, otp: string) => {
      const cleanEmail = email.trim().toLowerCase();
      const target = users.find((u) => !u.deletedAt && u.email.toLowerCase() === cleanEmail);
      if (!target) {
        return { ok: false, error: 'Account not found for this email address.' };
      }
      if (target.isEmailVerified !== false) {
        return { ok: true };
      }
      const check = verifyEmailOtp(target, otp);
      if (!check.ok) {
        updateUser(target.id, {
          emailOtpAttempts: (target.emailOtpAttempts ?? 0) + 1,
        });
        return { ok: false, error: check.error, locked: check.locked };
      }
      updateUser(target.id, {
        isEmailVerified: true,
        emailOtpHash: undefined,
        emailOtpSalt: undefined,
        emailOtpExpiresAt: undefined,
        emailOtpAttempts: 0,
      });
      return { ok: true };
    },
    [users, updateUser]
  );

  const resendEmailOtp = useCallback(
    (email: string) => {
      const cleanEmail = email.trim().toLowerCase();
      const target = users.find((u) => !u.deletedAt && u.email.toLowerCase() === cleanEmail);
      if (!target) {
        return { ok: false, error: 'Account not found for this email address.' };
      }
      if (target.isEmailVerified !== false) {
        return { ok: false, error: 'This email address is already verified. You can sign in now.' };
      }
      const now = Date.now();
      const lastSent = target.emailOtpLastSentAt ?? 0;
      const elapsed = now - lastSent;
      if (elapsed < OTP_RESEND_COOLDOWN_MS) {
        const retryAfterSec = Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsed) / 1000);
        return {
          ok: false,
          retryAfterSec,
          error: `Please wait ${retryAfterSec}s before requesting a new OTP.`,
        };
      }
      const next = createEmailOtpRecord(undefined, now);
      updateUser(target.id, next.record);
      return { ok: true, demoOtpPreview: next.plainOtp, retryAfterSec: Math.ceil(OTP_RESEND_COOLDOWN_MS / 1000) };
    },
    [users, updateUser]
  );

  const logout = useCallback(() => {
    clearSession('USER');
    setSession(null);
  }, []);

  const updateProfile = useCallback(
    (patch: {
      firstName: string;
      lastName: string;
      email: string;
      mobile: string;
      address: string;
      avatarUrl?: string;
    }) => {
      if (!currentAccount) return { ok: false, error: 'You must be logged in.' };
      const cleanEmail = patch.email.trim().toLowerCase();
      const dupEmail = users.some(
        (u) => !u.deletedAt && u.id !== currentAccount.id && u.email.toLowerCase() === cleanEmail
      );
      if (dupEmail) return { ok: false, error: 'That email address is already in use.' };
      updateUser(currentAccount.id, {
        firstName: patch.firstName.trim(),
        lastName: patch.lastName.trim(),
        email: cleanEmail,
        mobile: patch.mobile.trim(),
        address: patch.address.trim(),
        avatarUrl: patch.avatarUrl,
      });
      return { ok: true };
    },
    [currentAccount, users, updateUser]
  );

  const changePassword = useCallback(
    (currentPassword: string, newPassword: string) => {
      if (!currentAccount) return { ok: false, error: 'You must be logged in.' };
      if (!verifyDemoPassword(currentPassword, currentAccount.salt, currentAccount.passwordHash)) {
        return { ok: false, error: 'Current password is incorrect.' };
      }
      if (newPassword.length < 8) {
        return { ok: false, error: 'New password must be at least 8 characters.' };
      }
      const nextSalt = generateSalt();
      const nextHash = hashDemoPassword(newPassword, nextSalt);
      updateUser(currentAccount.id, { salt: nextSalt, passwordHash: nextHash });
      return { ok: true };
    },
    [currentAccount, updateUser]
  );

  return (
    <UserAuthContext.Provider
      value={{
        user,
        session: user ? session : null,
        isAuthenticated: Boolean(user),
        login,
        signup,
        verifyEmailOtpCode,
        resendEmailOtp,
        logout,
        updateProfile,
        changePassword,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  );
}

export function useUserAuth(): UserAuthContextValue {
  const ctx = useContext(UserAuthContext);
  if (!ctx) throw new Error('useUserAuth must be used inside UserAuthProvider');
  return ctx;
}

