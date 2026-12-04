import { Clock, MapPin, MessageCircle, PhoneCall, ShieldAlert } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { AppointmentForm } from '../components/appointments/AppointmentForm';
import { PageHeader } from '../components/common/PageHeader';
import { PlaceholderNotice } from '../components/common/PlaceholderNotice';
import { CLINIC_INFO, OPENING_HOURS } from '../data/clinicData';

export function AppointmentsPage() {
  const { search } = useLocation();
  return (
    <div>
      <PageHeader
        eyebrow="Patient Scheduling"
        title="Book an Appointment"
        description="Request an outpatient consultation, antenatal checkup, child health visit, or diagnostic appointment at Advanced Medical Center, Tamale Sanzirigu."
        breadcrumbCurrent="Appointments"
      />

      <section className="py-12 sm:py-16 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Appointment Request Form */}
            <div className="lg:col-span-8">
              <AppointmentForm key={search} />
            </div>

            {/* Helpful Info Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              {/* Emergency Notice */}
              <div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-6">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-base font-bold text-rose-950">
                      Need Urgent Emergency Care?
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-rose-900/85">
                      Do not wait for an appointment confirmation if you are experiencing chest pain,
                      severe bleeding, breathing difficulty, or high fever. Proceed directly to our
                      Emergency Care unit.
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-xs font-bold text-rose-900">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      <span>{CLINIC_INFO.emergencyPhonePlaceholder}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-5 w-5 text-clinic-green-900" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-clinic-green-950">
                    Clinic Hours
                  </h2>
                </div>
                <ul className="mt-4 divide-y divide-slate-100 text-sm">
                  {OPENING_HOURS.map((item) => (
                    <li key={item.day} className="py-2.5 first:pt-0 last:pb-0">
                      <p className="font-semibold text-slate-900">{item.day}</p>
                      <p
                        className={`text-xs mt-0.5 ${
                          item.highlight
                            ? 'font-semibold text-clinic-green-700'
                            : 'text-slate-600'
                        }`}
                      >
                        {item.hours}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Location & WhatsApp */}
              <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs space-y-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-clinic-green-600" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-base font-bold text-clinic-green-950">
                      Clinic Location
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${CLINIC_INFO.whatsappNumberRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-clinic-green-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-clinic-green-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Message on WhatsApp (Placeholder)</span>
                </a>
              </div>

              <PlaceholderNotice
                title="Demo Booking Notice"
                message="Phone numbers, WhatsApp links, and hours shown here are placeholders until connected to Advanced Medical Center’s verified reception desk."
              />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
