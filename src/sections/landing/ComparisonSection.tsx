import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Check, X, Command } from 'lucide-react';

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
    <section id="why-earlynix" className="py-14 sm:py-20 lg:py-28 bg-background border-b border-border relative overflow-hidden">
      {/* Background radial warmth */}
      <div
        className="pointer-events-none absolute -top-40 left-1/3 w-[600px] h-[400px] bg-hero-glow blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <SectionHeading
          badge="Comparison"
          title="Go beyond traditional job discovery."
          description="A clear, honest comparison of how Earlynix changes the way early-career developers discover, research, and reach startups."
        />

        {/* Mobile Horizontal Scroll Cue */}
        <div className="sm:hidden flex items-center justify-end gap-1 text-[11px] font-mono text-muted-foreground mb-2 px-1">
          <span>Swipe horizontally to compare</span>
          <span className="text-site-blue-400 animate-pulse font-bold">&rarr;</span>
        </div>

        {/* Comparison Table */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-border bg-card shadow-card overflow-x-auto">
          <div className="min-w-[620px] sm:min-w-full">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-x-3 sm:gap-x-6 bg-[#111111] border-b border-border p-4 sm:p-5 text-xs font-[510] uppercase tracking-wider text-foreground items-center">
              <div className="col-span-4">Capability</div>
              <div className="col-span-4 text-muted-foreground">
                Traditional Job Boards
              </div>
              <div className="col-span-4 flex items-center">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-black font-[510] normal-case text-xs shadow-sm">
                  <Command className="size-3.5 text-black shrink-0" />
                  <span>Earlynix Copilot</span>
                </span>
              </div>
            </div>

            {/* Body Rows */}
            <div className="divide-y divide-border/60">
              {comparisonData.map((item, idx) => (
                <div
                  key={item.feature}
                  className={`grid grid-cols-12 gap-x-3 sm:gap-x-6 p-4 sm:p-5 text-xs sm:text-sm items-center transition-colors hover:bg-secondary/40 ${
                    idx % 2 === 0 ? 'bg-card' : 'bg-[#161616]'
                  }`}
                >
                  <div className="col-span-4 font-[510] text-foreground text-left">
                    {item.feature}
                  </div>
                  <div className="col-span-4 text-muted-foreground flex items-start gap-2 text-left">
                    <span className="flex size-4.5 items-center justify-center rounded-full bg-secondary text-muted-foreground shrink-0 mt-0.5 border border-border">
                      <X className="size-3 stroke-[2.5]" />
                    </span>
                    <span className="leading-snug">{item.traditional}</span>
                  </div>
                  <div className="col-span-4 text-foreground flex items-start gap-2 text-left">
                    <span className="flex size-4.5 items-center justify-center rounded-full bg-emerald-950 text-emerald-400 shrink-0 mt-0.5 border border-emerald-800">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                    <span className="leading-snug font-[400]">{item.earlynix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
