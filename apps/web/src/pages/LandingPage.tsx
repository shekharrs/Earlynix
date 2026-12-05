import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';
import { HeroSection } from '@/sections/landing/HeroSection';
import { ComparisonSection } from '@/sections/landing/ComparisonSection';
import { CapabilitiesGridSection } from '@/sections/landing/CapabilitiesGridSection';
import { SignalExplanationSection } from '@/sections/landing/SignalExplanationSection';
import { FAQSection } from '@/sections/landing/FAQSection';
import { FinalCTASection } from '@/sections/landing/FinalCTASection';
import { WaitlistModal } from '@/features/waitlist/components/WaitlistModal';

export const LandingPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      const element = document.getElementById(targetId);
      if (element) {
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const timer = window.setTimeout(() => {
          element.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          if (targetId === 'waitlist') {
            const emailInput = element.querySelector<HTMLInputElement>('input[type="email"]');
            emailInput?.focus({ preventScroll: true });
          }
        }, 100);
        return () => window.clearTimeout(timer);
      }
    }
  }, [location.hash]);

  const openWaitlistModal = (email?: string) => {
    setWaitlistEmail(email || '');
    setIsModalOpen(true);
  };
  const closeWaitlistModal = () => setIsModalOpen(false);

  return (
    <PageLayout onOpenWaitlist={() => openWaitlistModal()}>
      <SEO />
      {/* 1. Hero Section with Interactive Workspace Preview */}
      <HeroSection onJoinClick={openWaitlistModal} />

      {/* 2. Other Platforms vs Earlynix Comparison */}
      <ComparisonSection />

      {/* 3. Isometric Wireframe Capabilities Architecture */}
      <CapabilitiesGridSection />

      {/* 4. Clear Signal vs. Confirmed Opening Distinction */}
      <SignalExplanationSection />

      {/* 5. Interactive FAQ */}
      <FAQSection />

      {/* 6. First 50 Early Access CTA */}
      <FinalCTASection onJoinClick={openWaitlistModal} />

      {/* Global Waitlist Quick Modal */}
      <WaitlistModal
        isOpen={isModalOpen}
        onClose={closeWaitlistModal}
        initialEmail={waitlistEmail}
      />
    </PageLayout>
  );
};
