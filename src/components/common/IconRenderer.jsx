import {
  Ambulance,
  Baby,
  FlaskConical,
  Heart,
  HeartHandshake,
  HeartPulse,
  Microscope,
  Pill,
  ShieldCheck,
  Siren,
  Stethoscope,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Stethoscope,
  Baby,
  HeartHandshake,
  Microscope,
  Pill,
  Ambulance,
  FlaskConical,
  HeartPulse,
  Siren,
  Heart,
  ShieldCheck,
  Users,
};

export function IconRenderer({ name, className = 'w-6 h-6', ...props }) {
  const IconComponent = ICON_MAP[name] || Stethoscope;
  return <IconComponent className={className} aria-hidden="true" {...props} />;
}
