import React from 'react';
import { Container } from '@/components/ui/Container';
import { WaitlistForm } from '@/features/waitlist/components/WaitlistForm';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export const FoundingMembersSection: React.FC = () => {
  return (
    <section id="founding-50" className="py-20 sm:py-28 bg-white border-b border-brand-border">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center text-left">
          {/* Left Column: Founding Member Value & Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-sage/60 border border-brand-forest/20 text-xs font-sans font-semibold text-brand-forest">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Limited Founding Cohort</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-brand-ink tracking-tight leading-tight">
              Be one of the first 50.
            </h2>

            <p className="text-base sm:text-lg text-brand-muted font-sans leading-relaxed">
              We&apos;re building Earlynix for developers who want to approach their job search differently. Join our first 50 founding members, get free access throughout the beta, and help shape the product.
            </p>

            {/* Clear, compliant label */}
            <div className="rounded-card bg-brand-paper p-5 border border-brand-border space-y-2">
              <div className="flex items-center gap-2.5 text-brand-forest font-semibold text-sm font-sans">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Free beta access for the first 50 founding members.</span>
              </div>
              <p className="text-xs text-brand-muted pl-7 leading-relaxed font-sans">
                No credit card required. As a founding member, you will get early access invites, personalized feedback sessions, and direct influence on upcoming opportunity discovery features.
              </p>
            </div>

            <div className="space-y-3 pt-1 text-sm font-sans text-brand-muted">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-brand-forest shrink-0" />
                <span>Onboarding in small rolling cohorts for quality feedback.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-brand-forest shrink-0" />
                <span>Transparent queue confirmation upon registration.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-brand-forest shrink-0" />
                <span>Direct channel to founders for feature requests and feedback.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Waitlist Form Card */}
          <div id="waitlist" className="lg:col-span-6">
            <div className="bg-brand-paper/50 rounded-card p-6 sm:p-8 text-brand-ink shadow-card border border-brand-border">
              <div className="mb-5 pb-4 border-b border-brand-border text-left">
                <h3 className="text-xl font-display font-medium text-brand-ink">
                  Join the Founding Waitlist
                </h3>
                <p className="text-xs text-brand-muted mt-1 font-sans">
                  Reserve your place in the first 50 beta cohort. Email is the only required field.
                </p>
              </div>

              <WaitlistForm variant="inline" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
