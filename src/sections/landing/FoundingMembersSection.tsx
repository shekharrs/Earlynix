import React from 'react';
import { Container } from '@/components/ui/Container';
import { WaitlistForm } from '@/features/waitlist/components/WaitlistForm';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';

export const FoundingMembersSection: React.FC = () => {
  return (
    <section id="founding-50" className="py-20 sm:py-28 bg-[#111318] text-white relative overflow-hidden">
      {/* Background radial warmth */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[600px] h-[600px] bg-gradient-to-b from-[#F47A20]/15 to-transparent blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Founding Member Value & Philosophy */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-sans font-semibold text-[#F47A20]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Limited to 50 Founding Members</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white tracking-tight leading-[1.12]">
              Be one of the first 50.
            </h2>

            <p className="text-base sm:text-lg text-gray-300 font-sans leading-relaxed">
              We&apos;re building Earlynix for early-career developers who want to discover high-growth startups before opportunities become crowded. Join our first 50 founding members, get free access throughout the beta, and help shape the product.
            </p>

            {/* Clear, compliant label */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 font-sans">
              <div className="flex items-center gap-2.5 text-[#F47A20] font-semibold text-sm">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Free beta access for the first 50 founding members.</span>
              </div>
              <p className="mt-1.5 text-xs text-gray-300 pl-7 leading-relaxed">
                No credit card required. As a founding member, you will get early access invites, personalized feedback sessions, and direct influence on upcoming features.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs sm:text-sm text-gray-300 font-sans">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Onboarding in small rolling cohorts for quality feedback.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Honest queue position confirmation upon registration.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Direct line to founders for feature requests and support.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Full Waitlist Form Card */}
          <div id="waitlist" className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 text-gray-900 shadow-popover border border-gray-200">
              <div className="mb-5 pb-4 border-b border-gray-100 text-left font-sans">
                <h3 className="text-xl font-bold text-gray-900">
                  Join the Founding Waitlist
                </h3>
                <p className="text-xs text-gray-500 mt-1">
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
