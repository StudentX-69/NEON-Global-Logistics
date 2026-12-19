import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { neonContent } from '../../data/neonContent';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';

/**
 * Sections 10 & 11: 8-Stage End-to-End Supply Chain Lifecycle and 6-Step Digital Trade Workflow.
 */
export default function ProcessTimeline() {
  const { processes } = neonContent;
  const { supplyChain, tradeWorkflow } = processes;
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);

  const activeStage = supplyChain.stages[selectedStageIndex] || supplyChain.stages[0];

  return (
    <>
      {/* Section 10: 8-Stage End-to-End Supply Chain */}
      <SectionWrapper id="supply-chain" variant="white">
        <SectionHeader
          eyebrow={`${supplyChain.sectionTag} · End-to-End Custody`}
          title={supplyChain.title}
          subtitle={supplyChain.subtitle}
        />

        {/* Interactive Stage Selector Bar */}
        <div className="mb-8 rounded-2xl border border-orange-200 bg-orange-50/60 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-full bg-orange-500 px-3 py-0.5 text-xs font-bold text-white">
                Stage {activeStage.step} · {activeStage.owner}
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-slate-900">{activeStage.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{activeStage.description}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setSelectedStageIndex((prev) => (prev + 1) % supplyChain.stages.length)
              }
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-orange-600 ring-1 ring-orange-200 transition hover:bg-orange-500 hover:text-white cursor-pointer sm:self-center"
            >
              <span>Inspect Next Stage</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 8-Stage Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supplyChain.stages.map((stage, index) => {
            const isActive = index === selectedStageIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedStageIndex(index)}
                className={`group flex flex-col rounded-2xl border p-5 text-left transition cursor-pointer ${
                  isActive
                    ? 'border-orange-500 bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                    : 'border-orange-100 bg-white text-slate-900 hover:border-orange-300 hover:bg-orange-50/40'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold ${
                      isActive
                        ? 'bg-white text-orange-600'
                        : 'bg-orange-100 text-orange-700 group-hover:bg-orange-500 group-hover:text-white'
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isActive ? 'text-orange-100' : 'text-orange-600'
                    }`}
                  >
                    {stage.owner}
                  </span>
                </div>

                <h4
                  className={`mt-4 text-base font-bold ${
                    isActive ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {stage.title}
                </h4>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isActive ? 'text-orange-50' : 'text-slate-600'
                  }`}
                >
                  {stage.description}
                </p>
              </button>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Section 11: 6-Step Digital Trade & Booking Workflow */}
      <SectionWrapper id="trade-workflow" variant="orange">
        <SectionHeader
          eyebrow={`${tradeWorkflow.sectionTag} · Digital Trade Execution`}
          title={tradeWorkflow.title}
          subtitle={tradeWorkflow.subtitle}
          theme="orange"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tradeWorkflow.steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-2xl bg-white p-6 text-slate-900 shadow-lg shadow-orange-900/10"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700 ring-1 ring-orange-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-orange-500" />
                  {item.metric}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
