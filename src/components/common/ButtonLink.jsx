import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-clinic-green-900 text-white hover:bg-clinic-green-700 shadow-sm shadow-clinic-green-900/20',
  green:
    'bg-clinic-green-600 text-white hover:bg-clinic-green-700 shadow-sm shadow-clinic-green-700/20',
  secondary:
    'bg-white text-clinic-green-900 ring-1 ring-slate-200 hover:bg-clinic-green-50 hover:ring-emerald-300',
  outlineLight:
    'bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/20 backdrop-blur-xs',
};

export function ButtonLink({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 active:scale-[0.99] ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  );
}
