import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SEO } from '@/components/common/SEO';

export const PrivacyPage: React.FC = () => {
  return (
    <PageLayout>
      <SEO
        title="Privacy Policy | Earlynix"
        description="Learn how Earlynix handles and protects your waitlist data."
      />

      <div className="py-16 sm:py-24 text-left">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[760px] space-y-8">
            <div className="border-b border-mist-faint pb-6">
              <h1 className="text-mist text-3xl sm:text-4xl font-normal font-serif">
                Privacy Policy
              </h1>
              <p className="mt-2 text-[15px] text-[rgba(232,233,247,0.65)] font-sans">
                Effective date: 2026 • Earlynix Platform
              </p>
            </div>

            <section className="space-y-3 text-[16px] text-[rgba(232,233,247,0.85)] leading-relaxed font-sans">
              <h2 className="text-[20px] font-semibold text-mist font-sans">1. Information We Collect</h2>
              <p>
                When you register for the Earlynix waitlist, we collect your email address. You may optionally provide your name, years of experience, and preferred engineering stack.
              </p>
            </section>

            <section className="space-y-3 text-[16px] text-[rgba(232,233,247,0.85)] leading-relaxed font-sans">
              <h2 className="text-[20px] font-semibold text-mist font-sans">2. How We Use It</h2>
              <p>
                We use your email only to send beta updates, notify you when your early access cohort opens, and invite you to test new features. We never sell, rent, or share your email with recruiters or third-party lead brokers.
              </p>
            </section>

            <section className="space-y-3 text-[16px] text-[rgba(232,233,247,0.85)] leading-relaxed font-sans">
              <h2 className="text-[20px] font-semibold text-mist font-sans">3. Contact</h2>
              <p>
                For any privacy questions or data deletion requests, contact us at{' '}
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
