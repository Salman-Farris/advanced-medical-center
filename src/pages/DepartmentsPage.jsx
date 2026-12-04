import { ArrowRight, CalendarCheck, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IconRenderer } from '../components/common/IconRenderer';
import { PageHeader } from '../components/common/PageHeader';
import { PlaceholderNotice } from '../components/common/PlaceholderNotice';
import { DEPARTMENTS } from '../data/clinicData';

export function DepartmentsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Clinical Units"
        title="Medical Departments"
        description="Six coordinated departments working together under one roof in Tamale Sanzirigu to deliver thorough, timely patient care."
        breadcrumbCurrent="Departments"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Quick Department Jump Bar */}
          <nav
            aria-label="Jump to medical department"
            className="flex flex-wrap items-center gap-2.5 pb-8 border-b border-slate-200"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
              Departments:
            </span>
            {DEPARTMENTS.map((dept) => (
              <a
                key={dept.id}
                href={`#${dept.id}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-clinic-green-50/50 px-3.5 py-1.5 text-xs font-semibold text-clinic-green-900 transition-colors hover:border-clinic-green-700 hover:bg-clinic-green-900 hover:text-white"
              >
                <IconRenderer name={dept.iconName} className="h-3.5 w-3.5" />
                <span>{dept.name}</span>
              </a>
            ))}
          </nav>

          <PlaceholderNotice
            className="mt-8"
            title="Department Schedules Notice"
            message="Operating hours shown on department cards are placeholders and should be confirmed with clinic administration."
          />

          <div className="mt-10 space-y-8">
            {DEPARTMENTS.map((dept) => {
              const isGreen = dept.accent === 'green';
              return (
                <article
                  key={dept.id}
                  id={dept.id}
                  className="scroll-mt-32 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="grid lg:grid-cols-12">
                    <div className="p-6 sm:p-8 lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-3">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                            isGreen
                              ? 'bg-clinic-green-50 text-clinic-green-600'
                              : 'bg-clinic-green-50 text-clinic-green-900'
                          }`}
                        >
                          <IconRenderer name={dept.iconName} className="h-6 w-6" />
                        </div>
                        <div>
                          <h2 className="font-display text-2xl font-bold text-clinic-green-950">
                            {dept.name}
                          </h2>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <Clock className="h-3.5 w-3.5 text-clinic-green-600" aria-hidden="true" />
                            <span>{dept.schedulePlaceholder}</span>
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 text-base leading-relaxed text-slate-600">
                        {dept.fullDesc}
                      </p>

                      <div className="mt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-clinic-green-900">
                          Key Areas of Care
                        </h3>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {dept.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-clinic-green-600"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Side Visual / Booking Panel */}
                    <div
                      className={`flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-100 p-6 sm:p-8 lg:col-span-4 ${
                        isGreen ? 'bg-clinic-green-50/50' : 'bg-clinic-green-50/50'
                      }`}
                    >
                      {dept.image ? (
                        <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                          <img
                            src={dept.image}
                            alt={dept.imageAlt}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="mb-5 flex flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-white/80 p-6 text-center">
                          <IconRenderer
                            name={dept.iconName}
                            className={`h-10 w-10 ${
                              isGreen ? 'text-clinic-green-600' : 'text-clinic-green-900'
                            }`}
                          />
                          <p className="mt-2.5 text-xs font-semibold text-clinic-green-950">
                            {dept.name} Unit
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Tamale Sanzirigu Clinical Wing
                          </p>
                        </div>
                      )}

                      <div className="space-y-3">
                        <Link
                          to={`/appointments?department=${encodeURIComponent(dept.name)}`}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-clinic-green-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-clinic-green-700"
                        >
                          <CalendarCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                          <span>Book in {dept.name}</span>
                        </Link>
                        <Link
                          to={`/doctors?department=${encodeURIComponent(dept.name)}`}
                          className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-clinic-green-900 ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
                        >
                          <span>View Department Clinicians</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
