import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Mail,
  Check,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { DashboardPreview } from '@/components/dashboard-preview/DashboardPreview';
import { FloatingStartupLogos } from '@/components/hero/FloatingStartupLogos';
import { useScrollTo } from '@/hooks/useScrollTo';
import { submitWaitlistRegistration } from '@/features/waitlist/services/waitlist.service';

interface HeroSectionProps {
  onJoinClick?: () => void;
}

interface ArrowCurveData {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  badgeX: number;
  badgeY: number;
  pathD: string;
  arrowD: string;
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

  const containerRef = useRef<HTMLDivElement>(null);
  const yetRef = useRef<HTMLSpanElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [arrowData, setArrowData] = useState<ArrowCurveData | null>(null);

  const scrollToDashboard = () => {
    const el = document.getElementById('dashboard-preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      scrollTo('#how-it-works');
    }
  };

  useEffect(() => {
    const computeArrow = () => {
      if (typeof window === 'undefined' || window.innerWidth < 768) {
        setArrowData(null);
        return;
      }

      const containerEl = containerRef.current;
      const yetEl = yetRef.current;
      const dashboardEl = dashboardRef.current;

      if (!containerEl || !yetEl || !dashboardEl) return;

      const containerRect = containerEl.getBoundingClientRect();
      const yetRect = yetEl.getBoundingClientRect();
      const dashRect = dashboardEl.getBoundingClientRect();

      // Start: right side of the "yet." span
      const startX = yetRect.right - containerRect.left + 8;
      const startY = yetRect.top - containerRect.top + yetRect.height * 0.45;

      // End: touch top-right edge of the dashboard preview window
      const endX = Math.min(
        dashRect.left - containerRect.left + dashRect.width * 0.78,
        containerRect.width - 28
      );
      // Touches the dashboard preview top border exactly (+40px reaches the Mac window bar)
      const endY = dashRect.top - containerRect.top + 40;

      const deltaY = endY - startY;

      // Smooth Bezier control points for a sweeping arc down the right side of the hero
      const p1x = startX + 60;
      const p1y = startY - 14;

      const p2x = Math.max(startX + 120, endX + 45);
      const p2y = startY + deltaY * 0.45;

      const pathD = `M ${startX} ${startY} C ${p1x} ${p1y}, ${p2x} ${p2y}, ${endX} ${endY}`;
      
      // Arrowhead pointing down/inward right onto the dashboard
      const arrowD = `M ${endX - 8} ${endY - 13} L ${endX} ${endY} L ${endX + 11} ${endY - 10}`;

      // Badge placement near the initial curve apex
      const badgeX = startX + 16;
      const badgeY = startY - 34;

      setArrowData({
        startX,
        startY,
        endX,
        endY,
        badgeX,
        badgeY,
        pathD,
        arrowD,
      });
    };

    computeArrow();

    window.addEventListener('resize', computeArrow);
    const timer1 = setTimeout(computeArrow, 100);
    const timer2 = setTimeout(computeArrow, 400);

    return () => {
      window.removeEventListener('resize', computeArrow);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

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
    <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* 1. Subtle Architectural Dot-Matrix Texture */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_15%,#000_65%,transparent_100%)] opacity-35"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(23, 27, 53, 0.09) 1px, transparent 0)`,
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      {/* 2. Soft Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-[#F47A38]/12 via-[#F47A38]/4 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      {/* 3. Floating Startup Logos Field with Multi-Plane Depth Blur */}
      <FloatingStartupLogos />

      <Container size="xl">
        <div ref={containerRef} className="relative z-10">
          {/* Dynamic Connected Curved Arrow Touching the Dashboard */}
          {arrowData && (
            <div
              className="hidden md:block pointer-events-none absolute inset-0 z-30 select-none overflow-visible"
              aria-hidden="true"
            >
              <svg className="w-full h-full absolute inset-0 overflow-visible pointer-events-none">
                <defs>
                  <linearGradient id="hero-arrow-long-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EA5A18" />
                    <stop offset="45%" stopColor="#F47A38" />
                    <stop offset="100%" stopColor="#FF8E43" />
                  </linearGradient>
                </defs>

                {/* Origin Micro Anchor Dot at "yet." */}
                <circle
                  cx={arrowData.startX}
                  cy={arrowData.startY}
                  r="3.5"
                  fill="url(#hero-arrow-long-grad)"
                />

                {/* Sweeping Long Path from "yet." down to touch the Dashboard */}
                <path
                  d={arrowData.pathD}
                  stroke="url(#hero-arrow-long-grad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  className="drop-shadow-[0_2px_8px_rgba(244,122,56,0.28)]"
                />

                {/* Downward Arrowhead Touching the Top of the Dashboard */}
                <path
                  d={arrowData.arrowD}
                  stroke="url(#hero-arrow-long-grad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="drop-shadow-[0_2px_8px_rgba(244,122,56,0.28)]"
                />
              </svg>

              {/* Floating Pill Badge right at the curve start */}
              <button
                type="button"
                onClick={scrollToDashboard}
                style={{
                  position: 'absolute',
                  left: `${arrowData.badgeX}px`,
                  top: `${arrowData.badgeY}px`,
                }}
                className="pointer-events-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-[#F47A38]/40 shadow-xs text-[11px] font-heading font-extrabold text-[#EA5A18] whitespace-nowrap rotate-1 hover:scale-105 hover:border-[#EA5A18] hover:shadow-md transition-all cursor-pointer focus:outline-none"
                aria-label="See live demo: how Earlynix works"
              >
                <Sparkles className="h-3 w-3 text-[#F47A38] animate-pulse" />
                <span>See live demo: how Earlynix works</span>
              </button>
            </div>
          )}

          <div className="text-center max-w-3xl mx-auto space-y-6 sm:space-y-7">
            {/* Social Proof & Exclusivity Cohort Pill */}
            <button
              type="button"
              onClick={onJoinClick || (() => scrollTo('#waitlist'))}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-brand-border shadow-subtle text-xs text-brand-midnight hover:border-brand-tangerine/40 hover:shadow-card transition-all cursor-pointer"
            >
              {/* Cohort Avatar Stack */}
              <div className="flex -space-x-1.5 items-center">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#171B35] text-[9px] font-bold text-white ring-2 ring-white">
                  ST
                </span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F47A38] text-[9px] font-bold text-white ring-2 ring-white">
                  AV
                </span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[9px] font-bold text-white ring-2 ring-white">
                  MN
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <span className="font-semibold text-brand-midnight">Founding Cohort</span>
                <span className="text-gray-300">•</span>
                <span className="text-brand-tangerine font-semibold">42 / 50 spots claimed</span>
                <span className="hidden sm:inline text-gray-300">•</span>
                <span className="hidden sm:inline text-brand-text-muted">India (0–3 YOE)</span>
              </div>
            </button>

            {/* Editorial Headline with Subtle Brand Gradient Finish */}
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold font-heading text-brand-midnight tracking-tight leading-[1.08] text-balance">
              Your next opportunity{' '}
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-midnight via-[#282E55] to-brand-tangerine">
                might not be on
              </span>{' '}
              <span className="inline-block">
                <span ref={yetRef} className="text-transparent bg-clip-text bg-gradient-to-r from-[#282E55] to-brand-tangerine">
                  a job board yet.
                </span>
              </span>
            </h1>

          {/* Supporting Narrative */}
          <p className="text-base sm:text-lg lg:text-xl text-brand-text-muted max-w-2xl mx-auto leading-relaxed text-balance">
            Discover growing startups, explore relevant job openings, and identify early hiring signals before the crowd. Earlynix helps developers take a smarter approach to their job search.
          </p>

          {/* Fast-Action Waitlist Form / Search Box */}
          <div className="pt-2 max-w-xl mx-auto">
            {submissionStatus?.submitted ? (
              <div className="rounded-2xl bg-white border border-brand-border p-5 shadow-card flex items-center justify-between gap-4 text-left animate-fadeIn">
                <div className="flex items-center gap-3.5">
                  <div className="h-10 w-10 rounded-full bg-emerald-50 text-brand-success flex items-center justify-center shrink-0 border border-emerald-200/60">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-midnight">
                      {submissionStatus.isDuplicate
                        ? "You're already on the founding waitlist!"
                        : "You're on the Founding Waitlist!"}
                    </h4>
                    <p className="text-xs text-brand-text-muted mt-0.5">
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
                <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-white p-2 rounded-2xl border border-brand-border shadow-xl shadow-brand-midnight/[0.04] focus-within:border-brand-tangerine focus-within:ring-2 focus-within:ring-brand-tangerine/20 transition-all">
                  <label htmlFor="hero-inline-email" className="sr-only">
                    Email address for waitlist
                  </label>
                  <div className="flex items-center flex-1 pl-3 text-brand-text-muted">
                    <Mail className="h-4 w-4 shrink-0 text-brand-text-muted mr-2.5" />
                    <input
                      id="hero-inline-email"
                      type="email"
                      required
                      value={inlineEmail}
                      onChange={(e) => setInlineEmail(e.target.value)}
                      placeholder="Enter your email (e.g. alex@example.com)"
                      className="w-full text-sm bg-transparent border-0 text-brand-text placeholder:text-brand-text-muted/80 focus:outline-none"
                      disabled={isSubmitting}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={isSubmitting}
                    className="whitespace-nowrap px-6 py-2.5 rounded-xl font-semibold shadow-sm group"
                  >
                    <span>Join the First 50</span>
                    {!isSubmitting && (
                      <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                    )}
                  </Button>
                </div>

                {inlineError && (
                  <p className="text-xs text-brand-error flex items-center gap-1.5 pl-3 pt-0.5" role="alert">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{inlineError}</span>
                  </p>
                )}
              </form>
            )}

            {/* Backdoor-Style Conversion Trust Badges */}
            <div className="pt-3.5 flex flex-wrap items-center justify-center gap-y-2 gap-x-5 text-xs text-brand-text-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-brand-midnight">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                100% Free beta cohort
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-brand-midnight">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                Zero spam guaranteed
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-brand-midnight">
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </span>
                Direct founder channel
              </span>
            </div>

            {/* Secondary Action */}
            <div className="pt-3.5 flex flex-wrap items-center justify-center gap-4 text-xs text-brand-text-muted">
              <button
                type="button"
                onClick={() => scrollTo('#how-it-works')}
                className="hover:text-brand-midnight font-medium underline underline-offset-4 decoration-brand-border hover:decoration-brand-midnight transition-colors"
              >
                See how opportunity discovery works &darr;
              </button>
              <span>•</span>
              <button
                type="button"
                onClick={onJoinClick || (() => scrollTo('#waitlist'))}
                className="inline-flex items-center gap-1 hover:text-brand-midnight transition-colors cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-brand-tangerine" />
                <span>Founding member perks & cohort details &rarr;</span>
              </button>
            </div>
          </div>
        </div>

        {/* Realistic Product Interface Preview with Ambient Elevation Frame */}
        <div
          ref={dashboardRef}
          id="dashboard-preview"
          className="mt-14 sm:mt-20 relative mx-auto max-w-5xl scroll-mt-24"
        >
          {/* Subtle colored backlight behind preview */}
          <div
            className="pointer-events-none absolute -inset-3 bg-gradient-to-r from-brand-tangerine/15 via-indigo-500/10 to-brand-midnight/15 rounded-3xl blur-2xl -z-10 opacity-70"
            aria-hidden="true"
          />

          {/* Platform Preview Badge */}
          <div className="text-center mb-3.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-brand-midnight bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full border border-brand-border shadow-subtle">
              <Sparkles className="h-3 w-3 text-brand-tangerine" />
              Live Interactive Discovery Preview
            </span>
          </div>

          <DashboardPreview />
        </div>
      </div>
    </Container>
    </section>
  );
};
