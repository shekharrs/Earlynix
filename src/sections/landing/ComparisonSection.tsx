import React from 'react';
import { Container } from '@/components/ui/Container';
import { X, Check, ArrowRight } from 'lucide-react';
import { useScrollTo } from '@/hooks/useScrollTo';

export const ComparisonSection: React.FC = () => {
  const { scrollTo } = useScrollTo();

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF9] border-t border-gray-200">
      <Container size="lg">
        {/* Editorial Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-gray-900 tracking-tight text-balance">
            Why not auto-apply tools or ChatGPT?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed text-balance">
            Spamming 500 job posts or copy-pasting generic ChatGPT templates doesn&apos;t work anymore. Here&apos;s how Earlynix takes a fundamentally different path.
          </p>
        </div>

        {/* 3 Side-by-Side Comparison Columns (Backdoor Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto items-stretch">
          {/* Card 1: Job boards and auto-apply */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-subtle flex flex-col justify-between text-left font-sans">
            <div>
              {/* Icons */}
              <div className="flex items-center gap-2 mb-4 text-xs font-bold text-gray-400">
                <span className="h-6 w-6 rounded bg-[#0A66C2] text-white flex items-center justify-center font-mono text-[10px]">
                  in
                </span>
                <span className="h-6 w-6 rounded bg-black text-white flex items-center justify-center font-mono text-[10px]">
                  w:
                </span>
                <span className="text-gray-400 text-xs font-mono ml-1">ATS</span>
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-4">
                Job boards &amp; auto-apply
              </h3>

              <ul className="space-y-3.5 text-xs text-gray-600">
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Only shows jobs that are already publicly posted</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>The exact same cookie-cutter resume sent everywhere</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>You land in an automated queue with 450+ candidates</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 2: Generic ChatGPT */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7 shadow-subtle flex flex-col justify-between text-left font-sans">
            <div>
              {/* Icon */}
              <div className="flex items-center gap-2 mb-4">
                <span className="h-6 w-6 rounded bg-gray-900 text-white flex items-center justify-center text-xs font-bold">
                  ⚡
                </span>
                <span className="text-gray-400 text-xs font-mono">ChatGPT / Prompt</span>
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-4">
                Generic ChatGPT
              </h3>

              <ul className="space-y-3.5 text-xs text-gray-600">
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Emails sound like automated AI slop that founders ignore</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>You have to research startups and find hiring contacts manually</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span>No visibility into hiring signals or tech team growth</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Card 3: Earlynix Copilot (Highlighted) */}
          <div className="rounded-2xl border-2 border-gray-900 bg-white p-6 sm:p-7 shadow-card flex flex-col justify-between text-left font-sans relative">
            <span className="absolute -top-3 right-6 px-2.5 py-0.5 rounded-full bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider">
              Earlynix
            </span>

            <div>
              {/* Icon */}
              <div className="flex items-center gap-2 mb-4">
                <span className="h-6 w-6 rounded bg-[#F47A20] text-white flex items-center justify-center text-xs font-bold">
                  ★
                </span>
                <span className="text-gray-900 font-bold text-xs">Earlynix Copilot</span>
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-4">
                Early Opportunity Intelligence
              </h3>

              <ul className="space-y-3.5 text-xs text-gray-900 font-medium">
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
                  <span>Uncovers pre-vacancy hiring signals before the public rush</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
                  <span>Identifies engineering leaders and verified tech stacks</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
                  <span>Prepares thoughtful, context-rich notes that earn replies</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Button below (Backdoor Style Pill) */}
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => scrollTo('#founding-50')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#111827] text-white font-sans text-sm font-semibold hover:bg-black transition-all shadow-pill active:scale-95 group"
          >
            <span className="flex items-center justify-center h-4 w-4 rounded bg-[#0A66C2] text-white text-[9px] font-bold">
              in
            </span>
            <span>Find my startup matches</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </Container>
    </section>
  );
};
