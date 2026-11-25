import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/sections/landing/HeroSection';
import { ProblemSection } from '@/sections/landing/ProblemSection';
import { ComparisonSection } from '@/sections/landing/ComparisonSection';
import { HowItWorksSection } from '@/sections/landing/HowItWorksSection';
import { SlopCritiqueSection } from '@/sections/landing/SlopCritiqueSection';
import { FoundingMembersSection } from '@/sections/landing/FoundingMembersSection';
import { FAQSection } from '@/sections/landing/FAQSection';
import { FinalCTASection } from '@/sections/landing/FinalCTASection';
import { WaitlistModal } from '@/features/waitlist/components/WaitlistModal';

export const LandingPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openWaitlistModal = () => setIsModalOpen(true);
  const closeWaitlistModal = () => setIsModalOpen(false);

  return (
    <PageLayout onOpenWaitlist={openWaitlistModal}>
      <SEO />

      {/* 1. Hero with Floating Startup Icons & Pill Input */}
      <HeroSection onJoinClick={openWaitlistModal} />

      {/* 2. Problem: ATS Queue (Yours, 1 of 1,284) vs Direct Founder Email */}
      <ProblemSection />

      {/* 3. 3-Way Comparison: Job Boards vs ChatGPT vs Earlynix */}
      <ComparisonSection />

      {/* 4. How It Works: 4-Step iOS Chat Flow */}
      <HowItWorksSection />

      {/* 5. Dark Mode Section: "Humanized emails. Not AI slop." Email Critique */}
      <SlopCritiqueSection />

      {/* 6. Founding 50 Members Charter & Full Waitlist Form */}
      <FoundingMembersSection />

      {/* 7. Questions, answered. (Hairline Accordion FAQ) */}
      <FAQSection />

      {/* 8. Pre-Footer Warm Card with Device Mockup & AI Referral Pills */}
      <FinalCTASection onJoinClick={openWaitlistModal} />

      {/* Global Accessible Waitlist Modal */}
      <WaitlistModal isOpen={isModalOpen} onClose={closeWaitlistModal} />
    </PageLayout>
  );
};
