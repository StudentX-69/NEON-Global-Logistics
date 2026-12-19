import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Layers, Package, Plane, ShieldCheck, Ship, Truck } from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import EnquiryForm from '../ui/EnquiryForm';

const TAB_ICONS = {
  Ship,
  Plane,
  Truck,
  Layers,
};

const MODE_TO_FORM_LABEL = {
  ocean: 'Ocean Freight (FCL / LCL)',
  air: 'Air Cargo (Express / Charter)',
  road: 'Cross-Border Road & Rail',
  multimodal: 'Multimodal (Sea-Air Hybrid)',
};

/**
 * Section 2: Hero banner with interactive transport mode selector tabs, KPI bar, and quick quote widget.
 */
export default function HeroSection() {
  const { hero } = neonContent;
  const [activeTabId, setActiveTabId] = useState(hero.transportTabs[0].id);

  const activeTab =
    hero.transportTabs.find((tab) => tab.id === activeTabId) || hero.transportTabs[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-orange-50/80 via-white to-white"
    >
      {/* Subtle Orange Architectural Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Prop + Transport Mode Tabs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {hero.headline}{' '}
              <span className="text-orange-500">{hero.headlineHighlight}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#supply-chain"
                className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-6 py-3.5 text-sm font-bold text-orange-600 transition hover:border-orange-300 hover:bg-orange-50"
              >
                <span>{hero.secondaryCta}</span>
              </a>
            </div>

            {/* Interactive Transport Tabs */}
            <div className="mt-9 rounded-2xl border border-orange-200/80 bg-white p-4 sm:p-5 shadow-md shadow-orange-500/5">
              <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                role="tablist"
                aria-label="Freight transport modes"
              >
                {hero.transportTabs.map((tab) => {
                  const IconComp = TAB_ICONS[tab.icon] || Ship;
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
                        isActive
                          ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/30'
                          : 'bg-orange-50/70 text-slate-700 hover:bg-orange-100/80 hover:text-orange-700'
                      }`}
                    >
                      <IconComp className="h-4 w-4 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Mode Details */}
              <div className="mt-4 rounded-xl border border-orange-100 bg-orange-50/40 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                      {activeTab.tagline}
                    </span>
                    <p className="mt-1 text-sm text-slate-700">{activeTab.description}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-orange-100 pt-4 sm:grid-cols-3">
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-4 w-4 text-orange-500 shrink-0" />
                    <div>
                      <span className="block text-slate-500">Transit Window</span>
                      <span className="font-bold text-slate-900">{activeTab.transit}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Package className="h-4 w-4 text-orange-500 shrink-0" />
                    <div>
                      <span className="block text-slate-500">Equipment</span>
                      <span className="font-bold text-slate-900">{activeTab.capacity}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <ShieldCheck className="h-4 w-4 text-orange-500 shrink-0" />
                    <div>
                      <span className="block text-slate-500">Schedule</span>
                      <span className="font-bold text-slate-900">{activeTab.frequency}</span>
                    </div>
                  </div>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {activeTab.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-1.5 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accreditation Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {hero.certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-orange-100 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-orange-500" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Quick Enquiry Widget synced with Transport Tab */}
          <div className="lg:col-span-5">
            <EnquiryForm
              compact
              defaultMode={MODE_TO_FORM_LABEL[activeTabId]}
              title="Instant Route & Rate Desk"
              subtitle="Pre-filled from your selected transport mode."
            />
          </div>
        </div>

        {/* Bottom KPI Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl bg-orange-500 p-6 text-white shadow-lg shadow-orange-500/20 sm:grid-cols-4 sm:p-8">
          {hero.metrics.map((metric) => (
            <div key={metric.label} className="text-center sm:text-left">
              <div className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-orange-100">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
