import { Info } from 'lucide-react';

export function PlaceholderNotice({
  title = 'Placeholder Information Notice',
  message,
  className = '',
}) {
  return (
    <aside
      role="note"
      aria-label={title}
      className={`flex items-start gap-3 rounded-2xl border border-emerald-200 bg-clinic-green-50/90 px-4 py-3.5 text-sm text-clinic-green-950 ${className}`}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-clinic-green-900" aria-hidden="true" />
      <div>
        <p className="font-semibold text-clinic-green-900">{title}</p>
        <p className="mt-0.5 text-slate-700 leading-relaxed">{message}</p>
      </div>
    </aside>
  );
}
