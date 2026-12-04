import { CalendarCheck, Clock, GraduationCap, Languages, Stethoscope, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DoctorCard({ doctor }) {
  const bookingUrl = `/appointments?department=${encodeURIComponent(
    doctor.department
  )}&doctor=${encodeURIComponent(doctor.name)}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-clinic-green-900/5">
      {/* Portrait or clean placeholder clinical frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-clinic-green-50 via-white to-clinic-green-50">
        {doctor.photo ? (
          <>
            <img
              src={doctor.photo}
              alt={doctor.photoAlt}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-slate-900/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
              Illustrative Sample Portrait
            </span>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-clinic-green-900 shadow-sm ring-4 ring-emerald-100">
              <UserRound className="h-11 w-11 text-clinic-green-700" aria-hidden="true" />
              <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-clinic-green-600 text-white shadow-xs ring-2 ring-white">
                <Stethoscope className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <span className="mt-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-clinic-green-900 ring-1 ring-slate-200">
              Clinician Photo Placeholder ({doctor.initials})
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-clinic-green-700 shadow-xs ring-1 ring-emerald-200">
            {doctor.department}
          </span>
        </div>
      </div>

      {/* Clinician details */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="inline-block rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800 ring-1 ring-amber-200">
            Placeholder Profile
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold text-clinic-green-950">
          {doctor.name}
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-clinic-green-700">
          {doctor.speciality}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">{doctor.bio}</p>

        <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-clinic-green-700" aria-hidden="true" />
            <div>
              <dt className="sr-only">Qualifications</dt>
              <dd className="font-medium text-slate-800">{doctor.qualification}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-clinic-green-600" aria-hidden="true" />
            <div>
              <dt className="sr-only">Availability</dt>
              <dd>{doctor.availabilityPlaceholder}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Languages className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <dt className="sr-only">Languages</dt>
              <dd>Languages: {doctor.languages.join(', ')}</dd>
            </div>
          </div>
        </dl>

        <div className="mt-6 pt-2">
          <Link
            to={bookingUrl}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-clinic-green-900 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-clinic-green-700"
          >
            <CalendarCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>Request Appointment</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
