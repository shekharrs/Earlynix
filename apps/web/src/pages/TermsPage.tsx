import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { Container } from '@/components/ui/Container';
import { SEO } from '@/components/common/SEO';
import { siteConfig } from '@/config/site.config';
import { ArrowLeft, FileText, Mail } from 'lucide-react';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <PageLayout>
      <SEO
        title="Terms of Service"
        description="Review the terms and conditions for Earlynix waitlist and beta participation."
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
                  <FileText className="h-3.5 w-3.5" />
                  <span>Agreement &amp; Terms</span>
                </div>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-foreground tracking-tight">
                Terms of Service
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Effective date: November 2026 • Earlynix Waitlist &amp; Beta Program
              </p>
            </div>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">1. Acceptance of Terms</h2>
              <p>
                By accessing this website or joining the Earlynix waitlist, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not register for the waitlist.
              </p>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">2. Nature of Service &amp; Beta Access</h2>
              <p>
                Earlynix is an opportunity discovery platform and job-search copilot currently in active development.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li><strong>Waitlist Status:</strong> Joining the waitlist reserves your request for early beta access. It does not constitute a binding employment offer or an immediate product license.</li>
                <li><strong>First 50 Founding Cohort:</strong> The first 50 verified registrants receive complimentary access throughout the beta testing phase. We do not claim or promise lifetime free access.</li>
                <li><strong>Product Availability:</strong> Features, timelines, and interface components may evolve during the beta testing period based on user feedback.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">3. Job Listings vs. Hiring Signals Disclaimer</h2>
              <p>
                Earlynix provides discovery tools for developers. You acknowledge that:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                <li><strong>Published vacancies</strong> represent publicly announced listings at the time of aggregation. Earlynix does not guarantee vacancy validity, employer responses, or interview outcomes.</li>
                <li><strong>Hiring signals</strong> represent analytical indicators (e.g. organizational expansion, funding, or technology shifts) and are explicitly not confirmed employment offers or guaranteed job vacancies.</li>
                <li>Earlynix is an independent discovery platform and does not act as an employment agency or recruiter for any listed company.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">4. User Conduct</h2>
              <p>
                You agree not to submit fraudulent information, use automated scrapers or bots on the registration form, or attempt to exploit the serverless waitlist endpoint.
              </p>
            </section>

            <section className="space-y-3 text-sm text-foreground/90 leading-relaxed">
              <h2 className="text-lg font-bold font-heading text-foreground">5. Contact</h2>
              <p>
                Questions regarding these terms may be directed to:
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
