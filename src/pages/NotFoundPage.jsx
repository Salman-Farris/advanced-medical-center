import { ArrowLeft } from 'lucide-react';
import { ButtonLink } from '../components/common/ButtonLink';

export function NotFoundPage() {
  return (
    <section className="py-24 px-4 text-center">
      <div className="mx-auto max-w-lg">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-clinic-green-600">
          Page Not Found
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-clinic-green-950">
          We couldn’t find that page
        </h1>
        <p className="mt-3 text-base text-slate-600">
          The page you requested may have moved. Return to Advanced Medical Center’s homepage or
          book an appointment directly.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <ButtonLink to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </ButtonLink>
          <ButtonLink to="/appointments" variant="secondary">
            <span>Book Appointment</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
