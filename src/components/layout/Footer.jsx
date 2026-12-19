import React from 'react';
import { Globe, Mail, Phone, ShieldCheck } from 'lucide-react';
import { neonContent } from '../../data/neonContent';

/**
 * Section 17: Corporate Orange & White footer with navigation columns, accreditations, and contact info.
 */
export default function Footer() {
  const { brand, footer } = neonContent;

  return (
    <footer className="bg-linear-to-br from-orange-600 via-orange-500 to-orange-600 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-600 shadow-md">
                <Globe className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <span className="block text-xl font-extrabold tracking-tight text-white">
                  {brand.name}.
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-orange-100">
                  {brand.tagline}
                </span>
              </div>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-orange-50">{footer.summary}</p>

            <div className="mt-6 space-y-2 text-sm">
              <a
                href={`tel:${brand.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-2 font-medium text-white hover:text-orange-100"
              >
                <Phone className="h-4 w-4 text-orange-100" />
                <span>{brand.phone}</span>
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2 font-medium text-white hover:text-orange-100"
              >
                <Mail className="h-4 w-4 text-orange-100" />
                <span>{brand.email}</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold uppercase tracking-wider text-orange-100">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-sm font-medium text-white/95 transition hover:text-white hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Accreditations */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/25 pt-8 text-xs text-orange-50 sm:flex-row sm:items-center">
          <p>{footer.legal}</p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 font-semibold text-white ring-1 ring-white/25">
            <ShieldCheck className="h-4 w-4" />
            <span>Section 17 · Verified Global Trade Partner</span>
          </div>
        </div>
        <p className="text-xs text-orange-50">
          Created by Abhay Nirmalkar
        </p>
      </div>
    </footer>
  );
}
