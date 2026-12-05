import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { Container } from '@/components/ui/Container';
import { SEO } from '@/components/common/SEO';
import { siteConfig } from '@/config/site.config';
import { ArrowLeft, ShieldCheck, Mail } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <PageLayout>
      <SEO
        title="Privacy Policy"
        description="Learn how Earlynix handles and protects your waitlist data."
      />

      <div className="pt-20 pb-12 sm:pt-28 sm:pb-24 bg-background overflow-x-clip">
        <Container size="md">
          <div className="bg-card rounded-2xl border border-border p-5 sm:p-10 lg:p-12 shadow-subtle space-y-7 sm:space-y-8 text-left">
            <div className="border-b border-border/60 pb-6">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-mono text-zinc-400 hover:text-white transition-colors mb-4"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>Back to home</span>
              </Link>
              <div className="block">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-site-blue-400 border border-border text-xs font-semibold mb-3">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Privacy &amp; Data Protection</span>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
                Privacy Policy
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Effective date: November 2026 • Earlynix Beta Platform
              </p>
            </div>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">1. Introduction</h2>
              <p>
                Earlynix (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy outlines what information we collect when you visit our landing page and join our founding waitlist, how we use it, and your choices regarding your data.
              </p>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">2. Information We Collect</h2>
              <p>
                When you register for the Earlynix waitlist, we collect:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li><strong>Email address (Required):</strong> Used solely to notify you of your waitlist status, invite you to the private beta, and send vital service announcements.</li>
                <li><strong>Full name (Required):</strong> Used to personalize our communications with you.</li>
                <li><strong>Years of experience (Required):</strong> Used to assess cohort balance and tailor developer opportunity discovery.</li>
                <li><strong>Preferred role (Required):</strong> Used to curate relevant role signals (e.g. Frontend, Backend, SDE).</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">3. How We Use Your Information</h2>
              <p>
                We use your information strictly for legitimate product purposes:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li>To manage your waitlist position and send founding cohort invitations.</li>
                <li>To invite you to test beta features and gather product feedback.</li>
                <li>To prevent abuse, spam submissions, and duplicate registrations.</li>
              </ul>
              <p className="font-semibold text-foreground pt-2">
                We will never sell, rent, or monetize your personal data to third-party recruiters, advertisers, or lead brokers.
              </p>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">4. Data Storage &amp; Security</h2>
              <p>
                Waitlist registrations are stored securely in Supabase PostgreSQL cloud infrastructure protected by Row Level Security (RLS) and serverless Cloudflare Pages Edge Functions. Privileged credentials are kept encrypted in edge secret stores and are never accessible via frontend client bundles.
              </p>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">5. Your Rights &amp; Removal</h2>
              <p>
                You may request removal of your email and registration details from our waitlist at any time by contacting us directly.
              </p>
              <div className="pt-1">
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="inline-flex items-center min-h-[44px] py-1 text-sm font-semibold text-brand-tangerine hover:underline break-all"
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
