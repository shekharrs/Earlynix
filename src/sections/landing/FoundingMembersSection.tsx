import React from 'react';
import { Container } from '@/components/ui/Container';
import { WaitlistForm } from '@/features/waitlist/components/WaitlistForm';
import { Shield, CheckCircle2, Zap } from 'lucide-react';

export const FoundingMembersSection: React.FC = () => {
  return (
    <section id="founding-50" className="py-12 sm:py-20 lg:py-28 bg-[#0a0a0a] text-white relative overflow-hidden border-b border-border">
      {/* Decorative background radial warmth */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[600px] h-[600px] bg-hero-glow opacity-60 blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Founding Member Value & Philosophy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card backdrop-blur-md border border-border text-xs font-mono font-medium text-site-blue-400">
              <Shield className="size-3.5" />
              <span>Limited Founding Cohort • India First</span>
            </div>

            <h2 className="text-2xl min-[400px]:text-3xl sm:text-5xl lg:text-[52px] font-[510] font-sans tracking-[-0.022em] leading-[1.15]">
              Be one of the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-site-blue-400">
                first 50.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-sans">
              We&apos;re building Earlynix for developers at all experience levels who want to take control of their career trajectory. Join our first 50 members for complimentary early access and help shape the product directly with your feedback.
            </p>

            {/* Live Cohort Status Bar */}
            <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 space-y-3 shadow-card">
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:items-center justify-between gap-1 text-xs">
                <span className="font-medium text-foreground flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                  Cohort 1 Capacity
                </span>
                <span className="font-mono text-site-blue-400 font-medium">
                  42 / 50 claimed (8 spots left)
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden relative">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-site-blue-400 to-site-blue-600 shadow-[0_0_12px_rgba(48,128,255,0.4)] transition-all duration-500"
                  style={{ width: '84%' }}
                />
              </div>

              <p className="text-xs text-muted-foreground pt-1 leading-relaxed">
                No credit card required. Founding members receive prioritized onboarding invites, personalized opportunity matching, and direct roadmap input.
              </p>
            </div>

            {/* Founding Perks Grid */}
            <div className="space-y-3 pt-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="size-6 rounded-md bg-emerald-950 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800">
                  <CheckCircle2 className="size-3.5" />
                </div>
                <span>Complimentary early access for our first 50 members.</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="size-6 rounded-md bg-emerald-950 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-800">
                  <Zap className="size-3.5" />
                </div>
                <span>Early access to pre-vacancy signals and verified ATS job feeds.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Waitlist Registration Form */}
          <div id="waitlist" className="lg:col-span-6 w-full max-w-md mx-auto lg:max-w-none scroll-mt-24">
            <WaitlistForm variant="card" />
          </div>
        </div>
      </Container>
    </section>
  );
};
