import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';

export const TermsPage: React.FC = () => {
  return (
    <PageLayout>
      <SEO
        title="Terms of Service | Earlynix"
        description="Review the terms and conditions for Earlynix waitlist participation."
      />

      <div className="py-16 sm:py-24 text-left">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[760px] space-y-8">
            <div className="border-b border-mist-faint pb-6">
              <h1 className="text-mist text-3xl sm:text-4xl font-normal font-serif">
                Terms of Service
              </h1>
              <p className="mt-2 text-[15px] text-[rgba(232,233,247,0.65)] font-sans">
                Effective date: 2026 • Earlynix Platform
              </p>
            </div>

            <section className="space-y-3 text-[16px] text-[rgba(232,233,247,0.85)] leading-relaxed font-sans">
              <h2 className="text-[20px] font-semibold text-mist font-sans">1. Nature of Service</h2>
              <p>
                Earlynix is an opportunity discovery copilot for early-career developers in India. Joining the waitlist reserves your place for early beta testing and does not constitute a guaranteed job offer or employment contract.
              </p>
            </section>

            <section className="space-y-3 text-[16px] text-[rgba(232,233,247,0.85)] leading-relaxed font-sans">
              <h2 className="text-[20px] font-semibold text-mist font-sans">2. Signals vs. Vacancies</h2>
              <p>
                Hiring signals represent verifiable indicators of startup momentum (such as funding rounds or team growth) and are not confirmed job listings. Earlynix does not guarantee hiring outcomes or interview scheduling.
              </p>
            </section>

            <section className="space-y-3 text-[16px] text-[rgba(232,233,247,0.85)] leading-relaxed font-sans">
              <h2 className="text-[20px] font-semibold text-mist font-sans">3. Contact</h2>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a href="mailto:hello@earlynix.com" className="text-tangerine underline underline-offset-4">
                  hello@earlynix.com
                </a>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};
