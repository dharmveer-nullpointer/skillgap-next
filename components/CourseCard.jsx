export default function CourseCard({ course }) {
  const c = course;
  return (
    <div className="group bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 transition-all duration-300 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400">
          {c.type || 'Course'}
        </span>
        <span className="text-sm font-bold text-amber-400">⭐ {c.rating || 4.5}</span>
      </div>
      <div>
        <h4 className="font-serif font-bold text-[0.95rem] text-white leading-snug mb-1">{c.title}</h4>
        <p className="text-slate-500 text-xs">{c.provider}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(c.skills || []).slice(0, 3).map(sk => (
          <span key={sk} className="bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 text-[0.68rem] text-slate-400 rounded-full">
            {sk}
          </span>
        ))}
      </div>
      <div className="flex justify-between items-center pt-3 border-t border-white/[0.06] mt-auto">
        <span className="font-serif font-black text-blue-400">
          {c.price === 0 ? '🆓 Free' : `$${c.price}`}
        </span>
        <span className="text-slate-500 text-xs">{c.duration || ''}</span>
      </div>
    </div>
  );
}
