import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { OpportunitySignalLedger } from '@/components/ledger/OpportunitySignalLedger';
import { useScrollTo } from '@/hooks/useScrollTo';
import { submitWaitlistRegistration } from '@/features/waitlist/services/waitlist.service';

interface HeroSectionProps {
  onJoinClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const { scrollTo } = useScrollTo();
  const [inlineEmail, setInlineEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    submitted: boolean;
    isDuplicate: boolean;
    message: string;
    email: string;
  } | null>(null);
  const [inlineError, setInlineError] = useState<string | null>(null);

  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError(null);

    const emailTrimmed = inlineEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailTrimmed) {
      setInlineError('Please enter your email address.');
      return;
    }

    if (!emailRegex.test(emailTrimmed)) {
      setInlineError('Please provide a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitWaitlistRegistration({
        email: emailTrimmed,
        fullName: '',
        experience: undefined,
        preferredRole: undefined,
        hp_field: '',
      });

      if (result.success) {
        setSubmissionStatus({
          submitted: true,
          isDuplicate: !!result.isDuplicate,
          message: result.message,
          email: emailTrimmed,
        });
        setInlineEmail('');
      } else {
        setInlineError(result.message);
      }
    } catch {
      setInlineError('Unable to register at this time. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-brand-border">
      <Container size="lg">
        {/* Asymmetric Editorial Hero: Left Side Editorial, Right Side Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-brand-sage/60 border border-brand-forest/20 text-xs font-sans font-semibold tracking-wider uppercase text-brand-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-forest" />
              <span>Opportunity Intelligence</span>
            </div>

            {/* Primary Headline in Newsreader */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-display font-medium text-brand-ink leading-[1.12] tracking-tight text-balance">
              Find the opportunities others haven&apos;t noticed yet.
            </h1>

            {/* Concise Supporting Description */}
            <p className="text-base sm:text-lg text-brand-muted font-sans leading-relaxed text-balance">
              Discover growing startups, explore relevant job openings, and identify early hiring signals before the crowd. Earlynix helps developers take a smarter approach to their job search.
            </p>

            {/* Fast-Action Inline Email Bar */}
            <div className="pt-1">
              {submissionStatus?.submitted ? (
                <div className="rounded-card bg-white border border-brand-border p-4 shadow-subtle flex items-center justify-between gap-3 text-left">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-emerald-50 text-brand-success flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-brand-ink font-sans">
                        {submissionStatus.isDuplicate ? "Already Registered" : "Waitlist Confirmed"}
                      </h4>
                      <p className="text-xs text-brand-muted">
                        {submissionStatus.message}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmissionStatus(null)}
                    className="text-xs text-brand-forest font-semibold hover:underline shrink-0"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInlineSubmit} className="space-y-2" noValidate>
                  <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-white p-1 rounded-btn border border-brand-border shadow-subtle focus-within:border-brand-forest focus-within:ring-1 focus-within:ring-brand-forest">
                    <label htmlFor="hero-editorial-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="hero-editorial-email"
                      type="email"
                      required
                      value={inlineEmail}
                      onChange={(e) => setInlineEmail(e.target.value)}
                      placeholder="Enter your email (e.g. dev@domain.com)"
                      className="flex-1 px-3 py-2 text-sm bg-transparent border-0 text-brand-ink placeholder:text-brand-muted focus:outline-none font-sans"
                      disabled={isSubmitting}
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      isLoading={isSubmitting}
                      className="whitespace-nowrap px-4 font-sans font-medium"
                    >
                      <span>Join the First 50</span>
                      {!isSubmitting && (
                        <ArrowRight className="h-3.5 w-3.5 ml-1" />
                      )}
                    </Button>
                  </div>

                  {inlineError && (
                    <p className="text-xs text-brand-error flex items-center gap-1.5 pl-1" role="alert">
                      <AlertCircle className="h-3 w-3" />
                      <span>{inlineError}</span>
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Secondary Actions & Audience Indicator */}
            <div className="pt-2 flex flex-col space-y-2 text-xs text-brand-muted font-sans">
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => scrollTo('#how-it-works')}
                  className="text-brand-ink font-medium hover:text-brand-forest underline underline-offset-4 decoration-brand-border hover:decoration-brand-forest transition-colors"
                >
                  See How It Works &darr;
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={onJoinClick || (() => scrollTo('#founding-50'))}
                  className="hover:text-brand-forest transition-colors"
                >
                  Founding Cohort Details &rarr;
                </button>
              </div>

              <div className="pt-1 flex items-center gap-1.5 text-brand-muted text-[11px] font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-forest" />
                <span>Built for developers • India first • 0–3 years experience</span>
              </div>
            </div>
          </div>

          {/* Right Column: Opportunity Signal Ledger Interface Preview */}
          <div className="lg:col-span-7">
            <OpportunitySignalLedger />
          </div>
        </div>
      </Container>
    </section>
  );
};
