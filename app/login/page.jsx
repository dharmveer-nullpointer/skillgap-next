'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handle = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      const d = await res.json();
      setLoading(false);
      if (d.success) login(d.token, d.user);
      else setError(d.error || 'Login failed.');
    } catch { setLoading(false); setError('Connection failed. Is the server running?'); }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 60px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
      background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59,130,246,0.1) 0%, transparent 70%), #080E1A',
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: 48, display: 'block', marginBottom: 12 }}>🔑</span>
          <h1 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#fff', marginBottom: 8 }}>Welcome Back</h1>
          <p style={{ color: '#475569', fontSize: 14 }}>Login to access your SkillBridge account</p>
        </div>

        <form onSubmit={handle} className="card-gradient-border" style={{ padding: 36, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoFocus placeholder="you@example.com"/>
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" value={pass} onChange={e => setPass(e.target.value)} required placeholder="••••••••"/>
          </div>
          {error && (
            <div style={{ padding: '10px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#FCA5A5', fontSize: 13 }}>
              ⚠️ {error}
            </div>
          )}
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15, marginTop: 4 }}>
            {loading ? <><div className="spinner"/>Logging in…</> : 'Login →'}
          </button>
          <p style={{ textAlign: 'center', color: '#475569', fontSize: 13, margin: 0 }}>
            No account? <Link href="/signup" style={{ color: '#60A5FA', fontWeight: 600, textDecoration: 'none' }}>Sign Up Free</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
