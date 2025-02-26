'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import LoadingSpinner from '@/components/LoadingSpinner';

const RESOURCE_COLORS = {
  Video:   {bg:'rgba(239,68,68,0.12)',   color:'#FCA5A5'},
  Article: {bg:'rgba(59,130,246,0.12)',  color:'#93C5FD'},
  Course:  {bg:'rgba(167,139,250,0.12)', color:'#C4B5FD'},
  Practice:{bg:'rgba(16,185,129,0.12)',  color:'#6EE7B7'},
  Project: {bg:'rgba(245,158,11,0.12)',  color:'#FCD34D'},
};

function RoadmapContent() {
  const sp = useSearchParams();
  const [sector, setSector] = useState(sp.get('sector') || 'AI/ML');
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/roadmap/sector/${encodeURIComponent(sector)}`)
      .then(r=>r.json()).then(d=>{setRoadmap(d.success?d.data:null);setLoading(false);}).catch(()=>setLoading(false));
  }, [sector]);

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-amber" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#FCD34D',display:'inline-block'}}/>
            Learning Path
          </span>
          <h1 style={{fontSize:'clamp(1.8rem,3.5vw,2.8rem)',fontWeight:900,color:'#fff',marginBottom:10}}>Learning Roadmap</h1>
          <p style={{color:'#64748B',fontSize:15}}>Week-by-week plan with curated resources to get you job-ready.</p>
        </div>
      </div>

      <div className="container" style={{paddingTop:40,paddingBottom:80}}>
        <select className="input" style={{maxWidth:260,marginBottom:40}} value={sector} onChange={e=>setSector(e.target.value)}>
          {['AI/ML','Cybersecurity','Data Science','Green Energy','Cloud'].map(s=><option key={s} value={s}>{s}</option>)}
        </select>

        {loading ? <LoadingSpinner text="Loading roadmap…"/> : roadmap ? (
          <div style={{maxWidth:860}}>
            {/* Header card */}
            <div className="card-gradient-border" style={{padding:28,marginBottom:40}}>
              <h2 style={{fontSize:'clamp(1.4rem,2.5vw,2rem)',fontWeight:900,color:'#fff',marginBottom:12}}>{roadmap.skillName}</h2>
              <div style={{display:'flex',flexWrap:'wrap',gap:16,color:'#64748B',fontSize:14,marginBottom:14}}>
                <span>📅 {roadmap.totalWeeks} weeks</span>
                <span>📊 {roadmap.difficulty}</span>
                <span>💼 {(roadmap.outcomeJobs||[]).join(' · ')}</span>
              </div>
              {roadmap.prerequisites?.length > 0 && (
                <div style={{display:'flex',flexWrap:'wrap',gap:8,alignItems:'center'}}>
                  <span style={{fontSize:12,color:'#475569',fontWeight:600}}>Prerequisites:</span>
                  {roadmap.prerequisites.map(p=>(
                    <span key={p} style={{fontSize:12,padding:'3px 12px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:100,color:'#94A3B8'}}>{p}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Timeline */}
            <div style={{position:'relative',paddingLeft:36}}>
              {/* Vertical line */}
              <div style={{position:'absolute',left:10,top:8,bottom:8,width:2,background:'linear-gradient(180deg,rgba(59,130,246,0.5),rgba(167,139,250,0.3),rgba(16,185,129,0.2))',borderRadius:2}}/>

              {(roadmap.steps||[]).map((step,i)=>(
                <div key={i} style={{position:'relative',marginBottom:20}}>
                  {/* Dot */}
                  <div style={{position:'absolute',left:-36+10-6,top:16,width:14,height:14,borderRadius:'50%',background:'linear-gradient(135deg,#3B82F6,#6D28D9)',border:'2px solid #080E1A',zIndex:2}}/>

                  <div className="card card-hover" style={{padding:'18px 22px'}}>
                    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:8,flexWrap:'wrap'}}>
                      <span className="badge badge-blue" style={{fontSize:10}}>Week {step.week}</span>
                      <h3 style={{fontWeight:700,color:'#fff',fontSize:15,margin:0}}>{step.title}</h3>
                    </div>
                    <p style={{color:'#64748B',fontSize:13,lineHeight:1.6,marginBottom:step.skills?.length?10:0}}>{step.description}</p>
                    {step.skills?.length > 0 && (
                      <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:step.resources?.length?10:0}}>
                        {step.skills.map(s=>(
                          <span key={s} style={{fontSize:11,padding:'3px 10px',background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:100,color:'#64748B'}}>{s}</span>
                        ))}
                      </div>
                    )}
                    {step.resources?.length > 0 && (
                      <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
                        {step.resources.map((r,ri)=>{
                          const rc = RESOURCE_COLORS[r.type]||{bg:'rgba(255,255,255,0.06)',color:'#94A3B8'};
                          return (
                            <a key={ri} href={r.url} target="_blank" rel="noopener noreferrer" style={{
                              display:'inline-flex',alignItems:'center',gap:5,
                              fontSize:12,padding:'5px 12px',borderRadius:100,
                              background:rc.bg, color:rc.color,
                              textDecoration:'none',fontWeight:600,
                            }}>
                              {r.name}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="card" style={{padding:48,textAlign:'center'}}>
            <p style={{color:'#475569'}}>No roadmap found for this sector.</p>
          </div>
        )}
      </div>
    </>
  );
}

export default function RoadmapPage() {
  return (
    <Suspense fallback={<div style={{padding:80,display:'flex',justifyContent:'center'}}><LoadingSpinner text="Loading…"/></div>}>
      <RoadmapContent/>
    </Suspense>
  );
}
