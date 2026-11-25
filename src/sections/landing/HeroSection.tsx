import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { submitWaitlistRegistration } from '@/features/waitlist/services/waitlist.service';

interface HeroSectionProps {
  onJoinClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const [inputValue, setInputValue] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    submitted: boolean;
    isDuplicate: boolean;
    message: string;
    email: string;
  } | null>(null);
  const [inputError, setInputError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInputError(null);

    const raw = inputValue.trim();
    if (!raw) {
      setInputError('Please enter your email or LinkedIn profile.');
      return;
    }

    // Extract email or handle linkedin URL
    let email = raw.toLowerCase();
    if (raw.includes('linkedin.com') || !raw.includes('@')) {
      // If user typed a LinkedIn URL or handle without @, prompt for email or construct placeholder
      if (!raw.includes('@')) {
        // Check if valid URL or handle
        setInputError('Please enter a valid email address so we can send your invite.');
        return;
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setInputError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitWaitlistRegistration({
        email,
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
          email,
        });
        setInputValue('');
      } else {
        setInputError(result.message);
      }
    } catch {
      setInputError('Unable to register at this time. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 bg-gradient-to-b from-[#EBF3FC]/70 via-[#FAFAF9] to-[#FAFAF9]">
      {/* Soft Ethereal Glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-white via-white/80 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      {/* Floating Startup App Icons (Backdoor aesthetic) */}
      <div className="hidden lg:block pointer-events-none select-none">
        {/* Left Side Icons */}
        <div className="absolute left-[5%] top-[18%] p-3.5 rounded-2xl bg-white shadow-pill border border-gray-100/80 animate-float opacity-90 hover:scale-105 transition-transform">
          <div className="w-8 h-8 rounded-xl bg-[#5E6AD2] flex items-center justify-center text-white font-bold text-xs shadow-sm">
            ▲
          </div>
        </div>

        <div className="absolute left-[12%] top-[42%] p-3 rounded-2xl bg-white shadow-pill border border-gray-100/80 animate-float-delayed opacity-85">
          <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center text-white font-serif font-bold text-sm">
            N
          </div>
        </div>

        <div className="absolute left-[4%] top-[62%] p-3.5 rounded-2xl bg-white shadow-pill border border-gray-100/80 animate-float-reverse opacity-90">
          <div className="w-8 h-8 rounded-xl bg-[#FF6363] flex items-center justify-center text-white font-mono font-bold text-xs">
            ◆
          </div>
        </div>

        {/* Right Side Icons */}
        <div className="absolute right-[6%] top-[16%] p-3.5 rounded-2xl bg-white shadow-pill border border-gray-100/80 animate-float-delayed opacity-90">
          <div className="w-8 h-8 rounded-xl bg-[#3ECF8E] flex items-center justify-center text-black font-bold text-xs shadow-sm">
            ⚡
          </div>
        </div>

        <div className="absolute right-[11%] top-[38%] p-3 rounded-2xl bg-white shadow-pill border border-gray-100/80 animate-float opacity-85">
          <div className="w-8 h-8 rounded-xl bg-black flex items-center justify-center text-white text-xs font-bold">
            ▲
          </div>
        </div>

        <div className="absolute right-[5%] top-[64%] p-3.5 rounded-2xl bg-white shadow-pill border border-gray-100/80 animate-float-reverse opacity-90">
          <div className="w-8 h-8 rounded-xl bg-[#F47A20] flex items-center justify-center text-white font-bold text-xs">
            ⚡
          </div>
        </div>
      </div>

      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center space-y-7 relative z-10">
          {/* Top Social Proof Pill (Backdoor Style) */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 border border-gray-200/80 shadow-subtle text-xs font-sans text-gray-700">
            <div className="flex -space-x-1.5 overflow-hidden">
              <span className="inline-block h-5 w-5 rounded-full ring-2 ring-white bg-[#5E6AD2] text-[10px] text-white flex items-center justify-center font-bold">
                R
              </span>
              <span className="inline-block h-5 w-5 rounded-full ring-2 ring-white bg-[#F47A20] text-[10px] text-white flex items-center justify-center font-bold">
                P
              </span>
              <span className="inline-block h-5 w-5 rounded-full ring-2 ring-white bg-[#10B981] text-[10px] text-white flex items-center justify-center font-bold">
                A
              </span>
            </div>
            <span className="font-medium text-gray-800">
              A founder or engineering lead replies to an early note every 20 minutes
            </span>
          </div>

          {/* Editorial Headline (Newsreader Serif) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-[#111827] tracking-tight leading-[1.08] text-balance">
            Find the startups<br />
            that haven&apos;t posted yet
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto font-sans leading-relaxed text-balance">
            Discover growing startups, explore relevant job openings, and identify early hiring signals before the crowd.
          </p>

          {/* Primary Interactive Hero Input Bar (Backdoor Style) */}
          <div className="pt-2 max-w-xl mx-auto">
            {submissionStatus?.submitted ? (
              <div className="rounded-2xl bg-white border border-gray-200 p-5 shadow-pill text-left animate-fadeIn">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 ring-4 ring-emerald-50/50">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 font-sans">
                        {submissionStatus.isDuplicate ? "You're already on the list!" : "You're on the Founding Waitlist!"}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {submissionStatus.message}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmissionStatus(null)}
                    className="text-xs text-[#F47A20] font-semibold hover:underline shrink-0"
                  >
                    Reset
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div className="flex items-center bg-white rounded-full p-2 pl-4 sm:pl-5 border border-gray-200 shadow-pill hover:border-gray-300 focus-within:border-black focus-within:ring-2 focus-within:ring-black/10 transition-all">
                  {/* LinkedIn / Email icon badge */}
                  <span className="flex items-center justify-center h-6 w-6 rounded bg-[#0A66C2] text-white text-xs font-bold mr-2 shrink-0">
                    in
                  </span>

                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter your email or linkedin.com/in/yourname"
                    className="flex-1 bg-transparent border-0 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 focus:outline-none font-sans"
                    disabled={isSubmitting}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#111827] text-white font-sans text-xs sm:text-sm font-semibold hover:bg-black transition-all active:scale-95 shadow-sm shrink-0"
                  >
                    {isSubmitting ? 'Joining...' : 'Search >'}
                  </button>
                </div>

                {inputError && (
                  <p className="text-xs text-red-600 flex items-center justify-center gap-1.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{inputError}</span>
                  </p>
                )}
              </form>
            )}

            {/* Microcopy below input */}
            <p className="text-xs text-gray-500 pt-1 font-sans">
              Enter your email or LinkedIn to discover unlisted opportunities &amp; early signals.
            </p>

            {/* Alternative actions */}
            <div className="pt-2 flex items-center justify-center gap-2 text-xs text-gray-500 font-sans">
              <span>Looking for detailed registration?</span>
              <button
                type="button"
                onClick={onJoinClick}
                className="text-gray-900 font-semibold underline underline-offset-2 hover:text-[#F47A20]"
              >
                Join Founding 50 Cohort
              </button>
            </div>

            {/* 3 Green Reassurance Badges */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-sans">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle">
                <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[3]" />
                <span className="font-semibold text-gray-900">100% free beta</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle">
                <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[3]" />
                <span>First 50 founding cohort</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle">
                <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[3]" />
                <span>India first • 0–3 YOE</span>
              </span>
            </div>
          </div>
        </div>

        {/* Supporting Metric Cards & Ecosystem Strip (Image 2) */}
        <div className="mt-20 pt-10 border-t border-gray-200/80 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-xl sm:text-2xl font-serif font-normal text-gray-900">
              Every 20 minutes, a founder connects with an Earlynix developer.
            </h2>
            <div className="flex items-center justify-center gap-2 mt-2 text-xs text-gray-500 font-sans">
              <span className="font-semibold text-gray-800">First 50 Founding Cohort</span>
              <span>•</span>
              <span className="text-amber-500 font-bold">★★★★★</span>
              <span>Private Beta</span>
            </div>
          </div>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-subtle">
              <div className="h-8 w-8 rounded-lg bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                ✉
              </div>
              <span className="block text-3xl sm:text-4xl font-serif font-medium text-gray-900">
                83%
              </span>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                of developers discover pre-vacancy hiring signals in under 2 weeks
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-subtle">
              <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                📅
              </div>
              <span className="block text-3xl sm:text-4xl font-serif font-medium text-gray-900">
                3.2 days
              </span>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                to the first direct engineering conversation (median)
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-subtle">
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                ⚡
              </div>
              <span className="block text-3xl sm:text-4xl font-serif font-medium text-gray-900">
                50 seats
              </span>
              <p className="text-xs text-gray-500 mt-1 font-sans">
                exclusive founding member spots with free access throughout beta
              </p>
            </div>
          </div>

          {/* Ecosystem Investor Strip */}
          <div className="mt-12 text-center space-y-4">
            <p className="text-xs uppercase tracking-wider text-gray-400 font-sans font-semibold">
              Earlynix monitors early hiring momentum across startups backed by
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-gray-400 text-sm font-bold font-sans opacity-75">
              <span className="text-[#FF6600] font-mono">Y Combinator</span>
              <span className="text-gray-900 font-serif tracking-wider">SEQUOIA / Peak XV</span>
              <span className="text-gray-800">ACCEL</span>
              <span className="text-gray-800">LIGHTSPEED</span>
              <span className="text-gray-800">MATRIX PARTNERS</span>
              <span className="text-gray-800">BLUME</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
