import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, DEPARTMENTS, OPENING_HOURS } from '../../data/clinicData';
import { Logo } from '../common/Logo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-clinic-green-950 text-slate-200 border-t border-clinic-green-900">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Logo inverted />
            <p className="text-sm leading-relaxed text-emerald-100/80">
              Delivering compassionate, evidence-based healthcare to families in Sanzirigu,
              Tamale, and surrounding Northern Region communities.
            </p>
            <p className="text-xs text-emerald-200/70">{CLINIC_INFO.registrationPlaceholder}</p>
            <div className="pt-1">
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappNumberRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-clinic-green-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-clinic-green-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Clinic Desk (Placeholder)</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/departments', label: 'Medical Departments' },
                { to: '/doctors', label: 'Our Doctors' },
                { to: '/services', label: 'Clinical Services' },
                { to: '/appointments', label: 'Book Appointment' },
                { to: '/contact', label: 'Contact & Location' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-emerald-100/80 transition-colors hover:text-emerald-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Medical Departments
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.id}>
                  <Link
                    to={`/departments#${dept.id}`}
                    className="text-emerald-100/80 transition-colors hover:text-emerald-300"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact & Hours
            </h2>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>
                  {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
                  <span className="block text-xs text-emerald-200/70">
                    {CLINIC_INFO.digitalAddressPlaceholder}
                  </span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <div className="space-y-0.5">
                  <span className="block">{CLINIC_INFO.mainPhonePlaceholder}</span>
                  <span className="block text-xs text-emerald-300 font-medium">
                    {CLINIC_INFO.emergencyPhonePlaceholder}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span className="break-all">{CLINIC_INFO.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <div className="text-xs space-y-1 text-emerald-100/80">
                  {OPENING_HOURS.slice(0, 2).map((row) => (
                    <p key={row.day}>
                      <span className="font-medium text-white">{row.day}:</span> {row.hours}
                    </p>
                  ))}
                  <p className="font-medium text-emerald-300">
                    Emergency Unit: 24/7 [Confirm Hours]
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-emerald-200/75 sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {CLINIC_INFO.name} — {CLINIC_INFO.locationShort}. All rights reserved.
          </p>
          <p>
            Notice: Contact numbers, schedules, and clinician profiles marked as placeholders must be
            updated with verified clinic records prior to live deployment.
          </p>
        </div>
      </div>
    </footer>
  );
}
