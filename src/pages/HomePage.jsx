import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ButtonLink } from '../components/common/ButtonLink';
import { IconRenderer } from '../components/common/IconRenderer';
import { SectionHeading } from '../components/common/SectionHeading';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  DEPARTMENTS,
  SERVICES,
  WHY_CHOOSE_US,
} from '../data/clinicData';

export function HomePage() {
  return (
    <div>
      {/* HERO SECTION WITH FULL-BLEED FACILITY BACKGROUND */}
      <section className="relative min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-clinic-green-950 text-white">
        {/* Background Facility Photo */}
        <img
          src={CLINIC_IMAGES.clinicExterior}
          alt="Exterior view of the medical centre facility in Tamale Sanzirigu, Ghana"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Directional Contrast Overlays */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-clinic-green-950/92 via-clinic-green-950/78 to-clinic-green-950/35 lg:via-clinic-green-950/72 lg:to-clinic-green-950/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-clinic-green-950/80 via-transparent to-clinic-green-950/30"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            {/* Hero Text Content */}
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md ring-1 ring-white/25">
                <MapPin className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>Serving Sanzirigu, Tamale & Northern Ghana</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
                Welcome to{' '}
                <span className="text-emerald-300">Advanced Medical Center</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/95 sm:text-lg">
                Compassionate, patient-centered medical care in the heart of{' '}
                <strong className="font-semibold text-white">Tamale Sanzirigu</strong>. From
                general consultations and maternal care to pediatrics, on-site diagnostics,
                pharmacy, and urgent stabilization, our team puts your family’s health first.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <ButtonLink to="/appointments" variant="green" className="px-6 py-3.5 text-base">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </ButtonLink>
                <ButtonLink
                  to="/departments"
                  variant="outlineLight"
                  className="px-6 py-3.5 text-base"
                >
                  <span>Explore Departments</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>

              {/* Trust Highlights */}
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/20 pt-6">
                <div>
                  <p className="font-display text-xl font-bold text-white sm:text-2xl">6 Units</p>
                  <p className="mt-0.5 text-xs text-emerald-100/85">Core Medical Departments</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-emerald-300 sm:text-2xl">
                    On-Site
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-100/85">Laboratory & Pharmacy</p>
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white sm:text-2xl">24/7</p>
                  <p className="mt-0.5 text-xs text-emerald-100/85">Emergency Triage Focus</p>
                </div>
              </div>
            </div>

            {/* Bottom-right Quick Emergency & Directions Glass Card */}
            <div className="lg:col-span-5 animate-fade-up-delay-1">
              <div className="rounded-2xl border border-white/20 bg-clinic-green-950/75 p-5 shadow-xl backdrop-blur-md">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                      <PhoneCall className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        Emergency Contact Desk
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        {CLINIC_INFO.emergencyPhonePlaceholder}
                      </p>
                      <p className="mt-1 text-xs text-emerald-100/80">
                        {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-clinic-green-950 transition-colors hover:bg-emerald-50"
                  >
                    <span>Directions & Hours</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK EMERGENCY & CONTACT RIBBON */}
      <section aria-label="Emergency and quick contact details" className="bg-clinic-green-900 text-white border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-emerald-200">
                Emergency Line
              </h2>
              <p className="mt-1 text-sm font-semibold text-white">
                {CLINIC_INFO.emergencyPhonePlaceholder}
              </p>
              <p className="mt-0.5 text-xs text-emerald-100/80">
                Immediate urgent triage at Sanzirigu, Tamale.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-emerald-200">
                Clinic Hours
              </h2>
              <p className="mt-1 text-sm font-semibold text-white">
                Mon–Fri: [Placeholder: 7:30 AM – 8:00 PM]
              </p>
              <p className="mt-0.5 text-xs text-emerald-100/80">
                Emergency Care available 24/7 [Confirm Hours].
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <ButtonLink
              href={`https://wa.me/${CLINIC_INFO.whatsappNumberRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="green"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Clinic</span>
            </ButtonLink>
            <ButtonLink to="/appointments" variant="outlineLight">
              <span>Request Visit</span>
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* OUR SERVICES OVERVIEW */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Services Overview"
              title="Comprehensive Clinical Care for Every Stage of Life"
              description="Integrated medical consultations, laboratory investigations, maternity and child health, pharmacy dispensing, and emergency stabilization."
            />
            <ButtonLink to="/services" variant="secondary" className="self-start">
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-clinic-green-900/5"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-clinic-green-50 text-clinic-green-900 transition-colors group-hover:bg-clinic-green-900 group-hover:text-white">
                    <IconRenderer name={service.iconName} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-clinic-green-950">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold text-clinic-green-700">
                    {service.department}
                  </span>
                  <Link
                    to={`/appointments?department=${encodeURIComponent(service.department)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-clinic-green-900 hover:text-clinic-green-700"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="bg-clinic-green-50/70 py-16 sm:py-22 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-lg ring-1 ring-slate-200/80">
                <img
                  src={CLINIC_IMAGES.clinicInterior}
                  alt="Clean, bright modern interior corridor and reception area at Advanced Medical Center with doctor and nurse reviewing digital patient notes"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between px-3 pb-2 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-clinic-green-950">
                    <ShieldCheck className="h-4 w-4 text-clinic-green-600" aria-hidden="true" />
                    Patient-Centered Clinical Standards
                  </span>
                  <span>Sanzirigu, Tamale</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Trusted Healthcare Built Around Clarity, Dignity & Safety"
                description="At Advanced Medical Center, we pair attentive clinical judgment with clean, modern diagnostics so patients receive timely, respectful treatment close to home."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {WHY_CHOOSE_US.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-clinic-green-600"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-base font-bold text-clinic-green-950">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/about" variant="primary">
                  <span>Learn About Our Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/doctors" variant="secondary">
                  <span>Meet Our Clinicians</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS QUICK OVERVIEW */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Medical Departments"
            title="Specialized Units Working Together"
            description="Seamless coordination across six essential hospital departments in Tamale Sanzirigu."
          />

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => {
              const isGreen = dept.accent === 'green';
              return (
                <Link
                  key={dept.id}
                  to={`/departments#${dept.id}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:border-emerald-300 hover:bg-clinic-green-50/40 hover:shadow-md"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                      isGreen
                        ? 'bg-clinic-green-50 text-clinic-green-600'
                        : 'bg-clinic-green-50 text-clinic-green-900'
                    }`}
                  >
                    <IconRenderer name={dept.iconName} className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-clinic-green-950 group-hover:text-clinic-green-900">
                      {dept.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 line-clamp-2">{dept.shortDesc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL APPOINTMENT CTA BANNER */}
      <section className="pb-16 sm:pb-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-clinic-green-950 via-clinic-green-900 to-clinic-green-700 px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-200">
                  Schedule Your Care
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  Ready to Book a Consultation at Advanced Medical Center?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-emerald-100 sm:text-base">
                  Submit an online appointment request in under two minutes or contact our Tamale
                  Sanzirigu reception desk for urgent assistance.
                </p>
              </div>
              <div className="flex flex-wrap gap-3.5 shrink-0">
                <ButtonLink to="/appointments" variant="green" className="px-6 py-3.5 text-base">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Book Appointment</span>
                </ButtonLink>
                <ButtonLink to="/contact" variant="outlineLight" className="px-6 py-3.5 text-base">
                  <span>Contact Clinic</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
