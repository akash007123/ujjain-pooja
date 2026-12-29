import React from 'react';
import { Navigate } from 'react-router-dom';
import type { UserRole } from '../authTypes';
import { useUserAuth } from '../UserAuthContext';
import { useAdminAuth } from '../AdminAuthContext';

export function RoleBasedRoute({
  allowedRole,
  children,
}: {
  allowedRole: UserRole;
  children: React.ReactNode;
}) {
  const { isAuthenticated: isUser } = useUserAuth();
  const { isAuthenticated: isAdmin } = useAdminAuth();

  if (allowedRole === 'ADMIN') {
    if (!isAdmin) return <Navigate to={isUser ? '/403' : '/admin/login'} replace />;
    return <>{children}</>;
  }
  if (!isUser) return <Navigate to={isAdmin ? '/403' : '/login'} replace />;
  return <>{children}</>;
}
