'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/AuthContext';

const navLinks = [
  { href: '/dashboard', label: 'Dashboard',  icon: '📊' },
  { href: '/trends',    label: 'Trends',     icon: '📈' },
  { href: '/courses',   label: 'Courses',    icon: '🎓' },
  { href: '/resume',    label: 'Resume AI',  icon: '📄' },
  { href: '/roadmap',   label: 'Roadmap',    icon: '🗺️'  },
  { href: '/progress',  label: 'Progress',   icon: '✅'  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const initial = user?.name?.charAt(0)?.toUpperCase() || '?';

  return (
    <>
      {/* ── TOP BAR ── */}
      

      {/* ── MOBILE DRAWER ── */}
      <div onClick={() => setOpen(false)} style={{
        position: 'fixed', inset: 0, zIndex: 188,
        background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
        opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none', transition: 'opacity 0.25s',
      }}/>
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 190,
        background: '#0D1627', borderRadius: '20px 20px 0 0',
        boxShadow: '0 -8px 48px rgba(0,0,0,0.5)',
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 0.3s cubic-bezier(0.32,0.72,0,1)',
        maxHeight: '80vh', overflowY: 'auto',
      }}>
        <div style={{ width: 40, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, margin: '12px auto 0' }}/>
        {user && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px 12px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#3B82F6,#6D28D9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 15, color: '#fff' }}>{initial}</div>
            <div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{user.name}</div>
              <div style={{ color: '#475569', fontSize: 12 }}>{user.email}</div>
            </div>
          </div>
        )}
        <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[{href:'/',label:'Home',icon:'🏠'}, ...navLinks].map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'flex', flexDirection: 'column', gap: 4, padding: '14px', borderRadius: 12,
              border: pathname===l.href ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.06)',
              background: pathname===l.href ? 'rgba(59,130,246,0.08)' : 'rgba(255,255,255,0.02)',
              textDecoration: 'none',
            }}>
              <span style={{ fontSize: 20 }}>{l.icon}</span>
              <span style={{ fontFamily: 'Bricolage Grotesque,serif', fontWeight: 700, fontSize: 13, color: '#fff' }}>{l.label}</span>
            </Link>
          ))}
        </div>
        {user && (
          <div style={{ padding: '8px 16px 24px' }}>
            <button onClick={() => { setOpen(false); logout(); }} style={{
              display: 'block', width: '100%', textAlign: 'center', padding: '13px',
              background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)',
              color: '#FCA5A5', borderRadius: 12, fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>Logout</button>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
        @media (min-width: 901px) { .show-mobile { display: none !important; } .hidden-mobile { display: flex !important; } }
      `}</style>
    </>
  );
}
