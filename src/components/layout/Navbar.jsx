import React, { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { neonContent } from '../../data/neonContent';

/**
 * Section 1: Sticky corporate header with operations desk strip, navigation links, and mobile menu.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { brand, navbar } = neonContent;

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur-md">
      {/* Top Operations Strip */}
      <div className="bg-orange-500 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs font-medium sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-white animate-pulse" />
            <span>{brand.deskStatus}</span>
            <span className="hidden sm:inline text-orange-100">·</span>
            <span className="hidden sm:inline text-orange-50">140+ Countries · FIATA & AEO Tier-3</span>
          </div>
          <a
            href={`tel:${brand.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-orange-100 transition"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{brand.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/25 transition group-hover:bg-orange-600">
            <Globe className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              {brand.name}
              <span className="text-orange-500">.</span>
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {brand.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navbar.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-orange-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={navbar.ctaHref}
            className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-orange-500/25 transition hover:bg-orange-600"
          >
            {navbar.ctaLabel}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-xl border border-orange-200 bg-orange-50 p-2 text-orange-600 lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-orange-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-2" aria-label="Mobile">
            {navbar.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-orange-50 hover:text-orange-600"
              >
                {link.label}
              </a>
            ))}
            <a
              href={navbar.ctaHref}
              onClick={handleLinkClick}
              className="mt-2 rounded-xl bg-orange-500 px-4 py-2.5 text-center text-sm font-bold text-white shadow-sm"
            >
              {navbar.ctaLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
