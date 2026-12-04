import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, PhoneCall } from 'lucide-react';
import { ButtonLink } from '../components/common/ButtonLink';
import { PageHeader } from '../components/common/PageHeader';
import { PlaceholderNotice } from '../components/common/PlaceholderNotice';
import { CLINIC_INFO, OPENING_HOURS } from '../data/clinicData';

export function ContactPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact & Location"
        description="Visit Advanced Medical Center in Sanzirigu, Tamale, Ghana, or reach our reception and WhatsApp desks for enquiries and directions."
        breadcrumbCurrent="Contact Us"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PlaceholderNotice
            className="mb-10"
            title="Contact Details Are Labelled Placeholders"
            message="The clinic’s location in Tamale Sanzirigu, Ghana is reflected below, while phone numbers, email address, WhatsApp number, digital address, and exact opening hours are clearly marked placeholders pending verification from clinic management."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact Cards */}
            <div className="space-y-6 lg:col-span-5">
              {/* Address */}
              <div className="rounded-3xl border border-slate-200/90 bg-clinic-green-50/50 p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clinic-green-900 text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-clinic-green-950">
                      Clinic Address in Ghana
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-slate-800">
                      {CLINIC_INFO.name}
                    </p>
                    <p className="text-sm text-slate-600">
                      {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {CLINIC_INFO.digitalAddressPlaceholder}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{CLINIC_INFO.landmarkPlaceholder}</p>
                  </div>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clinic-green-50 text-clinic-green-600">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-clinic-green-950">
                      Phone Numbers
                    </h2>
                    <p className="mt-1 text-sm text-slate-700">
                      {CLINIC_INFO.mainPhonePlaceholder}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-clinic-green-900">
                      <PhoneCall className="h-4 w-4 text-clinic-green-600" aria-hidden="true" />
                      <span>{CLINIC_INFO.emergencyPhonePlaceholder}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-clinic-green-50 text-clinic-green-900">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-clinic-green-950">
                      Email Address
                    </h2>
                    <p className="mt-1 text-sm text-slate-700 break-all">
                      {CLINIC_INFO.emailPlaceholder}
                    </p>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="border-t border-slate-100 pt-5">
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
                      'Hello Advanced Medical Center (Tamale Sanzirigu), I would like to make an enquiry.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-clinic-green-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-clinic-green-700"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <p className="mt-2 text-center text-xs text-slate-500">
                    {CLINIC_INFO.whatsappDisplayPlaceholder}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-clinic-green-900" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-clinic-green-950">
                    Opening Hours
                  </h2>
                </div>
                <div className="mt-4 divide-y divide-slate-100">
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.day}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{row.day}</p>
                        <p className="text-xs text-slate-500">{row.note}</p>
                      </div>
                      <p
                        className={`text-xs font-semibold tabular-nums ${
                          row.highlight ? 'text-clinic-green-700' : 'text-clinic-green-900'
                        }`}
                      >
                        {row.hours}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps Location */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="flex-1 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-clinic-green-950">
                      Google Maps Location — Sanzirigu, Tamale
                    </h2>
                    <p className="text-xs text-slate-500">
                      Centered on Sanzirigu, Tamale, Northern Region, Ghana (update pin with exact
                      verified coordinates).
                    </p>
                  </div>
                  <a
                    href={CLINIC_INFO.mapExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-clinic-green-50 px-3.5 py-2 text-xs font-semibold text-clinic-green-900 hover:bg-emerald-100"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="relative min-h-[380px] flex-1 bg-slate-100">
                  <iframe
                    title="Google Maps location for Sanzirigu, Tamale, Ghana"
                    src={CLINIC_INFO.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[380px] w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-clinic-green-950 p-6 text-white sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-lg font-bold">
                    Planning a Visit to Our Tamale Clinic?
                  </h3>
                  <p className="mt-1 text-sm text-emerald-100/85">
                    Reserve your preferred department and time slot online ahead of arrival.
                  </p>
                </div>
                <ButtonLink to="/appointments" variant="green" className="shrink-0">
                  <span>Book Appointment</span>
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
