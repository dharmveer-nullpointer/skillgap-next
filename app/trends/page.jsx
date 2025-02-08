'use client';
import { useState, useEffect } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function TrendsPage() {
  const [sector, setSector] = useState('AI/ML');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/analysis/trends/${encodeURIComponent(sector)}`)
      .then(r=>r.json()).then(d=>{if(d.success)setData(d.data);setLoading(false);}).catch(()=>setLoading(false));
  }, [sector]);

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-green" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#34D399',display:'inline-block'}}/>
            Market Intelligence
          </span>
          <h1 style={{fontSize:'clamp(1.8rem,3.5vw,2.8rem)',fontWeight:900,color:'#fff',marginBottom:10}}>Market Trends</h1>
          <p style={{color:'#64748B',fontSize:15}}>Sector-wise skill demand, supply gap, and live job data.</p>
        </div>
      </div>

      <div className="container" style={{paddingTop:40,paddingBottom:80}}>
        <select className="input" style={{maxWidth:260,marginBottom:36}} value={sector} onChange={e=>setSector(e.target.value)}>
          {['AI/ML','Cybersecurity','Data Science','Green Energy','Cloud','Web Dev'].map(s=><option key={s} value={s}>{s}</option>)}
        </select>

        {loading ? <LoadingSpinner text="Loading trends…"/> : data ? (
          <>
            <h2 style={{fontSize:'clamp(1.1rem,2vw,1.4rem)',fontWeight:900,color:'#fff',marginBottom:20}}>Skills in {sector}</h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:16,marginBottom:48}}>
              {data.skills.map(s=>(
                <div key={s._id} className="card card-hover" style={{padding:20}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14}}>
                    <h4 style={{fontWeight:700,color:'#fff',fontSize:14,lineHeight:1.3}}>{s.name}</h4>
                    {s.trending&&<span className="badge badge-amber" style={{fontSize:10,flexShrink:0}}>🔥 Hot</span>}
                  </div>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
                    {[
                      {v:s.demandScore, l:'Demand', c:'#60A5FA'},
                      {v:s.supplyScore, l:'Supply',  c:'#34D399'},
                      {v:`+${s.growthRate}%`, l:'Growth', c:'#C4B5FD'},
                      {v:`+${s.avgSalaryBoost}%`, l:'Salary',  c:'#FCD34D'},
                    ].map(x=>(
                      <div key={x.l} style={{background:'rgba(255,255,255,0.02)',borderRadius:8,padding:'10px 12px'}}>
                        <div style={{fontFamily:'Bricolage Grotesque,serif',fontSize:20,fontWeight:900,color:x.c}}>{x.v}</div>
                        <div style={{fontSize:10,textTransform:'uppercase',letterSpacing:'0.08em',color:'#475569',fontWeight:600,marginTop:2}}>{x.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {data.jobs.length>0 && (
              <>
                <h2 style={{fontSize:'clamp(1.1rem,2vw,1.4rem)',fontWeight:900,color:'#fff',marginBottom:20}}>Live Job Openings</h2>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))',gap:16}}>
                  {data.jobs.map(j=>(
                    <div key={j._id} className="card" style={{padding:20}}>
                      <h4 style={{color:'#fff',fontWeight:700,fontSize:15,marginBottom:4}}>{j.title}</h4>
                      <p style={{color:'#64748B',fontSize:13,marginBottom:12}}>{j.company} · {j.location}</p>
                      <div style={{display:'flex',flexWrap:'wrap',gap:6,marginBottom:14}}>
                        {j.requiredSkills.map(s=><span key={s} className="badge badge-blue" style={{fontSize:10}}>{s}</span>)}
                      </div>
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:12,borderTop:'1px solid rgba(255,255,255,0.06)'}}>
                        <span style={{fontFamily:'Bricolage Grotesque,serif',fontWeight:900,color:'#34D399',fontSize:15}}>${j.avgSalary?.toLocaleString()}</span>
                        <span style={{fontSize:12,color:'#475569'}}>{j.openings} openings · {j.experience}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        ) : <p style={{color:'#475569'}}>No data — run the seed script.</p>}
      </div>
    </>
  );
}
