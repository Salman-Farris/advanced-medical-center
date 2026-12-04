export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl';
  return (
    <div className={`${alignment} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full bg-clinic-green-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-clinic-green-700 ring-1 ring-clinic-green-600/15">
          <span className="h-1.5 w-1.5 rounded-full bg-clinic-green-500" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-clinic-green-950 sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
