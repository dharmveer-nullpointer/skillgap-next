'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', currentRole: '', targetSector: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const upd = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handle = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const d = await res.json();
      setLoading(false);
      if (d.success) login(d.token, d.user);
      else setError(d.error || 'Signup failed.');
    } catch { setLoading(false); setError('Connection failed.'); }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 60px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
      background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59,130,246,0.1) 0%, transparent 70%), #080E1A',
    }}>
      <div style={{ width: '100%', maxWidth: 480 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <span style={{ fontSize: 48, display: 'block', marginBottom: 12 }}>🚀</span>
          <h1 style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, color: '#fff', marginBottom: 8 }}>Create Your Account</h1>
          <p style={{ color: '#475569', fontSize: 14 }}>Join SkillBridge and start closing your skill gaps</p>
        </div>

        <form onSubmit={handle} className="card-gradient-border" style={{ padding: 36, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label className="label">Full Name *</label>
            <input className="input" type="text" value={form.name} onChange={e => upd('name', e.target.value)} required autoFocus placeholder="Dharmveer Singh"/>
          </div>
          <div>
            <label className="label">Email *</label>
            <input className="input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} required placeholder="you@example.com"/>
          </div>
          <div>
            <label className="label">Password * (min 6 chars)</label>
            <input className="input" type="password" value={form.password} onChange={e => upd('password', e.target.value)} required minLength={6} placeholder="••••••••"/>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label className="label">Current Role</label>
              <input className="input" type="text" value={form.currentRole} onChange={e => upd('currentRole', e.target.value)} placeholder="e.g. Student"/>
            </div>
            <div>
              <label className="label">Target Sector</label>
              <select className="input" value={form.targetSector} onChange={e => upd('targetSector', e.target.value)}>
                <option value="">— Select —</option>
                {['AI/ML','Cybersecurity','Data Science','Green Energy','Cloud','Web Dev'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          {error && (
            <div style={{ padding: '10px 14px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#FCA5A5', fontSize: 13 }}>
              ⚠️ {error}
            </div>
          )}
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15, marginTop: 4 }}>
            {loading ? <><div className="spinner"/>Creating Account…</> : 'Create Account →'}
          </button>
          <p style={{ textAlign: 'center', color: '#475569', fontSize: 13, margin: 0 }}>
            Have an account? <Link href="/login" style={{ color: '#60A5FA', fontWeight: 600, textDecoration: 'none' }}>Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
