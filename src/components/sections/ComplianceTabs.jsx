import React, { useState } from 'react';
import { CheckCircle2, FileText, LayoutGrid, Scale, ShieldCheck } from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';

const COMPLIANCE_ICONS = {
  FileText,
  Scale,
  ShieldCheck,
};

/**
 * Sections 7, 8 & 9: Interactive tabbed view or 3-column overview of Documentation, Customs & QA.
 */
export default function ComplianceTabs() {
  const { compliance } = neonContent;
  const [activeTabId, setActiveTabId] = useState(compliance.tabs[0].id);
  const [viewMode, setViewMode] = useState('tabs'); // 'tabs' | 'columns'

  const activeTab =
    compliance.tabs.find((tab) => tab.id === activeTabId) || compliance.tabs[0];

  return (
    <SectionWrapper id="compliance" variant="tinted">
      <SectionHeader
        eyebrow={compliance.eyebrow}
        title={compliance.title}
        subtitle={compliance.subtitle}
      />

      {/* Mode Switcher + Section Tabs */}
      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div
          className="inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-orange-200 bg-white p-1.5 shadow-xs"
          role="tablist"
          aria-label="Compliance pillars"
        >
          {compliance.tabs.map((tab) => {
            const IconComp = COMPLIANCE_ICONS[tab.icon] || ShieldCheck;
            const isSelected = viewMode === 'tabs' && tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setViewMode('tabs');
                  setActiveTabId(tab.id);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer sm:text-sm ${
                  isSelected
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                <IconComp className="h-4 w-4" />
                <span>{tab.sectionTag}: {tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setViewMode((prev) => (prev === 'tabs' ? 'columns' : 'tabs'))}
          className="inline-flex items-center gap-2 rounded-xl border border-orange-300 bg-white px-4 py-2.5 text-xs font-bold text-orange-600 shadow-xs transition hover:bg-orange-50 cursor-pointer"
        >
          <LayoutGrid className="h-4 w-4" />
          <span>{viewMode === 'tabs' ? 'Compare All 3 Columns' : 'Switch to Focused Tabs'}</span>
        </button>
      </div>

      {/* Focused Tab Panel */}
      {viewMode === 'tabs' ? (
        <div className="rounded-3xl border border-orange-200 bg-white p-6 shadow-lg shadow-orange-500/5 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Summary + KPIs */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
                {activeTab.sectionTag}
              </span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {activeTab.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeTab.summary}
              </p>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {activeTab.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-orange-100 bg-orange-50/70 p-3.5 text-center"
                  >
                    <div className="text-xl font-extrabold text-orange-600">{stat.value}</div>
                    <div className="mt-1 text-[11px] font-semibold text-slate-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Checklist Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {activeTab.checklist.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-orange-100 bg-orange-50/35 p-5 transition hover:border-orange-300 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* 3-Column Side-by-Side Comparison */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {compliance.tabs.map((pillar) => {
            const IconComp = COMPLIANCE_ICONS[pillar.icon] || ShieldCheck;
            return (
              <div
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-orange-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                    {pillar.sectionTag}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{pillar.label}</h3>
                <p className="mt-2 text-sm text-slate-600">{pillar.summary}</p>

                <div className="mt-4 grid grid-cols-3 gap-2 border-y border-orange-100 py-3">
                  {pillar.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-sm font-extrabold text-orange-600">{stat.value}</div>
                      <div className="text-[10px] font-medium text-slate-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="mt-4 space-y-3">
                  {pillar.checklist.map((item) => (
                    <li key={item.title} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <div>
                        <span className="font-bold text-slate-900">{item.title}: </span>
                        <span className="text-slate-600">{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </SectionWrapper>
  );
}
