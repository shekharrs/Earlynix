import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckCircle2, Zap, ShieldAlert, Clock, Lock } from 'lucide-react';

export const SignalExplanationSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#F8F7F3] border-b border-brand-border relative overflow-hidden">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-b from-[#F47A38]/6 via-transparent to-transparent blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <SectionHeading
          badge="Transparency & Truth"
          title="The essential distinction: Published Vacancies vs. Hiring Signals."
          description="Earlynix believes in radical transparency. We strictly distinguish between confirmed public listings and indicative organizational signals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch text-left">
          {/* Card 1: Published Vacancy */}
          <div className="rounded-2xl border border-brand-border bg-white p-6 sm:p-8 shadow-card flex flex-col justify-between hover:border-gray-300 transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-brand-border-light">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-brand-success border border-emerald-200 shadow-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed Public Vacancy
                </span>
                <span className="font-mono text-xs text-brand-text-muted">Type: Formal Listing</span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-brand-midnight">
                A verified public opening
              </h3>

              <p className="text-sm text-brand-text-muted font-sans leading-relaxed">
                A published vacancy is an active, formally announced job opening posted directly on a company&apos;s career portal or applicant tracking system (ATS).
              </p>

              <div className="space-y-3 pt-2 text-xs font-sans text-brand-midnight">
                <div className="flex items-start gap-2.5">
                  <span className="text-brand-success font-bold mt-0.5">✓</span>
                  <span><strong>Definite requirement:</strong> The company is actively interviewing candidates for a specific open seat.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-brand-success font-bold mt-0.5">✓</span>
                  <span><strong>Explicit terms:</strong> Specific experience requirements, technology stack, and compensation brackets.</span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-text-muted">
                  <span className="text-brand-error font-bold mt-0.5">!</span>
                  <span><strong>The drawback:</strong> High applicant density. Popular openings often receive 300–600 applications within hours.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border-light text-xs text-brand-text-muted font-sans flex items-center justify-between">
              <div><strong>Earlynix Role:</strong> Curates verified listings matching your specific stack to eliminate noise.</div>
            </div>
          </div>

          {/* Card 2: Potential Hiring Signal */}
          <div className="rounded-2xl border border-[#F47A38]/30 bg-white p-6 sm:p-8 shadow-card flex flex-col justify-between relative hover:border-[#F47A38]/60 transition-all">
            {/* Top gradient highlight strip */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#EA5A18] via-[#F47A38] to-[#FF8E43] rounded-t-2xl" />

            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3.5 border-b border-brand-border-light">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FDF2EC] text-[#F47A38] border border-[#F47A38]/30 shadow-xs">
                  <Zap className="h-3.5 w-3.5" />
                  Potential Hiring Signal
                </span>
                <span className="font-mono text-xs text-[#F47A38] font-medium flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Pre-Vacancy Window
                </span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-brand-midnight">
                Verifiable organizational momentum
              </h3>

              <p className="text-sm text-brand-text-muted font-sans leading-relaxed">
                A hiring signal is empirical evidence that an engineering team is growing or shifting—such as fresh venture funding, new engineering leads, or repo expansions.
              </p>

              <div className="space-y-3 pt-2 text-xs font-sans text-brand-midnight">
                <div className="flex items-start gap-2.5">
                  <span className="text-[#F47A38] font-bold mt-0.5">✓</span>
                  <span><strong>Timing advantage:</strong> Discover growing teams 2–4 weeks before public postings are inundated with applicants.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="text-[#F47A38] font-bold mt-0.5">✓</span>
                  <span><strong>Context-rich outreach:</strong> Reach out to decision-makers with specific reference to their team&apos;s latest initiatives.</span>
                </div>
                <div className="flex items-start gap-2.5 text-brand-text-muted">
                  <span className="text-[#F47A38] font-bold font-mono mt-0.5">i</span>
                  <span><strong>Crucial clarification:</strong> A hiring signal is <em>never a guaranteed job opening</em> or a confirmed offer.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border-light text-xs text-brand-text-muted font-sans flex items-center justify-between">
              <div><strong>Earlynix Role:</strong> Surfaces evidence provenance and suggests relevant engineering contacts for direct exploration.</div>
            </div>
          </div>
        </div>

        {/* Ethical Commitment Banner */}
        <div className="mt-8 rounded-2xl bg-white border border-brand-border p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-text-muted text-left shadow-subtle">
          <div className="flex items-start gap-3">
            <div className="h-8 w-8 rounded-lg bg-[#FDF2EC] text-[#F47A38] flex items-center justify-center shrink-0 border border-[#F47A38]/20 mt-0.5">
              <ShieldAlert className="h-4 w-4" />
            </div>
            <p className="leading-relaxed">
              <strong className="text-brand-midnight">Zero False Advertising Policy:</strong> Earlynix will never advertise potential opportunities as confirmed jobs. We believe software developers deserve honest data, verified provenance, and clear expectations at all times.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            <Lock className="h-3 w-3" />
            <span>Zero scraping of private credentials</span>
          </div>
        </div>
      </Container>
    </section>
  );
};
