import React from 'react';
import { ArrowRight, CheckCircle2, Database, PackageCheck, Repeat, Warehouse } from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';

const WAREHOUSE_ICONS = {
  Warehouse,
  Repeat,
  PackageCheck,
  Database,
};

/**
 * Sections 12 & 13: Warehousing & Bonded Hubs + Global Buyers & Suppliers Partnership CTA.
 */
export default function NetworkSplit({ onSelectPartnerRole }) {
  const { network } = neonContent;
  const { warehousing, partnership } = network;

  const handlePartnerClick = (roleType) => {
    if (onSelectPartnerRole) {
      onSelectPartnerRole(roleType);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Section 12: Warehousing & Distribution Network */}
      <SectionWrapper id="warehousing" variant="white">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={warehousing.eyebrow}
              title={warehousing.title}
              subtitle={warehousing.subtitle}
              align="left"
              className="mb-8"
            />

            <div className="grid grid-cols-3 gap-3">
              {warehousing.hubStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-orange-200 bg-orange-50/70 p-4 text-center"
                >
                  <div className="text-lg font-extrabold text-orange-600 sm:text-xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold text-slate-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {warehousing.features.map((feat) => {
              const IconComp = WAREHOUSE_ICONS[feat.icon] || Warehouse;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm transition hover:border-orange-300 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>

      {/* Section 13: Global Buyers & Suppliers CTA Split */}
      <SectionWrapper id="partners" variant="tinted">
        <SectionHeader
          eyebrow={partnership.eyebrow}
          title={partnership.title}
          subtitle={partnership.subtitle}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {partnership.tracks.map((track, idx) => {
            const isPrimaryOrange = idx === 1;
            return (
              <div
                key={track.role}
                className={`flex flex-col justify-between rounded-3xl p-7 sm:p-9 shadow-lg ${
                  isPrimaryOrange
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-orange-500/20'
                    : 'border border-orange-200 bg-white text-slate-900 shadow-orange-500/5'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isPrimaryOrange ? 'text-orange-100' : 'text-orange-600'
                      }`}
                    >
                      {track.role}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        isPrimaryOrange
                          ? 'bg-white/20 text-white'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {track.badge}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-2xl font-extrabold ${
                      isPrimaryOrange ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {track.headline}
                  </h3>

                  <ul className="mt-6 space-y-3">
                    {track.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPrimaryOrange ? 'text-white' : 'text-orange-500'
                          }`}
                        />
                        <span className={isPrimaryOrange ? 'text-orange-50' : 'text-slate-700'}>
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handlePartnerClick(track.ctaType)}
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition cursor-pointer ${
                    isPrimaryOrange
                      ? 'bg-white text-orange-600 hover:bg-orange-50'
                      : 'bg-orange-500 text-white hover:bg-orange-600 shadow-md shadow-orange-500/20'
                  }`}
                >
                  <span>{track.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}
