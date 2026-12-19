import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import FeatureCard from '../ui/FeatureCard';

/**
 * Section 5: Interactive Orange & White SVG Global Trade Route Network paired with 6 Corridor cards.
 */
export default function CorridorsSection() {
  const { corridors } = neonContent;
  const [activeCorridorId, setActiveCorridorId] = useState(corridors.items[0].id);

  const activeCorridor =
    corridors.items.find((c) => c.id === activeCorridorId) || corridors.items[0];

  return (
    <SectionWrapper id="corridors" variant="white">
      <SectionHeader
        eyebrow={corridors.eyebrow}
        title={corridors.title}
        subtitle={corridors.subtitle}
      />

      {/* Interactive Orange & White SVG Global Trade Route Map */}
      <div className="mb-10 overflow-hidden rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50/80 via-white to-orange-50/50 p-5 shadow-md shadow-orange-500/5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-orange-100 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Interactive Global Gateway Network
              </h3>
              <p className="text-xs text-slate-600">
                Select a corridor lane below or click any gateway hub to inspect active maritime & air arteries
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-orange-500 px-3.5 py-1 text-xs font-bold text-white sm:self-center">
            {activeCorridor.title} · {activeCorridor.badge}
          </span>
        </div>

        {/* Corridor Selector Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {corridors.items.map((lane) => {
            const isActive = lane.id === activeCorridor.id;
            return (
              <button
                key={lane.id}
                type="button"
                onClick={() => setActiveCorridorId(lane.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'bg-white text-slate-700 ring-1 ring-orange-200 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {lane.title}
              </button>
            );
          })}
        </div>

        {/* Custom Orange & White SVG Map */}
        <div className="mt-5 rounded-2xl border border-orange-100 bg-white p-3 sm:p-4">
          <svg
            viewBox="0 0 900 320"
            className="h-auto w-full"
            role="img"
            aria-label="Global maritime and air trade corridors map"
          >
            <defs>
              <pattern id="orangeGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path
                  d="M 30 0 L 0 0 0 30"
                  fill="none"
                  stroke="#FFF7ED"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            {/* Background Grid */}
            <rect width="900" height="320" rx="14" fill="url(#orangeGrid)" />

            {/* Stylized Orange-Tinted Continental Landmasses */}
            <g fill="#FFEDD5" stroke="#FED7AA" strokeWidth="1.2">
              {/* North America */}
              <path d="M 75 75 L 255 68 L 285 110 L 230 160 L 185 182 L 135 168 L 95 130 Z" />
              {/* South America */}
              <path d="M 215 192 L 280 202 L 298 252 L 255 302 L 222 278 L 208 228 Z" />
              {/* Europe */}
              <path d="M 405 62 L 505 56 L 520 112 L 455 128 L 410 112 Z" />
              {/* Africa */}
              <path d="M 422 142 L 515 138 L 542 198 L 495 278 L 448 260 L 420 192 Z" />
              {/* Middle East & Asia */}
              <path d="M 525 125 L 590 120 L 620 68 L 795 72 L 820 148 L 765 185 L 690 218 L 620 205 L 560 185 Z" />
              {/* Australia / Oceania */}
              <path d="M 718 248 L 818 242 L 835 288 L 745 296 Z" />
            </g>

            {/* Inactive Corridor Arcs */}
            {corridors.items.map((lane) => {
              if (lane.id === activeCorridor.id) return null;
              return (
                <path
                  key={lane.id}
                  d={lane.arcPath}
                  fill="none"
                  stroke="#FDBA74"
                  strokeWidth="1.8"
                  strokeDasharray="5 5"
                  className="cursor-pointer opacity-75 transition hover:opacity-100"
                  onClick={() => setActiveCorridorId(lane.id)}
                />
              );
            })}

            {/* Highlighted Active Corridor Arc */}
            <path
              d={activeCorridor.arcPath}
              fill="none"
              stroke="#EA580C"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Gateway Port / Airport Nodes */}
            {corridors.routeHubs.map((hub) => {
              const isEndpoint =
                hub.id === activeCorridor.fromHub || hub.id === activeCorridor.toHub;
              return (
                <g
                  key={hub.id}
                  className="cursor-pointer"
                  onClick={() => {
                    const match = corridors.items.find(
                      (l) => l.fromHub === hub.id || l.toHub === hub.id
                    );
                    if (match) setActiveCorridorId(match.id);
                  }}
                >
                  {isEndpoint && (
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="14"
                      fill="#F97316"
                      fillOpacity="0.2"
                    />
                  )}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isEndpoint ? 6.5 : 4.5}
                    fill={isEndpoint ? '#EA580C' : '#FFFFFF'}
                    stroke="#F97316"
                    strokeWidth="2.5"
                  />
                  <rect
                    x={hub.x - 34}
                    y={hub.y + 10}
                    width="68"
                    height="18"
                    rx="6"
                    fill={isEndpoint ? '#EA580C' : '#FFFFFF'}
                    stroke="#FED7AA"
                    strokeWidth="1"
                  />
                  <text
                    x={hub.x}
                    y={hub.y + 22}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={isEndpoint ? '#FFFFFF' : '#1E293B'}
                  >
                    {hub.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Active Route Caption Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-orange-100 pt-3 text-xs">
            <span className="font-semibold text-slate-700">
              <strong className="text-orange-600">{activeCorridor.title}:</strong>{' '}
              {activeCorridor.description}
            </span>
            <span className="font-bold text-orange-600">{activeCorridor.bullets[0]}</span>
          </div>
        </div>
      </div>

      {/* 6 Corridor Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {corridors.items.map((item) => (
          <FeatureCard
            key={item.title}
            {...item}
            className={
              item.id === activeCorridor.id
                ? 'border-orange-400 ring-2 ring-orange-500/20'
                : ''
            }
          />
        ))}
      </div>
    </SectionWrapper>
  );
}
