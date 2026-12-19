import React from 'react';
import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import EnquiryForm from '../ui/EnquiryForm';

/**
 * Section 16: Full global business enquiry form alongside regional command hubs and direct desk info.
 */
export default function ContactSection({ selectedRole = 'Buyer / Importer' }) {
  const { brand, contact } = neonContent;

  return (
    <SectionWrapper id="contact" variant="tinted">
      <SectionHeader
        eyebrow={contact.eyebrow}
        title={contact.title}
        subtitle={contact.subtitle}
      />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Regional Hubs & Desk Contacts */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl bg-orange-500 p-6 text-white shadow-lg shadow-orange-500/20">
            <h3 className="text-lg font-extrabold">24/7 Global Operations Desk</h3>
            <p className="mt-1.5 text-sm text-orange-50">
              Immediate escalation for vessel rollovers, urgent air charters, and customs holds.
            </p>
            <div className="mt-5 space-y-2.5 text-sm font-medium">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-orange-100" />
                <span>{brand.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-orange-100" />
                <span>{brand.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-orange-100" />
                <span>Average Desk Response: &lt; 12 minutes</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contact.hubs.map((hub) => (
              <div
                key={hub.city}
                className="rounded-2xl border border-orange-100 bg-white p-5 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                    <Building2 className="h-3.5 w-3.5" />
                    {hub.region}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{hub.phone}</span>
                </div>
                <h4 className="mt-2 text-base font-bold text-slate-900">{hub.city}</h4>
                <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-600">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                  <span>{hub.address}</span>
                </p>
                <p className="mt-2 text-xs font-medium text-orange-700">{hub.focus}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Full Interactive Quote & Partnership Form */}
        <div className="lg:col-span-7">
          <EnquiryForm
            defaultRole={selectedRole}
            title="Global Freight & Partnership Enquiry"
            subtitle="Share your trade lane, cargo profile, and target Incoterm. A dedicated route specialist will reply within 2 hours."
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
