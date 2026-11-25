import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Container } from '@/components/ui/Container';
import { SEO } from '@/components/common/SEO';
import { siteConfig } from '@/config/site.config';
import { FileText, Mail } from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <PageLayout>
      <SEO
        title="Terms of Service"
        description="Review the terms and conditions for Earlynix waitlist and beta participation."
      />

      <div className="py-16 sm:py-24 bg-brand-paper">
        <Container size="md">
          <div className="bg-white rounded-card border border-brand-border p-8 sm:p-12 shadow-subtle space-y-8 text-left font-sans">
            <div className="border-b border-brand-border-subtle pb-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-brand-sage/60 text-brand-forest text-xs font-semibold mb-3">
                <FileText className="h-3.5 w-3.5" />
                <span>Agreement &amp; Terms</span>
              </div>
              <h1 className="text-3xl font-display font-medium text-brand-ink tracking-tight">
                Terms of Service
              </h1>
              <p className="mt-2 text-sm text-brand-muted">
                Effective date: November 2026 • Earlynix Opportunity Intelligence
              </p>
            </div>

            <section className="space-y-3 text-sm text-brand-ink leading-relaxed">
              <h2 className="text-lg font-display font-medium text-brand-ink">1. Acceptance of Terms</h2>
              <p className="text-brand-muted">
                By accessing this website or joining the Earlynix waitlist, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not register for the waitlist.
              </p>
            </section>

            <section className="space-y-3 text-sm text-brand-ink leading-relaxed">
              <h2 className="text-lg font-display font-medium text-brand-ink">2. Nature of Service &amp; Beta Access</h2>
              <p className="text-brand-muted">
                Earlynix is an opportunity intelligence platform and job-search copilot currently in active development.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-brand-muted">
                <li><strong>Waitlist Status:</strong> Joining the waitlist reserves your request for early beta access. It does not constitute a binding employment offer or an immediate product license.</li>
                <li><strong>First 50 Founding Cohort:</strong> The first 50 verified registrants receive complimentary access throughout the beta testing phase. We do not claim or promise lifetime free access.</li>
                <li><strong>Product Availability:</strong> Features, timelines, and interface components may evolve during the beta testing period based on user feedback.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm text-brand-ink leading-relaxed">
              <h2 className="text-lg font-display font-medium text-brand-ink">3. Job Listings vs. Hiring Signals Disclaimer</h2>
              <p className="text-brand-muted">
                Earlynix provides discovery tools for developers. You acknowledge that:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-brand-muted">
                <li><strong>Published vacancies</strong> represent publicly announced listings at the time of aggregation. Earlynix does not guarantee vacancy validity, employer responses, or interview outcomes.</li>
                <li><strong>Hiring signals</strong> represent analytical indicators (e.g. organizational expansion, funding, or technology shifts) and are explicitly not confirmed employment offers or guaranteed job vacancies.</li>
                <li>Earlynix is an independent discovery platform and does not act as an employment agency or recruiter for any listed company.</li>
              </ul>
            </section>

            <section className="space-y-3 text-sm text-brand-ink leading-relaxed">
              <h2 className="text-lg font-display font-medium text-brand-ink">4. User Conduct</h2>
              <p className="text-brand-muted">
                You agree not to submit fraudulent information, use automated scrapers or bots on the registration form, or attempt to exploit the serverless waitlist endpoint.
              </p>
            </section>

            <section className="space-y-3 text-sm text-brand-ink leading-relaxed">
              <h2 className="text-lg font-display font-medium text-brand-ink">5. Contact</h2>
              <p className="text-brand-muted">
                Questions regarding these terms may be directed to:
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="inline-flex items-center text-sm font-semibold text-brand-forest hover:underline"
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
