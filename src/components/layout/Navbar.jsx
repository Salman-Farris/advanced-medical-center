import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, MapPin, Menu, PhoneCall, X } from 'lucide-react';
import { CLINIC_INFO } from '../../data/clinicData';
import { Logo } from '../common/Logo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/departments', label: 'Departments' },
  { to: '/doctors', label: 'Our Doctors' },
  { to: '/services', label: 'Services' },
  { to: '/appointments', label: 'Appointments' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top emergency & location utility strip */}
      <div className="bg-clinic-green-950 text-emerald-100 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{CLINIC_INFO.locationShort}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                aria-hidden="true"
              />
              <PhoneCall className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>{CLINIC_INFO.emergencyPhonePlaceholder}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation row */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Advanced Medical Center Home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-clinic-green-50 text-clinic-green-900 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-clinic-green-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/appointments"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-clinic-green-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-clinic-green-900/20 transition-all hover:bg-clinic-green-700"
          >
            <CalendarCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-clinic-green-50 text-clinic-green-900 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <Link
                to="/appointments"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-clinic-green-900 px-4 py-3 text-sm font-semibold text-white hover:bg-clinic-green-700"
              >
                <CalendarCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
