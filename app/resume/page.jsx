'use client';
import { useState, useRef } from 'react';
import ScoreRing from '@/components/ScoreRing';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ResumePage() {
  const [file, setFile] = useState(null);
  const [drag, setDrag] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const ref = useRef(null);

  const upload = async () => {
    if (!file) { setError('Please select a file.'); return; }
    setError(''); setLoading(true);
    const fd = new FormData();
    fd.append('resume', file);
    try {
      const res = await fetch('/api/resume/analyze',{method:'POST',body:fd});
      const d = await res.json();
      setLoading(false);
      if(d.success) setResults(d.data); else setError(d.error||'Analysis failed.');
    } catch { setLoading(false); setError('Upload failed.'); }
  };

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-pink" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#F9A8D4',display:'inline-block'}}/>
            AI‑Powered
          </span>
          <h1 style={{fontSize:'clamp(1.8rem,3.5vw,2.8rem)',fontWeight:900,color:'#fff',marginBottom:10}}>Resume Analyzer</h1>
          <p style={{color:'#64748B',fontSize:15}}>Upload your resume and get instant skill gap analysis powered by AI.</p>
        </div>
      </div>

      <div className="container" style={{paddingTop:40,paddingBottom:80}}>
        <div style={{maxWidth:720,margin:'0 auto'}}>
          {!results ? (
            <>
              {/* Drop zone */}
              <div
                onClick={()=>ref.current?.click()}
                onDragOver={e=>{e.preventDefault();setDrag(true);}}
                onDragLeave={()=>setDrag(false)}
                onDrop={e=>{e.preventDefault();setDrag(false);setFile(e.dataTransfer.files[0]);}}
                className="card-gradient-border"
                style={{
                  padding:60, textAlign:'center', cursor:'pointer',
                  borderRadius:16, marginBottom:20,
                  background: drag?'rgba(59,130,246,0.06)':'rgba(255,255,255,0.02)',
                  transition:'background 0.2s',
                }}>
                <input ref={ref} type="file" accept=".pdf,.doc,.docx,.txt" style={{display:'none'}} onChange={e=>setFile(e.target.files[0])}/>
                <div style={{fontSize:56,marginBottom:16}}>{file?'✅':'📄'}</div>
                <h3 style={{fontSize:18,fontWeight:700,color:'#fff',marginBottom:8}}>
                  {file ? file.name : 'Drop your resume here or click to browse'}
                </h3>
                <p style={{fontSize:13,color:'#475569'}}>Supports PDF, DOCX, TXT · Max 5 MB</p>
              </div>

              <button onClick={upload} disabled={loading||!file} className="btn btn-primary" style={{width:'100%',padding:'14px',fontSize:15,justifyContent:'center'}}>
                {loading ? (
                  <div style={{display:'flex',alignItems:'center',gap:10,justifyContent:'center'}}>
                    <div className="spinner"/>
                    Analyzing…
                  </div>
                ) : 'Analyze Resume →'}
              </button>
              {error&&<div style={{marginTop:12,padding:'12px 16px',background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',borderRadius:10,color:'#FCA5A5',fontSize:13}}>⚠️ {error}</div>}
            </>
          ) : (
            <div className="fade-up">
              {/* Score */}
              <div className="card-gradient-border" style={{padding:32,marginBottom:24,display:'grid',gridTemplateColumns:'auto 1fr',gap:32,alignItems:'center'}}>
                <ScoreRing score={results.gapAnalysis.readinessScore} size={140}/>
                <div>
                  <span className={`badge ${results.gapAnalysis.readinessScore>=70?'badge-green':results.gapAnalysis.readinessScore>=40?'badge-amber':'badge-red'}`} style={{marginBottom:10}}>
                    {results.gapAnalysis.verdict}
                  </span>
                  <h2 style={{fontSize:'clamp(1.3rem,2vw,1.8rem)',fontWeight:900,color:'#fff',marginBottom:6}}>{results.extractedName}</h2>
                  <p style={{fontSize:13,color:'#64748B'}}>Best match: <strong style={{color:'#60A5FA'}}>{results.topSector}</strong> · {results.totalWordsScanned} words scanned</p>
                </div>
              </div>

              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:16,marginBottom:24}}>
                {[
                  {title:'✓ Strong Skills', items:results.gapAnalysis.strongSkills, cls:'badge-green'},
                  {title:'✗ Missing Skills', items:results.gapAnalysis.missingSkills,cls:'badge-red'},
                ].map(col=>(
                  <div key={col.title} className="card" style={{padding:20}}>
                    <h3 style={{fontSize:13,fontWeight:700,color:'#fff',marginBottom:12}}>{col.title}</h3>
                    <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                      {col.items.length?col.items.map(s=><span key={s} className={`badge ${col.cls}`}>{s}</span>)
                        :<span style={{color:'#475569',fontSize:13}}>{col.title.startsWith('✓')?'None detected':'🎉 No gaps!'}</span>}
                    </div>
                  </div>
                ))}
              </div>

              {results.recommendedCourses?.length>0&&(
                <>
                  <h3 style={{fontSize:'1.2rem',fontWeight:900,color:'#fff',marginBottom:16}}>📚 Recommended Courses</h3>
                  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:16,marginBottom:24}}>
                    {results.recommendedCourses.map((c,i)=>(
                      <div key={i} className="card card-hover" style={{padding:20}}>
                        <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
                          <span className="badge badge-violet" style={{fontSize:10}}>{c.type}</span>
                          <span style={{fontSize:12,color:'#FCD34D',fontWeight:700}}>⭐ {c.rating}</span>
                        </div>
                        <h4 style={{fontSize:14,fontWeight:700,color:'#fff',lineHeight:1.3,marginBottom:4}}>{c.title}</h4>
                        <p style={{fontSize:12,color:'#475569'}}>{c.provider}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}
              <button onClick={()=>{setResults(null);setFile(null);}} className="btn btn-ghost">← Upload Another Resume</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
