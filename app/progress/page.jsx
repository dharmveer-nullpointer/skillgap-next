'use client';
import { useState, useEffect } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useAuth } from '@/lib/AuthContext';

const SKILLS = ['Machine Learning','Cybersecurity','Data Science','Cloud','Green Energy'];

export default function ProgressPage() {
  const { user } = useAuth();
  const [skill, setSkill] = useState('Machine Learning');
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = user?._id || 'demo-user';

  const load = () => {
    setLoading(true);
    fetch(`/api/progress/${userId}/${encodeURIComponent(skill)}`)
      .then(r=>r.json()).then(d=>{if(d.success)setProgress(d.data);setLoading(false);}).catch(()=>setLoading(false));
  };

  useEffect(()=>{load();},[skill]);

  const toggle = async (topicName, subtopicName, completed) => {
    const res = await fetch(`/api/progress/${userId}/${encodeURIComponent(skill)}/toggle`,{
      method:'PUT',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({topicName,subtopicName,completed:!completed}),
    });
    const d = await res.json();
    if(d.success) setProgress(d.data.progress);
  };

  const pct = progress?.percentComplete||0;
  const barColor = pct>=70?'#10B981':pct>=40?'#F59E0B':'#EF4444';

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-green" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#34D399',display:'inline-block'}}/>
            Skill Tracker
          </span>
          <h1 style={{fontSize:'clamp(1.8rem,3.5vw,2.8rem)',fontWeight:900,color:'#fff',marginBottom:10}}>Progress Tracker</h1>
          <p style={{color:'#64748B',fontSize:15}}>Track your learning topic by topic. Check off what you've mastered.</p>
        </div>
      </div>

      <div className="container" style={{paddingTop:40,paddingBottom:80}}>
        <select className="input" style={{maxWidth:260,marginBottom:32}} value={skill} onChange={e=>setSkill(e.target.value)}>
          {SKILLS.map(s=><option key={s} value={s}>{s}</option>)}
        </select>

        {loading ? <LoadingSpinner text="Loading progress…"/> : progress ? (
          <>
            {/* Progress overview */}
            <div className="card-gradient-border" style={{padding:28,marginBottom:32}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16,flexWrap:'wrap',gap:12}}>
                <div>
                  <h2 style={{fontSize:'clamp(1.2rem,2vw,1.6rem)',fontWeight:900,color:'#fff',marginBottom:4}}>{progress.skillName}</h2>
                  <p style={{fontSize:13,color:'#475569'}}>{progress.sector} · {progress.completedTopics} of {progress.totalTopics} subtopics completed</p>
                </div>
                <div style={{fontFamily:'Bricolage Grotesque,serif',fontSize:48,fontWeight:900,color:barColor,lineHeight:1}}>
                  {pct}%
                </div>
              </div>
              <div style={{width:'100%',height:10,background:'rgba(255,255,255,0.06)',borderRadius:100,overflow:'hidden'}}>
                <div style={{width:`${pct}%`,height:'100%',background:`linear-gradient(90deg,${barColor},${barColor}bb)`,borderRadius:100,transition:'width 0.8s ease'}}/>
              </div>
            </div>

            {/* Topic list */}
            <div style={{display:'grid',gap:16}}>
              {progress.topics.map(topic=>{
                const topicDone = topic.subtopics.filter(s=>s.completed).length;
                const topicTotal = topic.subtopics.length;
                const topicPct = topicTotal>0?Math.round((topicDone/topicTotal)*100):0;
                return (
                  <div key={topic.name} className="card" style={{padding:24}}>
                    <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:16,flexWrap:'wrap'}}>
                      <div style={{
                        width:28,height:28,borderRadius:'50%',flexShrink:0,
                        display:'flex',alignItems:'center',justifyContent:'center',
                        fontSize:12,fontWeight:700,
                        background:topic.completed?'#10B981':'rgba(255,255,255,0.06)',
                        color:'#fff',
                      }}>
                        {topic.completed?'✓':Math.round(topicDone/topicTotal*100||0)+'%'}
                      </div>
                      <h3 style={{fontWeight:700,color:'#fff',fontSize:15,flex:1}}>{topic.name}</h3>
                      <span style={{fontSize:12,color:'#475569'}}>{topicDone}/{topicTotal}</span>
                    </div>
                    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:8}}>
                      {topic.subtopics.map(sub=>(
                        <button key={sub.name} onClick={()=>toggle(topic.name,sub.name,sub.completed)}
                          style={{
                            display:'flex',alignItems:'center',gap:10,padding:'10px 14px',
                            borderRadius:8,border:'none',cursor:'pointer',textAlign:'left',width:'100%',
                            background:sub.completed?'rgba(16,185,129,0.08)':'rgba(255,255,255,0.02)',
                            transition:'all 0.15s',
                          }}>
                          <div style={{
                            width:18,height:18,borderRadius:5,flexShrink:0,
                            display:'flex',alignItems:'center',justifyContent:'center',
                            background:sub.completed?'#10B981':'transparent',
                            border:sub.completed?'2px solid #10B981':'2px solid rgba(255,255,255,0.15)',
                            fontSize:11,color:'#fff',
                          }}>
                            {sub.completed&&'✓'}
                          </div>
                          <span style={{
                            fontSize:13,
                            color:sub.completed?'rgba(110,231,183,0.7)':'#94A3B8',
                            textDecoration:sub.completed?'line-through':'none',
                          }}>
                            {sub.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : <p style={{color:'#475569'}}>No progress found. Try again.</p>}
      </div>
    </>
  );
}
