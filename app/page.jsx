'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import ScoreRing from '@/components/ScoreRing';
import LoadingSpinner from '@/components/LoadingSpinner';
import { SECTOR_SKILLS } from '@/lib/constants';
import { useAuth } from '@/lib/AuthContext';

const SECTORS = [
  { value:'AI/ML',          label:'AI / Machine Learning' },
  { value:'Cybersecurity',  label:'Cybersecurity' },
  { value:'Data Science',   label:'Data Science' },
  { value:'Green Energy',   label:'Green Energy' },
  { value:'Cloud',          label:'Cloud Computing' },
  { value:'Web Dev',        label:'Web Development' },
];

export default function HomePage() {
  const { user, getToken } = useAuth();
  const [name, setName] = useState('');
  const [sector, setSector] = useState('');
  const [role, setRole] = useState('');
  const [education, setEducation] = useState('');
  const [selected, setSelected] = useState(new Set());
  const [custom, setCustom] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);
  const [step, setStep] = useState(1);

  // Pre-fill from logged-in user
  useEffect(() => {
    if (user) {
      if (!name) setName(user.name || '');
      if (!sector && user.targetSector) { setSector(user.targetSector); setStep(2); }
      if (!role) setRole(user.targetRole || '');
    }
  }, [user]);

  const toggle = (s) => setSelected(prev => { const n = new Set(prev); n.has(s)?n.delete(s):n.add(s); return n; });
  const addCustom = () => { if(custom.trim()){ setSelected(p=>{const n=new Set(p);n.add(custom.trim());return n;}); setCustom(''); }};

  const onSector = (v) => { setSector(v); setSelected(new Set()); setStep(v?2:1); };

  const analyze = async () => {
    if (!sector) { setError('Please select a target sector.'); return; }
    setError(''); setLoading(true);
    try {
      const token = getToken();
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch('/api/analysis/gap', {
        method: 'POST', headers,
        body: JSON.stringify({ currentSkills: [...selected], targetSector: sector, targetRole: role }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) { setResults(data.data); setStep(3); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else setError(data.error || 'Analysis failed.');
    } catch { setLoading(false); setError('Cannot connect. Make sure MongoDB is running.'); }
  };

  const reset = () => { setResults(null); setStep(sector?2:1); window.scrollTo({top:0,behavior:'smooth'}); };

  const skillList = SECTOR_SKILLS[sector] || [];
  const a = results?.analysis;

  return (
    <>
      {/* ── PAGE HEADER ── */}
      <div className="section-header">
        <div className="container">
          <span className="badge badge-blue fade-up" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#60A5FA',display:'inline-block'}}/>
            Skill Gap Analyzer
          </span>
          <h1 className="fade-up delay-1" style={{
            fontSize:'clamp(2.2rem,4.5vw,3.8rem)', fontWeight:900,
            lineHeight:1.0, letterSpacing:'-0.03em', color:'#fff', marginBottom:12,
          }}>
            Know Your Gaps.<br/>
            <span className="gradient-text">Close Them Fast.</span>
          </h1>
          <p className="fade-up delay-2" style={{fontSize:16, color:'#64748B', maxWidth:480, lineHeight:1.6}}>
            Select your target sector, tick the skills you already have, and get an instant personalized gap report.
          </p>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="container" style={{paddingTop:40, paddingBottom:80}}>

        {/* Step indicator */}
        <div style={{display:'flex', alignItems:'center', gap:0, marginBottom:36, overflowX:'auto', paddingBottom:2}}>
          {[{n:1,label:'Your Profile'},{n:2,label:'Mark Skills'},{n:3,label:'Results'}].map((s,i)=>(
            <div key={s.n} style={{display:'flex', alignItems:'center', gap:0, flexShrink:0}}>
              {i>0 && <div style={{width:40, height:2, background: step>i?'#10B981':'rgba(255,255,255,0.07)', margin:'0 8px'}}/>}
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <div style={{
                  width:28,height:28,borderRadius:'50%',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:12,fontWeight:700,
                  background: step>s.n ? '#10B981' : step===s.n ? 'linear-gradient(135deg,#3B82F6,#6D28D9)' : 'rgba(255,255,255,0.05)',
                  border: step===s.n ? 'none' : '1.5px solid rgba(255,255,255,0.1)',
                  color:'#fff',
                }}>
                  {step>s.n ? '✓' : s.n}
                </div>
                <span style={{fontSize:13,fontWeight:600,color: step>s.n?'#34D399': step===s.n?'#60A5FA':'#475569', whiteSpace:'nowrap'}}>{s.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── FORM ── */}
        {!results && (
          <div style={{maxWidth:800}}>
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:16, marginBottom:24}}>
              <div>
                <label className="label">Your Name</label>
                <input className="input" type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Dharmveer Singh"/>
              </div>
              <div>
                <label className="label">Target Sector *</label>
                <select className="input" value={sector} onChange={e=>onSector(e.target.value)}>
                  <option value="">— Select Sector —</option>
                  {SECTORS.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Target Role</label>
                <input className="input" type="text" value={role} onChange={e=>setRole(e.target.value)} placeholder="e.g. ML Engineer"/>
              </div>
              <div>
                <label className="label">Education</label>
                <input className="input" type="text" value={education} onChange={e=>setEducation(e.target.value)} placeholder="e.g. B.Tech CS"/>
              </div>
            </div>

            {!sector && (
              <div className="card" style={{padding:'16px 20px', marginBottom:24, display:'flex', alignItems:'center', gap:12}}>
                <span style={{fontSize:20}}>👆</span>
                <span style={{color:'#475569', fontSize:14}}>Select a target sector above to see industry-relevant skills.</span>
              </div>
            )}

            {sector && (
              <div style={{marginBottom:28}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12, flexWrap:'wrap', gap:8}}>
                  <label className="label" style={{margin:0}}>Tick the skills you already know</label>
                  <span className="badge badge-blue">{selected.size} selected</span>
                </div>
                <div className="card" style={{padding:20, marginBottom:12}}>
                  <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
                    {skillList.map(s=>(
                      <button key={s} onClick={()=>toggle(s)}
                        className={`chip ${selected.has(s)?'chip-active':''}`}
                      >
                        {selected.has(s) && <span style={{fontSize:11}}>✓</span>}
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{display:'flex', gap:10}}>
                  <input className="input" style={{flex:1}} type="text" value={custom}
                    onChange={e=>setCustom(e.target.value)}
                    onKeyDown={e=>e.key==='Enter'&&addCustom()}
                    placeholder="Add a skill not listed…"/>
                  <button onClick={addCustom} className="btn btn-ghost" style={{padding:'10px 18px'}}>+ Add</button>
                </div>
                {selected.size>0 && (
                  <p style={{fontSize:12,color:'#475569',marginTop:8}}>💡 {selected.size} skill{selected.size>1?'s':''} selected. You can add more above.</p>
                )}
              </div>
            )}

            <div style={{display:'flex', alignItems:'center', gap:16, flexWrap:'wrap'}}>
              <button onClick={analyze} disabled={loading} className="btn btn-primary" style={{fontSize:15, padding:'13px 28px'}}>
                {loading ? 'Analyzing…' : 'Analyze My Skill Gap →'}
              </button>
              {loading && <LoadingSpinner text="Scanning market data…"/>}
            </div>
            {error && (
              <div style={{marginTop:16, padding:'12px 16px', background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.2)', borderRadius:10, color:'#FCA5A5', fontSize:13}}>
                ⚠️ {error}
              </div>
            )}
          </div>
        )}

        {/* ── RESULTS ── */}
        {results && a && (
          <div className="fade-up">
            {/* Score card */}
            <div className="card-gradient-border" style={{padding:'32px', marginBottom:24, display:'grid', gridTemplateColumns:'auto 1fr', gap:40, alignItems:'center'}}>
              <ScoreRing score={a.readinessScore} size={160}/>
              <div>
                <span className={`badge ${a.readinessScore>=70?'badge-green':a.readinessScore>=40?'badge-amber':'badge-red'}`} style={{marginBottom:12}}>
                  {a.verdict}
                </span>
                <h2 style={{fontSize:'clamp(1.5rem,2.5vw,2rem)',fontWeight:900,color:'#fff',marginBottom:8}}>
                  {name ? `${name}'s Gap Report` : 'Your Gap Report'}
                </h2>
                <p style={{color:'#64748B', fontSize:14, lineHeight:1.6, maxWidth:480}}>
                  You have <strong style={{color:'#34D399'}}>{a.strongSkills.length}</strong> of{' '}
                  <strong style={{color:'#fff'}}>{a.totalRequiredSkills}</strong> required skills for{' '}
                  <strong style={{color:'#60A5FA'}}>{sector}</strong>.{' '}
                  <strong style={{color:'#FCA5A5'}}>{a.missingSkills.length}</strong> gap{a.missingSkills.length!==1?'s':''} to close.
                </p>
                <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginTop:20}}>
                  {[
                    {n:a.strongSkills.length, label:'You Have', c:'#34D399'},
                    {n:a.missingSkills.length,label:'To Learn', c:'#FCA5A5'},
                    {n:a.totalRequiredSkills, label:'Required', c:'#60A5FA'},
                  ].map(x=>(
                    <div className="stat-card" key={x.label}>
                      <div className="stat-num" style={{color:x.c}}>{x.n}</div>
                      <div className="stat-label">{x.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills breakdown */}
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:16, marginBottom:24}}>
              {[
                {title:'✓ Skills You Have', items:a.strongSkills, cls:'badge-green'},
                {title:'✗ Skills to Learn', items:a.missingSkills, cls:'badge-red'},
              ].map(col=>(
                <div className="card" style={{padding:20}} key={col.title}>
                  <h3 style={{fontSize:13,fontWeight:700,color:'#fff',marginBottom:12}}>{col.title}</h3>
                  <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                    {col.items.length ? col.items.map(s=>(
                      <span key={s} className={`badge ${col.cls}`}>{s}</span>
                    )) : <span style={{color:'#475569',fontSize:13}}>{col.title.startsWith('✓') ? 'None detected' : '🎉 No gaps!'}</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA row */}
            <div style={{display:'flex', gap:12, flexWrap:'wrap', marginBottom:40}}>
              <Link href={`/roadmap?sector=${encodeURIComponent(sector)}`} className="btn btn-primary">View Learning Roadmap →</Link>
              <Link href="/progress" className="btn btn-ghost">Track Progress</Link>
              <button onClick={reset} className="btn btn-ghost">← Analyze Again</button>
            </div>

            {/* Recommended courses */}
            {results.recommendedCourses?.length > 0 && (
              <>
                <h2 style={{fontSize:'clamp(1.2rem,2vw,1.6rem)',fontWeight:900,color:'#fff',marginBottom:20}}>
                  📚 Recommended Courses
                </h2>
                <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16}}>
                  {results.recommendedCourses.map((c,i)=>(
                    <div key={i} className="card card-hover" style={{padding:20,display:'flex',flexDirection:'column',gap:12}}>
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                        <span className="badge badge-violet" style={{fontSize:10}}>{c.type||'Course'}</span>
                        <span style={{fontSize:13,color:'#FCD34D',fontWeight:700}}>⭐ {c.rating}</span>
                      </div>
                      <div>
                        <h4 style={{fontSize:14,fontWeight:700,color:'#fff',lineHeight:1.4,marginBottom:4}}>{c.title}</h4>
                        <p style={{fontSize:12,color:'#475569'}}>{c.provider}</p>
                      </div>
                      <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                        {(c.skills||[]).slice(0,3).map(s=>(
                          <span key={s} style={{fontSize:11,padding:'3px 10px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:100,color:'#64748B'}}>{s}</span>
                        ))}
                      </div>
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:12,borderTop:'1px solid rgba(255,255,255,0.06)',marginTop:'auto'}}>
                        <span style={{fontFamily:'Bricolage Grotesque,serif',fontWeight:900,color:'#60A5FA',fontSize:14}}>
                          {c.price===0?'🆓 Free':`$${c.price}`}
                        </span>
                        <span style={{fontSize:12,color:'#475569'}}>{c.duration}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
