'use client';
import Link from 'next/link';

export default function AnalyzePage() {
  return (
    <div className="min-h-[calc(100vh-60px)] flex items-center justify-center px-5 hero-gradient">
      <div className="text-center max-w-[600px]">
        <span className="text-6xl mb-6 block">🔍</span>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
          Skill Gap <span className="gradient-text">Analyzer</span>
        </h1>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          Our analyzer lives on the home page. Select your sector, mark your skills, and get instant results.
        </p>
        <Link href="/" className="bg-gradient-to-r from-blue-500 to-violet-500 text-white font-bold px-8 py-4 rounded-xl no-underline text-lg hover:shadow-xl hover:shadow-blue-500/25 hover:-translate-y-1 transition-all inline-flex items-center gap-2">
          Go to Analyzer →
        </Link>
      </div>
    </div>
  );
}
