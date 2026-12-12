import { createContext, useContext, useState, type ReactNode } from 'react';
import { mockUsers } from './mock/users';
import { readStored } from './usePersistentState';
import type { Role, User } from './types';

// Mock auth for the UI phase. The real version stores a JWT from /api/auth/login,
// and every PHP route checks the role again on the server.
const KEY = 'vaibhavam.session';

interface AuthValue {
  user: User | null;
  login: (email: string) => User;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStored<User | null>(KEY, null));

  function login(email: string): User {
    const e = email.trim().toLowerCase();
    const found =
      mockUsers.find((u) => u.email === e) ??
      { id: 100, name: e.split('@')[0], email: e, phone: '', role: 'customer' as Role, vendor_id: null, is_active: true, created_at: new Date().toISOString().slice(0, 10) };
    setUser(found);
    localStorage.setItem(KEY, JSON.stringify(found));
    return found;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem(KEY);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

/** Where each role lands after signing in. */
export function homeFor(role: Role): string {
  return role === 'admin' ? '/admin' : role === 'vendor' ? '/vendor' : '/';
}
