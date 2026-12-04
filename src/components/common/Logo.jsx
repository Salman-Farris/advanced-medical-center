import hospitalLogo from '../../assets/images/hospital-logo.png';

export function Logo({ inverted = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <img
        src={hospitalLogo}
        alt="Advanced Medical Center shield logo"
        className={`h-11 w-11 shrink-0 object-contain ${
          inverted ? 'rounded-xl bg-white/95 p-0.5 shadow-xs' : 'drop-shadow-xs'
        }`}
      />
      <div className="leading-tight">
        <span
          className={`block font-display text-base sm:text-lg font-bold tracking-tight ${
            inverted ? 'text-white' : 'text-clinic-green-950'
          }`}
        >
          Advanced Medical Center
        </span>
        <span
          className={`block text-[11px] font-medium tracking-wide uppercase ${
            inverted ? 'text-emerald-200' : 'text-clinic-green-600'
          }`}
        >
          Tamale • Sanzirigu
        </span>
      </div>
    </div>
  );
}
