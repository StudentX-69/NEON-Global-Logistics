import React, { useState } from 'react';
import { Box, Quote } from 'lucide-react';
import { neonContent } from './data/neonContent';
import SectionWrapper from './components/ui/SectionWrapper';
import SectionHeader from './components/ui/SectionHeader';
import FeatureCard from './components/ui/FeatureCard';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import CorridorsSection from './components/sections/CorridorsSection';
import ComplianceTabs from './components/sections/ComplianceTabs';
import ProcessTimeline from './components/sections/ProcessTimeline';
import NetworkSplit from './components/sections/NetworkSplit';
import ControlTowerSection from './components/sections/ControlTowerSection';
import ContactSection from './components/sections/ContactSection';

export default function App() {
  const [selectedPartnerRole, setSelectedPartnerRole] = useState('Buyer / Importer');
  const {
    coreServices,
    industries,
    equipmentSpecs,
    trustSection,
  } = neonContent;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Section 1: Sticky Header & Navigation */}
      <Navbar />

      <main>
        {/* Section 2: Hero Banner + Transport Tabs + Quick Enquiry */}
        <HeroSection />

        {/* Section 3: Core Global Freight Capabilities */}
        <SectionWrapper id="services" variant="white">
          <SectionHeader
            eyebrow={coreServices.eyebrow}
            title={coreServices.title}
            subtitle={coreServices.subtitle}
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreServices.items.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </SectionWrapper>

        {/* Section 4: Industry Verticals Served */}
        <SectionWrapper id="industries" variant="tinted">
          <SectionHeader
            eyebrow={industries.eyebrow}
            title={industries.title}
            subtitle={industries.subtitle}
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.items.map((item) => (
              <FeatureCard key={item.title} {...item} />
            ))}
          </div>
        </SectionWrapper>

        {/* Section 5: Global Trade Corridors & Interactive SVG Route Map */}
        <CorridorsSection />

        {/* Section 6: Fleet & Container Equipment Matrix */}
        <SectionWrapper id="equipment" variant="orange">
          <SectionHeader
            eyebrow={equipmentSpecs.eyebrow}
            title={equipmentSpecs.title}
            subtitle={equipmentSpecs.subtitle}
            theme="orange"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {equipmentSpecs.specs.map((spec) => (
              <div
                key={spec.code}
                className="flex flex-col justify-between rounded-2xl bg-white p-6 text-slate-900 shadow-lg shadow-orange-900/10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-orange-500 px-2.5 py-1 text-xs font-extrabold text-white">
                      {spec.code}
                    </span>
                    <Box className="h-5 w-5 text-orange-500" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{spec.name}</h3>

                  <dl className="mt-4 space-y-2 border-y border-orange-100 py-3 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Capacity</dt>
                      <dd className="font-bold text-slate-900">{spec.volume}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Max Payload</dt>
                      <dd className="font-bold text-slate-900">{spec.payload}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-slate-500">Specs</dt>
                      <dd className="text-right font-semibold text-orange-600">
                        {spec.dimensions}
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-4 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Ideal for:</span> {spec.bestFor}
                </p>
              </div>
            ))}
          </div>
        </SectionWrapper>

        {/* Sections 7, 8 & 9: Documentation, Customs Brokerage & Quality Assurance */}
        <ComplianceTabs />

        {/* Sections 10 & 11: 8-Stage Supply Chain Lifecycle & 6-Step Trade Workflow */}
        <ProcessTimeline />

        {/* Sections 12 & 13: Warehousing Hubs & Global Buyers/Suppliers CTA */}
        <NetworkSplit onSelectPartnerRole={setSelectedPartnerRole} />

        {/* Section 14: Digital Control Tower & Interactive Shipment Tracker */}
        <ControlTowerSection />

        {/* Section 15: Trust, SLA Benchmarks & Client Outcomes */}
        <SectionWrapper id="trust" variant="white" className="border-t border-orange-100">
          <SectionHeader
            eyebrow={trustSection.eyebrow}
            title={trustSection.title}
            subtitle={trustSection.subtitle}
          />

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {trustSection.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-orange-200 bg-orange-50/50 p-6 text-center"
              >
                <div className="text-3xl font-extrabold text-orange-600 sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs font-semibold text-slate-700 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {trustSection.testimonials.map((item) => (
              <blockquote
                key={item.author}
                className="flex flex-col justify-between rounded-2xl border border-orange-100 bg-white p-6 shadow-sm"
              >
                <div>
                  <Quote className="h-7 w-7 text-orange-400" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
                </div>
                <footer className="mt-6 border-t border-orange-100 pt-4">
                  <div className="text-sm font-bold text-slate-900">{item.author}</div>
                  <div className="text-xs font-medium text-orange-600">{item.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </SectionWrapper>

        {/* Section 16: Global Business Enquiry & Regional Hubs */}
        <ContactSection selectedRole={selectedPartnerRole} />
      </main>
      {/* Section 17: Corporate Footer */}
      <Footer />
    </div>
  );
}
