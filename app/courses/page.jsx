'use client';
import { useState, useEffect } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sector, setSector] = useState('');
  const [type, setType] = useState('');

  useEffect(() => {
    const p = new URLSearchParams();
    if (sector) p.set('sector', sector);
    if (type) p.set('type', type);
    p.set('limit', '50');
    setLoading(true);
    fetch(`/api/courses?${p}`).then(r=>r.json()).then(d=>{if(d.success)setCourses(d.data);setLoading(false);}).catch(()=>setLoading(false));
  }, [sector, type]);

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-violet" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#C4B5FD',display:'inline-block'}}/>
            Course Browser
          </span>
          <h1 style={{fontSize:'clamp(1.8rem,3.5vw,2.8rem)',fontWeight:900,color:'#fff',marginBottom:10}}>Explore Courses</h1>
          <p style={{color:'#64748B',fontSize:15}}>Find certifications, bootcamps and courses to close your skill gaps.</p>
        </div>
      </div>

      <div className="container" style={{paddingTop:40,paddingBottom:80}}>
        <div style={{display:'flex',gap:12,marginBottom:32,flexWrap:'wrap'}}>
          <select className="input" style={{maxWidth:220}} value={sector} onChange={e=>setSector(e.target.value)}>
            <option value="">All Sectors</option>
            {['AI/ML','Cybersecurity','Data Science','Green Energy','Cloud','Web Dev'].map(s=><option key={s} value={s}>{s}</option>)}
          </select>
          <select className="input" style={{maxWidth:220}} value={type} onChange={e=>setType(e.target.value)}>
            <option value="">All Types</option>
            {['Course','Certification','Micro-credential','Bootcamp','Workshop'].map(t=><option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {loading ? <LoadingSpinner text="Loading courses…"/> : (
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))', gap:20}}>
            {courses.map((c,i)=>(
              <div key={i} className="card card-hover" style={{padding:22,display:'flex',flexDirection:'column',gap:12}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span className="badge badge-violet" style={{fontSize:10}}>{c.type||'Course'}</span>
                  <span style={{fontSize:13,fontWeight:700,color:'#FCD34D'}}>⭐ {c.rating}</span>
                </div>
                <div>
                  <h4 style={{fontSize:15,fontWeight:700,color:'#fff',lineHeight:1.3,marginBottom:4}}>{c.title}</h4>
                  <p style={{fontSize:12,color:'#475569'}}>{c.provider}</p>
                </div>
                <div style={{display:'flex',flexWrap:'wrap',gap:6,flex:1}}>
                  {(c.skills||[]).slice(0,3).map(s=>(
                    <span key={s} style={{fontSize:11,padding:'3px 10px',background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.07)',borderRadius:100,color:'#64748B'}}>{s}</span>
                  ))}
                </div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:12,borderTop:'1px solid rgba(255,255,255,0.06)',marginTop:'auto'}}>
                  <span style={{fontFamily:'Bricolage Grotesque,serif',fontWeight:900,color:'#60A5FA',fontSize:15}}>
                    {c.price===0?'🆓 Free':`$${c.price}`}
                  </span>
                  <span style={{fontSize:12,color:'#475569'}}>{c.difficulty} · {c.duration}</span>
                </div>
              </div>
            ))}
          </div>
        )}
        {!loading && courses.length===0 && (
          <div className="card" style={{padding:48,textAlign:'center'}}>
            <p style={{color:'#475569'}}>No courses found. Run <code style={{color:'#60A5FA'}}>node scripts/seed.js</code></p>
          </div>
        )}
      </div>
    </>
  );
}
