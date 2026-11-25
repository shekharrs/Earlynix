import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/sections/landing/HeroSection';
import { ProblemSection } from '@/sections/landing/ProblemSection';
import { OpportunityDiscoverySection } from '@/sections/landing/OpportunityDiscoverySection';
import { ProductShowcaseSection } from '@/sections/landing/ProductShowcaseSection';
import { HowItWorksSection } from '@/sections/landing/HowItWorksSection';
import { SignalExplanationSection } from '@/sections/landing/SignalExplanationSection';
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
      {/* 2. Editorial Hero */}
      <HeroSection onJoinClick={openWaitlistModal} />

      {/* 3. Problem Statement */}
      <ProblemSection />

      {/* 4. Opportunity Discovery Explanation */}
      <OpportunityDiscoverySection />

      {/* 5. Product-Interface Showcase */}
      <ProductShowcaseSection />

      {/* 6. How Earlynix Works */}
      <HowItWorksSection />

      {/* 7. Published Vacancy vs. Hiring Signal Explanation */}
      <SignalExplanationSection />

      {/* 8. Founding Members and Waitlist */}
      <FoundingMembersSection />

      {/* 9. FAQ */}
      <FAQSection />

      {/* 10. Final CTA */}
      <FinalCTASection onJoinClick={openWaitlistModal} />

      {/* Global Accessible Waitlist Modal */}
      <WaitlistModal isOpen={isModalOpen} onClose={closeWaitlistModal} />
    </PageLayout>
  );
};
