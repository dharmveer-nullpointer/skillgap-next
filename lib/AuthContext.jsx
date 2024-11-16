'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const AuthContext = createContext(null);

const PUBLIC_PATHS = ['/login', '/signup'];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const loadUser = useCallback(async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('sb_token') : null;

    if (!token) {
      setLoading(false);
      if (!PUBLIC_PATHS.includes(pathname)) router.push('/login');
      return;
    }

    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
      } else {
        localStorage.removeItem('sb_token');
        localStorage.removeItem('sb_user');
        if (!PUBLIC_PATHS.includes(pathname)) router.push('/login');
      }
    } catch {
      if (!PUBLIC_PATHS.includes(pathname)) router.push('/login');
    }
    setLoading(false);
  }, []); // run once on mount

  useEffect(() => { loadUser(); }, [loadUser]);

  const login = (token, userData) => {
    localStorage.setItem('sb_token', token);
    localStorage.setItem('sb_user', JSON.stringify(userData));
    setUser(userData);
    router.push('/');
  };

  const logout = async () => {
    const token = localStorage.getItem('sb_token');
    if (token) {
      try { await fetch('/api/auth/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } }); }
      catch {}
    }
    localStorage.removeItem('sb_token');
    localStorage.removeItem('sb_user');
    setUser(null);
    router.push('/login');
  };

  const getToken = () => typeof window !== 'undefined' ? localStorage.getItem('sb_token') : null;

  const updateUser = (updates) => setUser(prev => ({ ...prev, ...updates }));

  // ── Loading screen ──
  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#080E1A', gap: 16 }}>
        <div style={{ width: 36, height: 36, border: '3px solid rgba(255,255,255,0.08)', borderTopColor: '#3B82F6', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
        <p style={{ color: '#475569', fontSize: 14, fontFamily: 'Inter, sans-serif' }}>Loading SkillBridge…</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  // ── Block protected pages if not logged in ──
  if (!user && !PUBLIC_PATHS.includes(pathname)) return null;

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, getToken, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
