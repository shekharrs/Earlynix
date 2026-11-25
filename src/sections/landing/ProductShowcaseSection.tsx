import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GitBranch, UserCheck, CheckCircle2 } from 'lucide-react';

export const ProductShowcaseSection: React.FC = () => {
  return (
    <section id="ledger-showcase" className="py-20 sm:py-28 bg-white border-b border-brand-border">
      <Container size="lg">
        <SectionHeading
          badge="Product Architecture"
          title="Inside the Opportunity Signal Ledger."
          description="How Earlynix synthesizes verified company telemetry into structured, actionable opportunities for early-career developers."
        />

        {/* Detailed Breakdown Card */}
        <div className="rounded-card border border-brand-border bg-brand-paper/40 p-6 sm:p-10 shadow-subtle text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 5 cols: Editorial Explanation of the Ledger Pipeline */}
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono text-xs uppercase tracking-wider text-brand-forest font-semibold">
                Intelligence Synthesis Pipeline
              </span>

              <h3 className="font-display text-2xl sm:text-3xl font-medium text-brand-ink leading-tight">
                From raw ecosystem telemetry to personal relevance.
              </h3>

              <p className="text-sm text-brand-muted font-sans leading-relaxed">
                Every entry in the Earlynix Ledger is categorized, verified, and mapped against developer profiles. We never speculate or generate synthetic opportunities.
              </p>

              <div className="space-y-3.5 pt-2 text-xs font-sans">
                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded bg-brand-sage/60 text-brand-forest flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <strong className="text-brand-ink font-semibold block">Multi-Source Verification:</strong>
                    <span className="text-brand-muted">Aggregating public repo activity, leadership appointments, and verified company ATS feeds.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded bg-brand-sage/60 text-brand-forest flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <strong className="text-brand-ink font-semibold block">Strict Classification:</strong>
                    <span className="text-brand-muted">Categorized strictly as either a <em>Confirmed Vacancy</em> or a <em>Pre-Vacancy Signal</em>.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded bg-brand-sage/60 text-brand-forest flex items-center justify-center font-mono font-bold shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <strong className="text-brand-ink font-semibold block">Candidate Alignment:</strong>
                    <span className="text-brand-muted">Calculates skill, experience bracket (0–3 YOE), and location alignment to eliminate noise.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Interactive Ledger Inspector Card */}
            <div className="lg:col-span-7 bg-white rounded-card border border-brand-border p-5 sm:p-6 shadow-subtle space-y-4 font-sans">
              <div className="flex items-center justify-between pb-3 border-b border-brand-border text-xs">
                <span className="font-mono text-brand-muted uppercase">Sample Ledger Record: #SIG-8492</span>
                <span className="font-mono text-brand-forest bg-brand-sage/50 px-2 py-0.5 rounded font-semibold text-[11px]">
                  Status: Signal Verified
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-display text-lg font-medium text-brand-ink">
                    AuraScale Systems (Series Seed • $3.2M)
                  </h4>
                  <span className="text-xs font-mono font-bold text-brand-forest bg-brand-sage/30 px-2 py-0.5 rounded">
                    96% Candidate Fit
                  </span>
                </div>
                <p className="text-xs text-brand-muted mt-0.5 font-sans">
                  Observability &amp; Telemetry suite • Bengaluru / Remote
                </p>
              </div>

              <div className="p-3 bg-brand-paper/50 rounded-btn border border-brand-border text-xs space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-brand-ink">
                  <GitBranch className="h-3.5 w-3.5 text-brand-forest" />
                  <span>SIGNAL EVIDENCE DETECTED:</span>
                </div>
                <p className="text-brand-muted leading-relaxed text-[11px]">
                  &quot;Engineering leadership hired (ex-Postman VP). Core telemetry dashboard repository migrated to React 18 + TypeScript. No public advertisement posted.&quot;
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                <div className="border border-brand-border rounded-btn p-2.5 bg-brand-paper/20">
                  <span className="font-mono text-[10px] uppercase text-brand-muted block">Direct Contact Identified</span>
                  <span className="font-medium text-brand-ink text-xs flex items-center gap-1 mt-0.5">
                    <UserCheck className="h-3.5 w-3.5 text-brand-forest" /> VP Engineering (Bengaluru)
                  </span>
                </div>
                <div className="border border-brand-border rounded-btn p-2.5 bg-brand-paper/20">
                  <span className="font-mono text-[10px] uppercase text-brand-muted block">Recommended Action</span>
                  <span className="font-medium text-brand-forest text-xs flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Early Contextual Outreach
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
