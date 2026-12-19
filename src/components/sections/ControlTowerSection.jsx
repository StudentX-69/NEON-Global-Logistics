import React, { useState } from 'react';
import {
  Activity,
  Anchor,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import FeatureCard from '../ui/FeatureCard';

/**
 * Section 14: Digital Control Tower with 4 visibility pillars and an interactive live shipment tracker.
 */
export default function ControlTowerSection() {
  const { controlTower } = neonContent;
  const shipments = controlTower.liveFeedSample;

  const [query, setQuery] = useState(shipments[0].id);
  const [selectedId, setSelectedId] = useState(shipments[0].id);
  const [notFoundMsg, setNotFoundMsg] = useState('');

  const activeShipment =
    shipments.find((item) => item.id === selectedId) || shipments[0];

  const handleTrackSubmit = (event) => {
    event.preventDefault();
    const normalized = query.trim().toUpperCase();
    const match = shipments.find(
      (item) =>
        item.id.toUpperCase() === normalized ||
        item.lane.toUpperCase().includes(normalized)
    );

    if (match) {
      setSelectedId(match.id);
      setNotFoundMsg('');
    } else if (normalized) {
      setNotFoundMsg(
        `No active demo shipment matched "${query.trim()}". Try NEON-88412, NEON-59104, or NEON-30945.`
      );
    }
  };

  const handleSelectSample = (id) => {
    setSelectedId(id);
    setQuery(id);
    setNotFoundMsg('');
  };

  return (
    <SectionWrapper id="control-tower" variant="white">
      <SectionHeader
        eyebrow={controlTower.eyebrow}
        title={controlTower.title}
        subtitle={controlTower.subtitle}
      />

      {/* 4 Control Tower Pillars */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {controlTower.pillars.map((pillar) => (
          <FeatureCard key={pillar.title} {...pillar} />
        ))}
      </div>

      {/* Interactive Shipment Tracker & Telemetry Console */}
      <div className="mt-10 rounded-3xl border border-orange-200 bg-orange-50/70 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-orange-200/80 pb-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm">
              <Activity className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Interactive Control Tower & Shipment Tracker
              </h3>
              <p className="text-xs text-slate-600">
                Search by Reference ID or select a live shipment below to inspect milestones and telemetry
              </p>
            </div>
          </div>

          {/* Search Form */}
          <form onSubmit={handleTrackSubmit} className="flex w-full max-w-md gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-orange-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Track ID (e.g. NEON-88412)"
                aria-label="Track shipment by ID"
                className="w-full rounded-xl border border-orange-200 bg-white py-2.5 pl-10 pr-3 text-xs font-semibold text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600 cursor-pointer"
            >
              Track
            </button>
          </form>
        </div>

        {/* Quick Sample ID Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600">Sample Active IDs:</span>
          {shipments.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSelectSample(s.id)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                s.id === activeShipment.id
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-white text-orange-700 ring-1 ring-orange-200 hover:bg-orange-100'
              }`}
            >
              {s.id} · {s.lane}
            </button>
          ))}
        </div>

        {notFoundMsg && (
          <p className="mt-3 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-xs font-medium text-orange-700">
            {notFoundMsg}
          </p>
        )}

        {/* Active Shipment Detailed Telemetry Panel */}
        <div className="mt-6 rounded-2xl border border-orange-200 bg-white p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Shipment Overview */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-orange-500 px-3 py-1 text-xs font-extrabold text-white">
                  {activeShipment.id}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
                  <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
                  {activeShipment.status}
                </span>
              </div>

              <div>
                <div className="text-xl font-extrabold text-slate-900">
                  {activeShipment.originPort} → {activeShipment.destPort}
                </div>
                <div className="mt-1 text-xs font-semibold text-orange-600">
                  {activeShipment.mode} · {activeShipment.vesselOrFlight}
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-orange-100 bg-orange-50/50 p-4 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <Package className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>
                    <strong className="text-slate-900">Cargo:</strong> {activeShipment.cargo}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>
                    <strong className="text-slate-900">Telemetry:</strong> {activeShipment.telemetry}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Anchor className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>
                    <strong className="text-slate-900">Schedule:</strong> {activeShipment.eta}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-600">Route Completion</span>
                  <span className="text-orange-600">{activeShipment.progress}%</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-orange-100">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all duration-300"
                    style={{ width: `${activeShipment.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 4-Step Milestone Timeline */}
            <div className="lg:col-span-7 border-t border-orange-100 pt-5 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Live Custody & Customs Milestones
              </h4>
              <ol className="mt-4 space-y-4">
                {activeShipment.milestones.map((step, idx) => (
                  <li key={step.label} className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        step.done
                          ? 'bg-orange-500 text-white'
                          : 'border-2 border-orange-300 bg-orange-50 text-orange-600'
                      }`}
                    >
                      {step.done ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    <div className="flex-1 rounded-xl border border-orange-100 bg-orange-50/30 px-4 py-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">{step.label}</span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-700">
                          <Clock className="h-3 w-3" />
                          {step.time}
                        </span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-600">
                        <MapPin className="h-3 w-3 text-orange-500" />
                        <span>{step.location}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* 3 Clickable Overview Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {shipments.map((shipment) => {
            const isSelected = shipment.id === activeShipment.id;
            return (
              <button
                key={shipment.id}
                type="button"
                onClick={() => handleSelectSample(shipment.id)}
                className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-orange-500 bg-white ring-2 ring-orange-500/20 shadow-md'
                    : 'border-orange-100 bg-white/80 hover:border-orange-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-orange-600">{shipment.id}</span>
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-semibold text-orange-700">
                    {shipment.mode}
                  </span>
                </div>
                <div className="mt-2 text-sm font-bold text-slate-900">{shipment.lane}</div>
                <div className="mt-0.5 text-xs text-slate-600">{shipment.status}</div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-orange-100">
                  <div
                    className="h-full rounded-full bg-orange-500"
                    style={{ width: `${shipment.progress}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
