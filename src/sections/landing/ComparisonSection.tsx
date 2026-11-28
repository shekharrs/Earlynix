import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Check, X, ShieldAlert, Command } from 'lucide-react';

export const ComparisonSection: React.FC = () => {
  const comparisonData = [
    {
      feature: 'Opportunity Scope',
      traditional: 'Primarily focus on published public vacancies',
      earlynix: 'Combines verified public vacancies with observable pre-vacancy hiring signals',
    },
    {
      feature: 'Company Research',
      traditional: 'Difficult to discover smaller, high-growth startups and seed-stage teams',
      earlynix: 'Surfaces growing startups based on funding, headcount velocity, and tech stacks',
    },
    {
      feature: 'Professional Contacts',
      traditional: 'Requires candidates to find hiring managers and founders independently',
      earlynix: 'Directly connects company research with relevant engineering leaders and founders',
    },
    {
      feature: 'Candidate Outreach',
      traditional: 'Offers no context for personalization, leading to generic spam',
      earlynix: 'Prepares tailored outreach referencing verified technology shifts and team momentum',
    },
    {
      feature: 'Search Management',
      traditional: 'Fragmented across job boards, scattered spreadsheets, and email inboxes',
      earlynix: 'Keeps company discoveries, outreach threads, and applications organized in one copilot',
    },
  ];

  return (
    <section id="why-earlynix" className="py-14 sm:py-20 lg:py-28 bg-white border-b border-brand-border relative overflow-hidden">
      {/* Background radial warmth */}
      <div
        className="pointer-events-none absolute -top-40 left-1/3 w-[600px] h-[400px] bg-gradient-to-b from-[#F47A38]/5 via-transparent to-transparent blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <SectionHeading
          badge="Differentiation"
          title="Go beyond traditional job discovery."
          description="A clear, honest comparison of how Earlynix changes the way early-career developers discover, research, and reach startups."
        />

        {/* Mobile Horizontal Scroll Cue */}
        <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-brand-text-muted mb-2 px-1">
          <span>Swipe horizontally to compare</span>
          <span className="text-brand-tangerine animate-pulse font-bold">&rarr;</span>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-brand-border bg-white shadow-card overflow-x-auto">
          <div className="min-w-[620px] sm:min-w-full">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-x-3 sm:gap-x-6 bg-[#F8F7F3] border-b border-brand-border p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-brand-midnight items-center">
              <div className="col-span-4">Capability</div>
              <div className="col-span-4 text-brand-text-muted">
                Traditional Job Boards
              </div>
              <div className="col-span-4 flex items-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#EA5A18] via-[#F47A38] to-[#FF8E43] text-white shadow-sm normal-case font-heading text-xs font-bold whitespace-nowrap">
                  <Command className="h-3.5 w-3.5 text-white shrink-0" />
                  <span>Earlynix Copilot</span>
                </span>
              </div>
            </div>

            {/* Body Rows */}
            <div className="divide-y divide-brand-border-light">
              {comparisonData.map((item, idx) => (
                <div
                  key={item.feature}
                  className={`grid grid-cols-12 gap-x-3 sm:gap-x-6 p-4 sm:p-5 text-xs sm:text-sm items-center transition-colors hover:bg-[#FDF2EC]/40 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFAF8]'
                  }`}
                >
                  {/* Feature Name */}
                  <div className="col-span-4 font-bold font-heading text-brand-midnight">
                    {item.feature}
                  </div>

                  {/* Traditional Platforms */}
                  <div className="col-span-4 text-brand-text-muted flex items-start gap-1.5 sm:gap-2">
                    <X className="h-4 w-4 text-brand-error shrink-0 mt-0.5" />
                    <span className="leading-snug">{item.traditional}</span>
                  </div>

                  {/* Earlynix */}
                  <div className="col-span-4 font-medium text-brand-midnight flex items-start gap-1.5 sm:gap-2">
                    <Check className="h-4 w-4 text-brand-success shrink-0 mt-0.5 font-bold" />
                    <span className="leading-snug">{item.earlynix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ethical Positioning Policy Note */}
        <div className="mt-8 max-w-3xl mx-auto rounded-2xl bg-[#F8F7F3] border border-brand-border p-4 sm:p-5 flex items-start gap-3.5 text-xs text-brand-text-muted shadow-subtle text-left">
          <div className="h-7 w-7 rounded-lg bg-white border border-brand-border flex items-center justify-center shrink-0 mt-0.5">
            <ShieldAlert className="h-4 w-4 text-brand-midnight" />
          </div>
          <p className="leading-relaxed">
            <strong className="text-brand-midnight">Transparent Discovery Policy:</strong> Earlynix does not claim exclusive access to &quot;hidden jobs&quot; or guaranteed hiring opportunities. A published vacancy is a confirmed listing; a hiring signal represents indicative data (e.g. funding, repo activity, or team growth), allowing you to research and connect proactively before an opportunity becomes saturated.
          </p>
        </div>
      </Container>
    </section>
  );
};
