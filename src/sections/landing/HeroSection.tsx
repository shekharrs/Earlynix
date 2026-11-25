import React from 'react';
import { WaitlistForm } from '@/features/waitlist/components/WaitlistForm';
import { TimingTimeline } from '@/components/timeline/TimingTimeline';

export const HeroSection: React.FC = () => {
  return (
    <section className="pt-8 pb-16 sm:pt-14 sm:pb-22 text-left">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Headline: Instrument Serif, max ~14 words, fluid size clamp */}
        <h1 className="hero-headline text-mist max-w-[850px]">
          Your next opportunity might not be on a job board yet.
        </h1>

        {/* Supporting paragraph: Instrument Sans, 18px, max 60ch */}
        <p className="text-[18px] sm:text-[20px] text-[rgba(232,233,247,0.8)] leading-[1.6] max-w-[60ch]">
          Earlynix helps developers with 0-3 years of experience discover growing startups, verified openings and early hiring signals before the crowd.
        </p>

        {/* Waitlist Form: email only + CTA + consent note */}
        <div className="pt-2 max-w-[620px]">
          <WaitlistForm idPrefix="hero" />
        </div>

        {/* Memorable Element: The Timing Timeline (Full Width) */}
        <div className="pt-6 sm:pt-10">
          <TimingTimeline />
        </div>
      </div>
    </section>
  );
};
