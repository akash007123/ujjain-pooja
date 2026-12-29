import React from 'react';
import { DataStoreProvider } from '../context/DataStoreContext';
import { UserAuthProvider } from './UserAuthContext';
import { AdminAuthProvider } from './AdminAuthContext';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <DataStoreProvider>
      <UserAuthProvider>
        <AdminAuthProvider>{children}</AdminAuthProvider>
      </UserAuthProvider>
    </DataStoreProvider>
  );
}
