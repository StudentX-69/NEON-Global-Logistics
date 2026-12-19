import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

const INITIAL_STATE = {
  fullName: '',
  company: '',
  email: '',
  role: 'Buyer / Importer',
  mode: 'Ocean Freight (FCL / LCL)',
  incoterm: 'FOB',
  origin: '',
  destination: '',
  notes: '',
};

/**
 * Reusable interactive quote and partnership enquiry form with local validation and confirmation receipt.
 */
export default function EnquiryForm({
  compact = false,
  defaultMode = 'Ocean Freight (FCL / LCL)',
  defaultRole = 'Buyer / Importer',
  title = 'Request Freight & Customs Quote',
  subtitle = 'Receive a landed-cost breakdown and transit schedule within 2 business hours.',
}) {
  const [form, setForm] = useState({
    ...INITIAL_STATE,
    mode: defaultMode,
    role: defaultRole,
  });
  const [submittedRef, setSubmittedRef] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      mode: defaultMode || prev.mode,
      role: defaultRole || prev.role,
    }));
  }, [defaultMode, defaultRole]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.email.trim() || !form.origin.trim() || !form.destination.trim()) {
      setError('Please enter your work email, origin port/city, and destination.');
      return;
    }
    const refId = `NEON-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef({
      refId,
      mode: form.mode,
      route: `${form.origin.trim()} → ${form.destination.trim()}`,
      email: form.email.trim(),
    });
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setForm({
      ...INITIAL_STATE,
      mode: defaultMode,
      role: defaultRole,
    });
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-orange-200 bg-white p-6 sm:p-8 shadow-xl shadow-orange-500/10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-xl font-bold text-slate-900">Enquiry Logged With Operations Desk</h3>
        <p className="mt-2 text-sm text-slate-600">
          Your route engineer has been assigned. Reference ID{' '}
          <span className="font-semibold text-orange-600">{submittedRef.refId}</span> has been queued for{' '}
          <span className="font-semibold text-slate-900">{submittedRef.email}</span>.
        </p>
        <div className="mt-5 rounded-xl border border-orange-100 bg-orange-50/70 p-4 text-xs text-slate-700 space-y-1.5">
          <div>
            <span className="font-semibold text-slate-900">Mode:</span> {submittedRef.mode}
          </div>
          <div>
            <span className="font-semibold text-slate-900">Corridor:</span> {submittedRef.route}
          </div>
          <div>
            <span className="font-semibold text-slate-900">SLA Target:</span> Rate sheet & customs checklist in &lt; 2 hrs
          </div>
        </div>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 w-full rounded-xl border border-orange-300 bg-white px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-50 cursor-pointer"
        >
          Submit Another Route Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-orange-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-orange-500/10"
      noValidate
    >
      <div className="border-b border-orange-100 pb-4">
        <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
          2-Hour SLA Response
        </span>
        <h3 className="mt-2 text-xl font-bold text-slate-900">{title}</h3>
        {!compact && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {!compact && (
          <>
            <div>
              <label className="block text-xs font-semibold text-slate-700" htmlFor={`fullName-${compact}`}>
                Full Name
              </label>
              <input
                id={`fullName-${compact}`}
                name="fullName"
                type="text"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Elena Rostova"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700" htmlFor={`company-${compact}`}>
                Company Name
              </label>
              <input
                id={`company-${compact}`}
                name="company"
                type="text"
                value={form.company}
                onChange={handleChange}
                placeholder="Nordik Manufacturing GmbH"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700" htmlFor={`email-${compact}`}>
            Work Email *
          </label>
          <input
            id={`email-${compact}`}
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="logistics@company.com"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700" htmlFor={`role-${compact}`}>
            Account Type
          </label>
          <select
            id={`role-${compact}`}
            name="role"
            value={form.role}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            <option>Buyer / Importer</option>
            <option>Exporter / Supplier</option>
            <option>Enterprise 4PL Partner</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700" htmlFor={`origin-${compact}`}>
            Origin Port / City *
          </label>
          <input
            id={`origin-${compact}`}
            name="origin"
            type="text"
            required
            value={form.origin}
            onChange={handleChange}
            placeholder="Shanghai (CNSHA)"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700" htmlFor={`destination-${compact}`}>
            Destination Port / City *
          </label>
          <input
            id={`destination-${compact}`}
            name="destination"
            type="text"
            required
            value={form.destination}
            onChange={handleChange}
            placeholder="Rotterdam (NLRTM)"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>

        <div className={compact ? 'sm:col-span-2' : ''}>
          <label className="block text-xs font-semibold text-slate-700" htmlFor={`mode-${compact}`}>
            Freight Mode
          </label>
          <select
            id={`mode-${compact}`}
            name="mode"
            value={form.mode}
            onChange={handleChange}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            <option>Ocean Freight (FCL / LCL)</option>
            <option>Air Cargo (Express / Charter)</option>
            <option>Cross-Border Road & Rail</option>
            <option>Multimodal (Sea-Air Hybrid)</option>
            <option>Customs Brokerage & FTZ</option>
          </select>
        </div>

        {!compact && (
          <div>
            <label className="block text-xs font-semibold text-slate-700" htmlFor={`incoterm-${compact}`}>
              Incoterm 2020
            </label>
            <select
              id={`incoterm-${compact}`}
              name="incoterm"
              value={form.incoterm}
              onChange={handleChange}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            >
              <option>FOB</option>
              <option>EXW</option>
              <option>CIF</option>
              <option>DAP</option>
              <option>DDP</option>
            </select>
          </div>
        )}

        {!compact && (
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700" htmlFor={`notes-${compact}`}>
              Cargo Volume, HS Code, or Temperature Specs
            </label>
            <textarea
              id={`notes-${compact}`}
              name="notes"
              rows={3}
              value={form.notes}
              onChange={handleChange}
              placeholder="e.g., 4 x 40' HC monthly, automotive components, pre-shipment inspection required..."
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        )}
      </div>

      {error && (
        <p className="mt-3 rounded-lg bg-orange-50 px-3 py-2 text-xs font-medium text-orange-700 ring-1 ring-orange-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>Get Rate & Transit Plan</span>
      </button>
    </form>
  );
}
