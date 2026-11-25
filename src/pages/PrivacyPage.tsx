import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Container } from '@/components/ui/Container';
import { SEO } from '@/components/common/SEO';
import { siteConfig } from '@/config/site.config';
import { ShieldCheck, Mail } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <PageLayout>
      <SEO
        title="Privacy Policy"
        description="Learn how Earlynix handles and protects your waitlist data."
      />

      <div className="py-16 sm:py-24 bg-brand-ivory">
        <Container size="md">
          <div className="bg-white rounded-2xl border border-brand-border p-8 sm:p-12 shadow-subtle space-y-8 text-left">
            <div className="border-b border-brand-border-light pb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tangerine-light text-brand-tangerine text-xs font-semibold mb-3">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Privacy &amp; Data Protection</span>
              </div>
              <h1 className="text-3xl font-extrabold font-heading text-brand-midnight tracking-tight">
                Privacy Policy
              </h1>
              <p className="mt-2 text-sm text-brand-text-muted">
                Effective date: November 2026 • Earlynix Beta Platform
              </p>
            </div>

            <section className="space-y-3 text-sm text-brand-text leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-brand-midnight">1. Introduction</h2>
              <p>
                Earlynix (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy outlines what information we collect when you visit our landing page and join our founding waitlist, how we use it, and your choices regarding your data.
              </p>
            </section>

            <section className="space-y-3 text-sm text-brand-text leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-brand-midnight">2. Information We Collect</h2>
              <p>
                When you register for the Earlynix waitlist, we collect:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-brand-text-muted">
                <li><strong>Email address (Required):</strong> Used solely to notify you of your waitlist status, invite you to the private beta, and send vital service announcements.</li>
                <li><strong>Full name (Optional):</strong> Used to personalize our communications with you.</li>
                <li><strong>Years of experience (Optional):</strong> Used to assess cohort balance and tailor developer opportunity discovery.</li>
                <li><strong>Preferred role (Optional):</strong> Used to curate relevant role signals (e.g. Frontend, Backend, SDE).</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm text-brand-text leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-brand-midnight">3. How We Use Your Information</h2>
              <p>
                We use your information strictly for legitimate product purposes:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-brand-text-muted">
                <li>To manage your waitlist position and send founding cohort invitations.</li>
                <li>To invite you to test beta features and gather product feedback.</li>
                <li>To prevent abuse, spam submissions, and duplicate registrations.</li>
              </ul>
              <p className="font-semibold text-brand-midnight pt-2">
                We will never sell, rent, or monetize your personal data to third-party recruiters, advertisers, or lead brokers.
              </p>
            </section>

            <section className="space-y-3 text-sm text-brand-text leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-brand-midnight">4. Data Storage &amp; Security</h2>
              <p>
                Waitlist registrations are stored securely in Supabase PostgreSQL cloud infrastructure protected by Row Level Security (RLS) and serverless Cloudflare Pages Edge Functions. Privileged credentials are kept encrypted in edge secret stores and are never accessible via frontend client bundles.
              </p>
            </section>

            <section className="space-y-3 text-sm text-brand-text leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-brand-midnight">5. Your Rights &amp; Removal</h2>
              <p>
                You may request removal of your email and registration details from our waitlist at any time by contacting us directly.
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="inline-flex items-center text-sm font-semibold text-brand-tangerine hover:underline"
                >
                  <Mail className="h-4 w-4 mr-1.5" />
                  <span>{siteConfig.links.contactEmail}</span>
                </a>
              </div>
            </section>
          </div>
        </Container>
      </div>
    </PageLayout>
  );
};
