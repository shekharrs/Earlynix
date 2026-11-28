import React from 'react';
import { Container } from '@/components/ui/Container';
import { WaitlistForm } from '@/features/waitlist/components/WaitlistForm';
import { Shield, CheckCircle2, Mail, Zap } from 'lucide-react';

export const FoundingMembersSection: React.FC = () => {
  return (
    <section id="founding-50" className="py-20 sm:py-28 bg-[#171B35] text-white relative overflow-hidden">
      {/* Decorative background radial warmth */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[600px] h-[600px] bg-gradient-to-b from-[#F47A38]/18 via-[#F47A38]/5 to-transparent blur-3xl -z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-0 w-[500px] h-[500px] bg-gradient-to-t from-indigo-500/10 via-transparent to-transparent blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Founding Member Value & Philosophy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-[#F47A38]">
              <Shield className="h-3.5 w-3.5" />
              <span>Limited Founding Cohort • India First</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold font-heading tracking-tight leading-[1.12]">
              Be one of the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-200 to-[#F47A38]">
                first 50.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-sans">
              We&apos;re building Earlynix for developers who want to take control of their career trajectory. Join our first 50 founding members, get free access throughout the beta, and help shape the product directly with the founders.
            </p>

            {/* Live Cohort Status Bar */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Cohort 1 Capacity
                </span>
                <span className="font-mono text-[#F47A38] font-bold">
                  42 / 50 claimed (8 spots left)
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2 sm:h-2.5 rounded-full bg-white/10 overflow-hidden relative">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 via-[#F47A38] to-[#EA5A18] shadow-[0_0_12px_rgba(244,122,56,0.4)] transition-all duration-500"
                  style={{ width: '84%' }}
                />
              </div>

              <p className="text-xs text-gray-300 pt-1 leading-relaxed">
                No credit card required. Founding members receive prioritized onboarding invites, personalized opportunity matching, and direct roadmap input.
              </p>
            </div>

            {/* Founding Perks Grid */}
            <div className="space-y-3 pt-1 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-md bg-emerald-400/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-400/20">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <span>Free beta access throughout the cohort period.</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-md bg-emerald-400/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-400/20">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <span>Direct email access to the founders with replies within 24 hours.</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-6 w-6 rounded-md bg-emerald-400/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-400/20">
                  <Zap className="h-3.5 w-3.5" />
                </div>
                <span>Early access to pre-vacancy signals and verified ATS job feeds.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Waitlist Form Card */}
          <div id="waitlist" className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-brand-text shadow-popover border border-brand-border relative overflow-hidden">
              {/* Signature Gradient Header Accent Bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#EA5A18] via-[#F47A38] to-[#FF8E43]" />

              <div className="mb-5 pb-4 border-b border-brand-border-light text-left">
                <h3 className="text-xl font-bold font-heading text-brand-midnight">
                  Join the Founding Waitlist
                </h3>
                <p className="text-xs text-brand-text-muted mt-1">
                  Fill in your details below to register for the first 50 beta cohort.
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
