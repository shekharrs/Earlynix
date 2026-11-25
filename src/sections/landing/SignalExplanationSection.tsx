import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CheckCircle2, Zap, ShieldAlert } from 'lucide-react';

export const SignalExplanationSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-brand-paper border-b border-brand-border">
      <Container size="lg">
        <SectionHeading
          badge="Transparency & Truth"
          title="The essential distinction: Published Vacancies vs. Hiring Signals."
          description="Earlynix believes in radical transparency. We strictly distinguish between confirmed public listings and indicative organizational signals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch text-left">
          {/* Card 1: Published Vacancy */}
          <div className="rounded-card border border-brand-border bg-white p-6 sm:p-8 shadow-subtle flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-brand-border-subtle">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-brand-success border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed Public Vacancy
                </span>
                <span className="font-mono text-xs text-brand-muted">Type: Formal Listing</span>
              </div>

              <h3 className="font-display text-2xl font-medium text-brand-ink">
                A verified public opening
              </h3>

              <p className="text-sm text-brand-muted font-sans leading-relaxed">
                A published vacancy is an active, formally announced job opening posted directly on a company&apos;s career portal or applicant tracking system (ATS).
              </p>

              <div className="space-y-2.5 pt-2 text-xs font-sans text-brand-ink">
                <div className="flex items-start gap-2">
                  <span className="text-brand-success font-bold">✓</span>
                  <span><strong>Definite requirement:</strong> The company is actively interviewing candidates for a specific open seat.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-brand-success font-bold">✓</span>
                  <span><strong>Explicit terms:</strong> Specific experience requirements, technology stack, and compensation brackets.</span>
                </div>
                <div className="flex items-start gap-2 text-brand-muted">
                  <span className="text-brand-error font-bold">!</span>
                  <span><strong>The drawback:</strong> High applicant density. Popular openings often receive 300–600 applications within hours.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border-subtle text-xs text-brand-muted font-sans">
              <strong>Earlynix Role:</strong> Curates verified listings matching your specific stack to save hours of manual job board scanning.
            </div>
          </div>

          {/* Card 2: Potential Hiring Signal */}
          <div className="rounded-card border border-brand-forest/30 bg-white p-6 sm:p-8 shadow-subtle flex flex-col justify-between relative">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-brand-border-subtle">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-sage/60 text-brand-forest border border-brand-forest/20">
                  <Zap className="h-3.5 w-3.5" />
                  Potential Hiring Signal
                </span>
                <span className="font-mono text-xs text-brand-muted">Type: Ecosystem Momentum</span>
              </div>

              <h3 className="font-display text-2xl font-medium text-brand-ink">
                Verifiable organizational momentum
              </h3>

              <p className="text-sm text-brand-muted font-sans leading-relaxed">
                A hiring signal is empirical evidence that an engineering team is growing or shifting—such as fresh venture funding, new engineering leads, or repo expansions.
              </p>

              <div className="space-y-2.5 pt-2 text-xs font-sans text-brand-ink">
                <div className="flex items-start gap-2">
                  <span className="text-brand-forest font-bold">✓</span>
                  <span><strong>Timing advantage:</strong> Discover growing teams 2–4 weeks before public postings are inundated with applications.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-brand-forest font-bold">✓</span>
                  <span><strong>Context-rich outreach:</strong> Reach out to decision-makers with specific reference to their team&apos;s latest initiatives.</span>
                </div>
                <div className="flex items-start gap-2 text-brand-muted">
                  <span className="text-brand-forest font-bold font-mono">i</span>
                  <span><strong>Crucial clarification:</strong> A hiring signal is <em>never a guaranteed job opening</em> or a confirmed offer.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-brand-border-subtle text-xs text-brand-muted font-sans">
              <strong>Earlynix Role:</strong> Surfaces evidence provenance and suggests relevant engineering contacts for thoughtful exploration.
            </div>
          </div>
        </div>

        {/* Ethical commitment */}
        <div className="mt-8 rounded-btn bg-white border border-brand-border p-4 flex items-start gap-3 text-xs text-brand-muted text-left">
          <ShieldAlert className="h-4 w-4 text-brand-forest shrink-0 mt-0.5" />
          <p>
            <strong>Zero False Advertising Policy:</strong> Earlynix will never advertise potential opportunities as confirmed jobs. We believe software developers deserve honest data, verified provenance, and clear expectations at all times.
          </p>
        </div>
      </Container>
    </section>
  );
};
