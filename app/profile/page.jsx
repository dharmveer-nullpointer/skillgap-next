'use client';
import Link from 'next/link';
import { useAuth } from '@/lib/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  // AuthGuard in layout handles redirect if not logged in
  if (!user) return null;

  const lastAnalysis = user.lastAnalysis;

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-blue" style={{ marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#60A5FA', display: 'inline-block' }}/>
            My Account
          </span>
          <h1 style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)', fontWeight: 900, color: '#fff', marginBottom: 8 }}>Your Profile</h1>
          <p style={{ color: '#64748B', fontSize: 15 }}>Welcome back, <strong style={{ color: '#60A5FA' }}>{user.name}</strong>!</p>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 900 }}>

        {/* Profile card */}
        

        {/* Last analysis summary */}
        {lastAnalysis && (
          <div className="card" style={{ padding: 24, marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 16 }}>🔍 Last Gap Analysis</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: 12, marginBottom: 16 }}>
              {[
                { label: 'Sector',       value: lastAnalysis.sector,           color: '#60A5FA' },
                { label: 'Readiness',    value: `${lastAnalysis.readinessScore}%`, color: lastAnalysis.readinessScore >= 70 ? '#34D399' : lastAnalysis.readinessScore >= 40 ? '#FCD34D' : '#FCA5A5' },
                { label: 'Skills Had',   value: lastAnalysis.strongSkills?.length || 0, color: '#34D399' },
                { label: 'Gaps Found',   value: lastAnalysis.missingSkills?.length || 0, color: '#FCA5A5' },
              ].map(x => (
                <div key={x.label} className="stat-card" style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 10, color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>{x.label}</div>
                  <div style={{ fontWeight: 900, color: x.color, fontSize: 18, fontFamily: 'Bricolage Grotesque,serif' }}>{x.value}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: '#475569' }}>
              Analyzed on {new Date(lastAnalysis.analyzedAt).toLocaleString('en-IN')}
            </p>
          </div>
        )}

        {/* Skills badges */}
        {user.currentSkills?.length > 0 && (
          <div className="card" style={{ padding: 24, marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 12 }}>🧠 Your Skills ({user.currentSkills.length})</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {user.currentSkills.map(s => (
                <span key={s} className="badge badge-blue">{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        
      </div>
    </>
  );
}
