'use client';

export default function SkillTag({ skill, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-full border transition-all duration-150 cursor-pointer select-none ${
        active
          ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white border-blue-500 font-semibold shadow-md shadow-blue-500/20'
          : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:border-blue-500/40 hover:text-blue-400 hover:bg-blue-500/5'
      }`}
    >
      {active && <span className="text-xs">✓</span>}
      {skill}
    </button>
  );
}
