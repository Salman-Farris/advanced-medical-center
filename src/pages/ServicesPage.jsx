import { ArrowRight, CalendarCheck, CheckCircle2, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/common/ButtonLink';
import { IconRenderer } from '../components/common/IconRenderer';
import { PageHeader } from '../components/common/PageHeader';
import { SectionHeading } from '../components/common/SectionHeading';
import { CLINIC_IMAGES, SERVICES } from '../data/clinicData';

export function ServicesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Patient Care Pathways"
        title="Our Medical Services"
        description="End-to-end clinical care in Tamale Sanzirigu — from primary consultations and diagnostic investigations to maternal, pediatric, pharmacy, and emergency care."
        breadcrumbCurrent="Services"
      />

      {/* Services Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all hover:border-emerald-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-clinic-green-50 text-clinic-green-900">
                      <IconRenderer name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-clinic-green-50 px-3 py-1 text-xs font-semibold text-clinic-green-700">
                      {service.department}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-clinic-green-950">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {service.details.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-clinic-green-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-2.5 rounded-2xl bg-clinic-green-50/70 p-3.5 text-xs text-clinic-green-950">
                    <ClipboardList
                      className="mt-0.5 h-4 w-4 shrink-0 text-clinic-green-700"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold">Patient Tip:</strong> {service.preparation}
                    </span>
                  </div>

                  <Link
                    to={`/appointments?department=${encodeURIComponent(service.department)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-clinic-green-900 hover:text-clinic-green-700"
                  >
                    <span>Request Appointment for {service.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Family Care Highlight */}
      <section className="bg-clinic-green-50/70 py-14 sm:py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-lg ring-1 ring-slate-200/80">
                <img
                  src={CLINIC_IMAGES.pediatricCare}
                  alt="Pediatrician gently examining a happy child with their mother in a bright clinic room"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Maternal & Child Focus"
                title="Gentle, Family-Centered Care from Pregnancy Through Childhood"
                description="Our maternal and pediatric pathways prioritize reassurance, clear health education, and coordinated diagnostic and pharmacy support so families feel supported on every visit."
              />
              <div className="mt-7 flex flex-wrap gap-3.5">
                <ButtonLink to="/appointments" variant="primary">
                  <CalendarCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  <span>Book Family Visit</span>
                </ButtonLink>
                <ButtonLink to="/departments" variant="secondary">
                  <span>Explore All Departments</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
