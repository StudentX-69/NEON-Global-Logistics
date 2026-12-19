import React from 'react';
import {
  Anchor,
  ArrowLeftRight,
  BellRing,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  Factory,
  FileText,
  Globe,
  HeartPulse,
  Layers,
  Leaf,
  MapPin,
  Navigation,
  PackageCheck,
  Plane,
  Radar,
  Repeat,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Thermometer,
  Truck,
  Warehouse,
  Wheat,
  Workflow,
  Zap,
  Car,
} from 'lucide-react';

export const ICON_REGISTRY = {
  Anchor,
  ArrowLeftRight,
  BellRing,
  Car,
  Compass,
  Cpu,
  Database,
  Factory,
  FileText,
  Globe,
  HeartPulse,
  Layers,
  Leaf,
  MapPin,
  Navigation,
  PackageCheck,
  Plane,
  Radar,
  Repeat,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Thermometer,
  Truck,
  Warehouse,
  Wheat,
  Workflow,
  Zap,
};

/**
 * Reusable Orange & White card displaying icon, optional badge, title, description, and bullets.
 */
export default function FeatureCard({
  icon,
  badge,
  title,
  description,
  bullets = [],
  className = '',
}) {
  const IconComponent = ICON_REGISTRY[icon] || Globe;

  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg hover:shadow-orange-500/10 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 ring-1 ring-orange-200/70 transition-colors group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500">
          <IconComponent className="h-6 w-6" strokeWidth={2} />
        </div>
        {badge && (
          <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-200/80">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

      {bullets.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-orange-100/80 pt-4">
          {bullets.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
