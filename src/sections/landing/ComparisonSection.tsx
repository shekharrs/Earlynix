import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Check, X, ShieldAlert, Sparkles } from 'lucide-react';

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
    <section className="py-20 sm:py-28 bg-white border-b border-brand-border">
      <Container size="xl">
        <SectionHeading
          badge="Differentiation"
          title="Go beyond traditional job discovery."
          description="A clear, honest comparison of how Earlynix changes the way early-career developers discover, research, and reach startups."
        />

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-brand-border bg-white shadow-subtle overflow-hidden">
          {/* Header Row */}
          <div className="grid grid-cols-12 bg-brand-ivory border-b border-brand-border p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-brand-midnight">
            <div className="col-span-4 sm:col-span-4">Capability</div>
            <div className="col-span-4 sm:col-span-4 text-brand-text-muted">
              Traditional Job Boards
            </div>
            <div className="col-span-4 sm:col-span-4 text-brand-tangerine flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Earlynix Copilot</span>
            </div>
          </div>

          {/* Body Rows */}
          <div className="divide-y divide-brand-border-light">
            {comparisonData.map((item, idx) => (
              <div
                key={item.feature}
                className={`grid grid-cols-12 p-4 sm:p-5 text-xs sm:text-sm items-center transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-brand-ivory/30'
                }`}
              >
                {/* Feature Name */}
                <div className="col-span-4 sm:col-span-4 font-bold font-heading text-brand-midnight pr-2">
                  {item.feature}
                </div>

                {/* Traditional Platforms */}
                <div className="col-span-4 sm:col-span-4 text-brand-text-muted pr-2 flex items-start gap-1.5 sm:gap-2">
                  <X className="h-4 w-4 text-brand-error shrink-0 mt-0.5" />
                  <span className="leading-snug">{item.traditional}</span>
                </div>

                {/* Earlynix */}
                <div className="col-span-4 sm:col-span-4 font-medium text-brand-midnight flex items-start gap-1.5 sm:gap-2">
                  <Check className="h-4 w-4 text-brand-success shrink-0 mt-0.5 font-bold" />
                  <span className="leading-snug">{item.earlynix}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ethical Positioning Policy Note */}
        <div className="mt-8 max-w-3xl mx-auto rounded-xl bg-brand-ivory border border-brand-border p-4 flex items-start gap-3 text-xs text-brand-text-muted">
          <ShieldAlert className="h-4 w-4 text-brand-midnight shrink-0 mt-0.5" />
          <p>
            <strong>Transparent Discovery Policy:</strong> Earlynix does not claim exclusive access to &quot;hidden jobs&quot; or guaranteed hiring opportunities. A published vacancy is a confirmed listing; a hiring signal represents indicative data (e.g. funding, repo activity, or team growth), allowing you to research and connect proactively before an opportunity becomes saturated.
          </p>
        </div>
      </Container>
    </section>
  );
};
