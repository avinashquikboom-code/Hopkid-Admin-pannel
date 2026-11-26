import React, { createContext, useContext, useState } from 'react';

interface AdminUser {
  name: string;
  email: string;
  role: string;
}

interface AdminAuthContextValue {
  admin: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
}

const STORAGE_KEY = 'hopkid_admin_session';

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [admin, setAdmin] = useState<AdminUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as AdminUser;
    } catch {
      // ignore storage error
    }
    return null;
  });

  const login = async (email: string, password: string) => {
    if (!email.trim() || !email.includes('@')) {
      return { ok: false, error: 'Please enter a valid admin email address.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }

    const user: AdminUser = {
      name: 'Ananya Verma',
      email: email.trim(),
      role: 'Super Admin',
    };
    setAdmin(user);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // ignore
    }
    return { ok: true };
  };

  const logout = () => {
    setAdmin(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <AdminAuthContext.Provider
      value={{ admin, isAuthenticated: Boolean(admin), login, logout }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}
