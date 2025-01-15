'use client';
import { useState, useEffect } from 'react';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function LivePage() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/fetch/status')
      .then(r => r.json())
      .then(d => { setStatus(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <div className="hero-gradient border-b border-white/[0.06] px-5 pt-10 pb-10">
        <div className="max-w-[1100px] mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-red-500/10 text-red-400 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" /> Live Feed
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2">Live Market Data</h1>
          <p className="text-slate-400 max-w-[500px]">Real-time skill demand data from job market APIs.</p>
        </div>
      </div>
      
    </>
  );
}
