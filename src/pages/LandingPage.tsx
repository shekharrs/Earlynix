import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/sections/landing/HeroSection';
import { ProblemSection } from '@/sections/landing/ProblemSection';
import { HowItWorksSection } from '@/sections/landing/HowItWorksSection';
import { ComparisonSection } from '@/sections/landing/ComparisonSection';
import { FoundingMembersSection } from '@/sections/landing/FoundingMembersSection';
import { FAQSection } from '@/sections/landing/FAQSection';
import { FinalCTASection } from '@/sections/landing/FinalCTASection';
import { WaitlistModal } from '@/features/waitlist/components/WaitlistModal';

export const LandingPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState('');

  const openWaitlistModal = (email?: string) => {
    setWaitlistEmail(email || '');
    setIsModalOpen(true);
  };
  const closeWaitlistModal = () => setIsModalOpen(false);

  return (
    <PageLayout onOpenWaitlist={() => openWaitlistModal()}>
      <SEO />
      <HeroSection onJoinClick={openWaitlistModal} />
      <ProblemSection />
      <HowItWorksSection />
      <ComparisonSection />
      <FoundingMembersSection />
      <FAQSection />
      <FinalCTASection onJoinClick={() => openWaitlistModal()} />

      {/* Global Waitlist Quick Modal */}
      <WaitlistModal
        isOpen={isModalOpen}
        onClose={closeWaitlistModal}
        initialEmail={waitlistEmail}
      />
    </PageLayout>
  );
};
