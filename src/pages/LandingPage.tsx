import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/sections/landing/HeroSection';
import { TimingGapSection } from '@/sections/landing/TimingGapSection';
import { HowItWorksSection } from '@/sections/landing/HowItWorksSection';
import { JobVsSignalSection } from '@/sections/landing/JobVsSignalSection';
import { FAQSection } from '@/sections/landing/FAQSection';
import { FinalCTASection } from '@/sections/landing/FinalCTASection';

export const LandingPage: React.FC = () => {
  return (
    <PageLayout>
      <SEO
        title="Earlynix — Your next opportunity might not be on a job board yet"
        description="Earlynix helps developers with 0-3 years of experience discover growing startups, verified openings and early hiring signals before the crowd."
      />
      {/* Hero with Timeline */}
      <HeroSection />

      {/* 1. The timing gap */}
      <TimingGapSection />

      {/* 2. How it works */}
      <HowItWorksSection />

      {/* 3. Published job vs hiring signal */}
      <JobVsSignalSection />

      {/* 4. FAQ */}
      <FAQSection />

      {/* 5. Final CTA */}
      <FinalCTASection />
    </PageLayout>
  );
};
