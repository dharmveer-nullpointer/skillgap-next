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
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        background: 'rgba(8,14,26,0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        height: 60,
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', height: '100%', gap: 8 }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'linear-gradient(135deg,#3B82F6,#8B5CF6)', display: 'inline-block' }}/>
            <span style={{ fontFamily: 'Bricolage Grotesque,serif', fontWeight: 900, fontSize: 17, color: '#fff', letterSpacing: '-0.02em' }}>
              SkillBridge
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 16 }}>
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} style={{
                padding: '6px 12px', borderRadius: 8, fontSize: 13,
                fontWeight: pathname === l.href ? 600 : 500,
                color: pathname === l.href ? '#60A5FA' : '#64748B',
                textDecoration: 'none',
                background: pathname === l.href ? 'rgba(59,130,246,0.08)' : 'transparent',
                transition: 'all 0.15s', whiteSpace: 'nowrap',
              }}>
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <Link href="/" style={{
              padding: '7px 16px',
              background: 'linear-gradient(135deg,#3B82F6,#6D28D9)',
              color: '#fff', borderRadius: 8, fontSize: 13, fontWeight: 700,
              textDecoration: 'none', whiteSpace: 'nowrap',
              boxShadow: '0 4px 12px rgba(59,130,246,0.3)',
            }} className="hidden-mobile">
              Analyze Gap →
            </Link>

            {/* User pill */}
            {user && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Link href="/profile" style={{
                  display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none',
                  padding: '5px 12px 5px 5px',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 100, cursor: 'pointer',
                }}>
                  <div style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#3B82F6,#6D28D9)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 900, fontSize: 12, color: '#fff', flexShrink: 0,
                    fontFamily: 'Bricolage Grotesque,serif',
                  }}>{initial}</div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#94A3B8', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {user.name.split(' ')[0]}
                  </span>
                </Link>
                <button onClick={logout} style={{
                  padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                  background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                  color: '#FCA5A5', cursor: 'pointer', whiteSpace: 'nowrap',
                }}>Logout</button>
              </div>
            )}

            {/* Hamburger */}
            <button onClick={() => setOpen(!open)} className="show-mobile" aria-label="Menu" style={{
              display: 'none', flexDirection: 'column', gap: 5, padding: 8,
              background: 'transparent', border: 'none', cursor: 'pointer',
            }}>
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: 'block', width: 20, height: 2, background: '#94A3B8', borderRadius: 2,
                  transition: 'all 0.3s',
                  transform: open && i===0 ? 'translateY(7px) rotate(45deg)' : open && i===2 ? 'translateY(-7px) rotate(-45deg)' : 'none',
                  opacity: open && i===1 ? 0 : 1,
                }}/>
              ))}
            </button>
          </div>
        </div>
      </header>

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
