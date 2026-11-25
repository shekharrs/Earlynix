import React from 'react';
import { WaitlistForm } from '@/features/waitlist/components/WaitlistForm';

export const FinalCTASection: React.FC = () => {
  return (
    <section id="final-cta" className="py-20 sm:py-28 text-left border-t border-mist-faint/30">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-mist max-w-[800px]">
          Stop searching only where everyone else is searching.
        </h2>

        <p className="text-[18px] sm:text-[20px] text-[rgba(232,233,247,0.8)] leading-[1.6] max-w-[60ch]">
          Join our first 50 founding members for free beta access and help shape the product.
        </p>

        <div className="pt-2 max-w-[620px]">
          <WaitlistForm idPrefix="final" />
        </div>
      </div>
    </section>
  );
};
