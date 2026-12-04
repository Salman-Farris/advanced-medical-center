import { Award, CheckCircle2, Compass, Eye, ShieldCheck } from 'lucide-react';
import { ButtonLink } from '../components/common/ButtonLink';
import { IconRenderer } from '../components/common/IconRenderer';
import { PageHeader } from '../components/common/PageHeader';
import { PlaceholderNotice } from '../components/common/PlaceholderNotice';
import { SectionHeading } from '../components/common/SectionHeading';
import { CLINIC_IMAGES, CLINIC_INFO, CORE_VALUES } from '../data/clinicData';

const QUALITY_PILLARS = [
  'Strict infection prevention, instrument sterilization, and clinical hygiene protocols',
  'Evidence-based medical guidelines across General Medicine, Pediatrics, and Maternity',
  'Accurate on-site laboratory quality assurance and safe prescription verification',
  'Respectful patient privacy, informed consent, and clear follow-up care instructions',
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Advanced Medical Center"
        title="Compassionate Healthcare Rooted in Tamale Sanzirigu"
        description="Committed to accessible, modern, and trustworthy clinical care for individuals and families across Sanzirigu, Tamale, and the Northern Region of Ghana."
        breadcrumbCurrent="About Us"
      />

      {/* Clinic History */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Clinic History"
                title="Established to Serve Our Growing Community"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  <strong className="font-semibold text-clinic-green-950">
                    Advanced Medical Center
                  </strong>{' '}
                  is located in <strong className="font-semibold text-clinic-green-950">Sanzirigu, Tamale</strong>,
                  established to bridge the gap for timely, high-quality primary, maternal,
                  pediatric, diagnostic, and emergency care within the neighborhood.
                </p>
                <p>
                  [Placeholder History Details: Insert verified founding year, founders’ story, and
                  key facility milestones — for example, when outpatient consultations, on-site
                  laboratory diagnostics, pharmacy services, and maternity units were commissioned.]
                </p>
                <p>
                  Every day, our clinical and support teams strive to create a welcoming healthcare
                  experience where patients are heard, accurately diagnosed, and guided toward
                  lasting wellness.
                </p>
              </div>

              <PlaceholderNotice
                className="mt-6"
                title="Institutional Record Placeholder"
                message={`Founding dates, leadership names, and regulatory registration details (${CLINIC_INFO.registrationPlaceholder}) are marked as placeholders until verified clinic records are supplied.`}
              />
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-2 shadow-lg">
                <img
                  src={CLINIC_IMAGES.clinicInterior}
                  alt="Modern reception and clinical corridor inside Advanced Medical Center in Tamale Sanzirigu"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-clinic-green-50/70 py-16 sm:py-20 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Purpose & Direction"
            title="Our Mission & Vision"
            description="Guiding every clinical decision, patient interaction, and community health initiative."
          />

          <div className="mt-11 grid gap-8 md:grid-cols-2">
            <article className="rounded-3xl border border-emerald-200/80 bg-white p-8 shadow-xs">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-clinic-green-900 text-white">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-clinic-green-950">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Cultivate healthcare rooted in compassion, stewardship, and excellence.
              </p>
            </article>

            <article className="rounded-3xl border border-emerald-200/80 bg-white p-8 shadow-xs">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-clinic-green-600 text-white">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-clinic-green-950">
                Our Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Exceptional care that enhance the well-being of our communities.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Core Values"
            title="Principles That Define Our Care"
          />

          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => (
              <article
                key={val.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-clinic-green-50 text-clinic-green-600">
                  <IconRenderer name={val.iconName} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-clinic-green-950">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment to Quality Healthcare */}
      <section className="bg-clinic-green-950 py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quality Assurance</span>
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                Our Commitment to Quality Healthcare
              </h2>
              <p className="mt-4 text-base leading-relaxed text-emerald-100">
                Quality healthcare goes beyond treating symptoms. It requires disciplined hygiene,
                reliable diagnostics, verified medicines, continuous staff learning, and transparent
                communication with patients and families.
              </p>

              <ul className="mt-7 space-y-3.5">
                {QUALITY_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-3 text-sm sm:text-base text-emerald-50">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <ButtonLink to="/appointments" variant="green">
                  <span>Book a Consultation</span>
                </ButtonLink>
                <ButtonLink to="/departments" variant="outlineLight">
                  <span>Explore Our Departments</span>
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/5 p-7 backdrop-blur-xs">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-8 w-8 text-emerald-400" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Patient Safety Pledge
                    </h3>
                    <p className="text-xs text-emerald-200">Advanced Medical Center • Tamale</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-emerald-100/90">
                  We encourage every patient to ask questions about their diagnosis, laboratory
                  results, and medications. Safe healthcare is a partnership built on trust.
                </p>
                <div className="mt-5 rounded-2xl bg-white/10 p-4 text-xs text-emerald-100">
                  <p className="font-semibold text-emerald-300">Facility Accreditation Status</p>
                  <p className="mt-1">{CLINIC_INFO.registrationPlaceholder}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
