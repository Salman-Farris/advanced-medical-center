import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PageHeader({ eyebrow, title, description, breadcrumbCurrent }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-clinic-green-950 via-clinic-green-900 to-clinic-green-700 py-14 sm:py-18 text-white">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-emerald-200">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-emerald-300/70" aria-hidden="true" />
          <span className="text-white" aria-current="page">
            {breadcrumbCurrent || title}
          </span>
        </nav>

        <div className="max-w-3xl animate-fade-up">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-emerald-100 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
