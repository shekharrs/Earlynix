import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { DashboardPreview } from '@/components/dashboard-preview/DashboardPreview';
import { FloatingStartupLogos } from '@/components/hero/FloatingStartupLogos';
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
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-18 lg:pb-28">
      {/* Background radial warmth */}
      <div
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[800px] h-[550px] bg-gradient-to-b from-brand-tangerine/10 via-transparent to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      {/* Floating Startup Logos Field (Backdoor / Linear SaaS style) */}
      <FloatingStartupLogos />

      <Container size="xl" className="relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Target audience pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-border shadow-subtle text-xs font-medium text-brand-midnight">
            <span className="flex h-2 w-2 rounded-full bg-brand-tangerine animate-pulse" />
            <span className="font-semibold text-brand-midnight">Built for developers</span>
            <span className="text-brand-border">|</span>
            <span className="text-brand-text-muted">India first</span>
            <span className="text-brand-border">|</span>
            <span className="text-brand-tangerine font-semibold">0–3 years experience</span>
          </div>

          {/* Primary Editorial Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-brand-midnight tracking-tight leading-[1.12] text-balance">
            Your next opportunity might not be on a job board yet.
          </h1>

          {/* Supporting description */}
          <p className="text-base sm:text-lg lg:text-xl text-brand-text-muted max-w-2xl mx-auto leading-relaxed text-balance">
            Discover growing startups, explore relevant job openings, and identify early hiring signals before the crowd. Earlynix helps developers take a smarter approach to their job search.
          </p>

          {/* Compact Inline Fast-Action Waitlist Form */}
          <div className="pt-2 max-w-xl mx-auto">
            {submissionStatus?.submitted ? (
              <div className="rounded-xl bg-white border border-brand-border p-4 shadow-card flex items-center justify-between gap-3 text-left animate-fadeIn">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-emerald-50 text-brand-success flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-midnight">
                      {submissionStatus.isDuplicate ? "You're already on the waitlist!" : "You're on the Founding Waitlist!"}
                    </h4>
                    <p className="text-xs text-brand-text-muted">
                      {submissionStatus.message}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmissionStatus(null)}
                  className="text-xs text-brand-tangerine font-semibold hover:underline shrink-0"
                >
                  Reset
                </button>
              </div>
            ) : (
              <form onSubmit={handleInlineSubmit} className="space-y-2 text-left" noValidate>
                <div className="flex flex-col sm:flex-row items-stretch gap-2.5 bg-white p-1.5 rounded-xl border border-brand-border shadow-card focus-within:border-brand-tangerine focus-within:ring-2 focus-within:ring-brand-tangerine/20 transition-all">
                  <label htmlFor="hero-inline-email" className="sr-only">
                    Email address for waitlist
                  </label>
                  <input
                    id="hero-inline-email"
                    type="email"
                    required
                    value={inlineEmail}
                    onChange={(e) => setInlineEmail(e.target.value)}
                    placeholder="Enter your email (e.g. alex@example.com)"
                    className="flex-1 px-3.5 py-2.5 text-sm bg-transparent border-0 text-brand-text placeholder:text-brand-text-muted focus:outline-none"
                    disabled={isSubmitting}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isSubmitting}
                    className="whitespace-nowrap px-5 group shadow-sm"
                  >
                    <span>Join the First 50</span>
                    {!isSubmitting && (
                      <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-0.5" />
                    )}
                  </Button>
                </div>

                {inlineError && (
                  <p className="text-xs text-brand-error flex items-center gap-1.5 pl-2" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{inlineError}</span>
                  </p>
                )}
              </form>
            )}

            {/* Secondary Link & Guarantee */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-text-muted">
              <button
                type="button"
                onClick={() => scrollTo('#how-it-works')}
                className="hover:text-brand-midnight font-medium underline underline-offset-4 decoration-brand-border hover:decoration-brand-midnight transition-colors"
              >
                See How It Works &darr;
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={onJoinClick || (() => scrollTo('#founding-50'))}
                className="inline-flex items-center gap-1 hover:text-brand-midnight transition-colors cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-brand-tangerine" />
                <span>Free beta access for our first 50 founding members</span>
              </button>
            </div>
          </div>
        </div>

        {/* Realistic Product Interface Preview */}
        <div className="mt-14 sm:mt-16 relative mx-auto max-w-5xl">
          <DashboardPreview />
        </div>
      </Container>
    </section>
  );
};
