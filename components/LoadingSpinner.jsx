export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-5 h-5 border-2 border-white/10 border-t-blue-400 rounded-full animate-spin shrink-0" />
      <span className="text-slate-500 text-sm">{text}</span>
    </div>
  );
}
