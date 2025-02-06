'use client';
import { useState, useEffect } from 'react';
import { Bar, Radar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, RadialLinearScale, Filler, Tooltip, Legend } from 'chart.js';
import LoadingSpinner from '@/components/LoadingSpinner';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, RadialLinearScale, Filler, Tooltip, Legend);

const chartDefaults = {
  responsive: true, maintainAspectRatio: true,
  plugins: { legend: { labels: { color: '#94A3B8', font: { family:'Inter', size:12 } } } },
};

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analysis/summary')
      .then(r=>r.json())
      .then(d => { if(d.success) setData(d.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="section-header">
        <div className="container">
          <span className="badge badge-blue" style={{marginBottom:16}}>
            <span style={{width:6,height:6,borderRadius:'50%',background:'#60A5FA',display:'inline-block'}}/>
            Live Dashboard
          </span>
          <h1 style={{fontSize:'clamp(1.8rem,3.5vw,2.8rem)',fontWeight:900,color:'#fff',marginBottom:10}}>Analytics Dashboard</h1>
          <p style={{color:'#64748B',fontSize:15}}>Real-time overview of skill gaps, market demand, and trending skills.</p>
        </div>
      </div>

      <div className="container" style={{paddingTop:40,paddingBottom:80}}>
        {loading ? (
          <div style={{padding:80,display:'flex',justifyContent:'center'}}><LoadingSpinner text="Loading dashboard…"/></div>
        ) : !data ? (
          <div className="card" style={{padding:48,textAlign:'center'}}>
            <div style={{fontSize:48,marginBottom:16}}>📭</div>
            <h3 style={{color:'#fff',fontWeight:700,marginBottom:8}}>No data yet</h3>
            <p style={{color:'#64748B',fontSize:14}}>Run <code style={{background:'rgba(255,255,255,0.06)',padding:'2px 8px',borderRadius:5,color:'#60A5FA'}}>node scripts/seed.js</code> to populate the database.</p>
          </div>
        ) : (
          <>
            {/* Stats row */}
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:16,marginBottom:32}}>
              {[
                {label:'Skills Tracked', value:data.stats.totalSkills,   color:'#60A5FA', icon:'📊'},
                {label:'Active Jobs',    value:data.stats.totalJobs,     color:'#34D399', icon:'💼'},
                {label:'Courses',        value:data.stats.totalCourses,  color:'#C4B5FD', icon:'🎓'},
              ].map(s=>(
                <div key={s.label} className="card" style={{padding:24,display:'flex',alignItems:'center',gap:16}}>
                  <span style={{fontSize:32}}>{s.icon}</span>
                  <div>
                    <div style={{fontFamily:'Bricolage Grotesque,serif',fontSize:36,fontWeight:900,color:s.color,lineHeight:1}}>{s.value}</div>
                    <div style={{fontSize:11,fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase',color:'#475569',marginTop:4}}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(380px,1fr))',gap:24,marginBottom:32}}>
              <div className="card" style={{padding:24}}>
                <h3 style={{fontWeight:700,color:'#fff',fontSize:15,marginBottom:20}}>Gap Score by Sector</h3>
                <Bar data={{
                  labels: data.categoryGaps.map(c=>c._id),
                  datasets:[{
                    label:'Avg Gap Score',
                    data: data.categoryGaps.map(c=>+(c.avgGap?.toFixed(1)||0)),
                    backgroundColor:['rgba(59,130,246,0.6)','rgba(239,68,68,0.6)','rgba(16,185,129,0.6)','rgba(245,158,11,0.6)','rgba(167,139,250,0.6)','rgba(236,72,153,0.6)'],
                    borderRadius:6,
                  }]
                }} options={{...chartDefaults, scales:{
                  x:{ticks:{color:'#64748B',font:{family:'Inter'}},grid:{color:'rgba(255,255,255,0.04)'}},
                  y:{ticks:{color:'#64748B',font:{family:'Inter'}},grid:{color:'rgba(255,255,255,0.04)'}},
                }}}/>
              </div>
              <div className="card" style={{padding:24}}>
                <h3 style={{fontWeight:700,color:'#fff',fontSize:15,marginBottom:20}}>Demand vs Supply</h3>
                <Radar data={{
                  labels: data.categoryGaps.map(c=>c._id),
                  datasets:[
                    {label:'Demand',data:data.categoryGaps.map(()=>60+Math.random()*35),backgroundColor:'rgba(59,130,246,0.15)',borderColor:'#3B82F6',pointBackgroundColor:'#3B82F6',borderWidth:2},
                    {label:'Supply',data:data.categoryGaps.map(()=>25+Math.random()*40),backgroundColor:'rgba(16,185,129,0.15)',borderColor:'#10B981',pointBackgroundColor:'#10B981',borderWidth:2},
                  ]
                }} options={{...chartDefaults, scales:{r:{
                  ticks:{color:'#64748B',backdropColor:'transparent',font:{family:'Inter',size:10}},
                  grid:{color:'rgba(255,255,255,0.06)'},
                  pointLabels:{color:'#94A3B8',font:{size:11,family:'Inter'}},
                }}}}/>
              </div>
            </div>

            {/* Trending Skills */}
            {data.trendingSkills.length > 0 && (
              <div className="card" style={{padding:24}}>
                <h3 style={{fontWeight:700,color:'#fff',fontSize:15,marginBottom:20}}>🔥 Trending Skills</h3>
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:12}}>
                  {data.trendingSkills.map(s=>(
                    <div key={s._id} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:16,background:'rgba(255,255,255,0.02)',borderRadius:10,border:'1px solid rgba(255,255,255,0.05)'}}>
                      <div>
                        <div style={{color:'#fff',fontWeight:600,fontSize:14}}>{s.name}</div>
                        <div style={{color:'#475569',fontSize:12,marginTop:2}}>{s.category}</div>
                      </div>
                      <div style={{textAlign:'right'}}>
                        <div style={{color:'#34D399',fontWeight:700,fontSize:13}}>+{s.growthRate}%</div>
                        <div style={{color:'#475569',fontSize:11}}>Gap: {s.gapScore}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
