import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  ArrowRight,
  Sparkles,
  AlertCircle,
  Mail,
  Check,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { DashboardPreview } from '@/components/dashboard-preview/DashboardPreview';
import { FloatingStartupLogos } from '@/components/hero/FloatingStartupLogos';
import { useScrollTo } from '@/hooks/useScrollTo';

interface HeroSectionProps {
  onJoinClick?: (email?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const { scrollTo } = useScrollTo();
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlineError, setInlineError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const yetRef = useRef<HTMLSpanElement>(null);
  const formBoxRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const [arrowData, setArrowData] = useState<{ pathD: string; headD: string } | null>(null);

  const scrollToDashboard = () => {
    const el = document.getElementById('dashboard-preview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      scrollTo('#how-it-works');
    }
  };

  const computeArrow = useCallback(() => {
    if (!containerRef.current || !yetRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const yetRect = yetRef.current.getBoundingClientRect();
    const badgeEl = badgeRef.current || document.getElementById('preview-badge');
    const badgeRect = badgeEl?.getBoundingClientRect();
    const dashEl = dashboardRef.current || document.getElementById('dashboard-preview');
    const dashRect = dashEl?.getBoundingClientRect();
    const formBoxEl = formBoxRef.current || document.getElementById('hero-form-box');
    const formBoxRect = formBoxEl?.getBoundingClientRect();

    if (!dashRect && !badgeRect) return;

    // Start point: cleanly to the right of "yet." text
    const startX = yetRect.right - containerRect.left + 10;
    const startY = yetRect.top - containerRect.top + yetRect.height * 0.44;

    // Measure the email form box / button boundary to guarantee 100% zero overlap
    let boxRight = startX + 90;
    let boxTop = startY + 110;
    let boxBottom = startY + 160;

    if (formBoxRect) {
      boxRight = formBoxRect.right - containerRect.left;
      boxTop = formBoxRect.top - containerRect.top;
      boxBottom = formBoxRect.bottom - containerRect.top;
    }

    // Responsive safety check: avoid rendering if container is cramped or form has no right gutter
    if (containerRect.width < 768 || boxRight + 20 > containerRect.width) {
      setArrowData(null);
      return;
    }

    // Target arrival point: points directly towards the Interactive Product Preview badge
    let endX: number;
    let endY: number;

    if (badgeRect) {
      endX = badgeRect.right - containerRect.left + 14;
      endY = badgeRect.top - containerRect.top + badgeRect.height * 0.48;
    } else if (dashRect) {
      endX = dashRect.left - containerRect.left + dashRect.width * 0.72;
      endY = dashRect.top - containerRect.top + 16;
    } else {
      return;
    }

    const deltaY = endY - startY;
    if (deltaY <= 0) return;

    // Gutter X: clearance strictly to the right of the button/form box
    // Ensures the curve sweeps comfortably in the open margin outside the button
    const clearance = 42;
    const midX = Math.min(
      containerRect.width - 24,
      Math.max(boxRight + clearance, startX + 115)
    );
    const midY = (boxTop + boxBottom) / 2 + 12;

    // Segment 1: from "yet." launches upward-right, then curves down past the button
    const cp1x = startX + 65;
    const cp1y = startY - 24;
    const cp2x = midX + 8;
    const cp2y = midY - 65;

    // Segment 2: from past the button, curves smoothly inward toward the preview badge
    // C1 continuity: (midX - cp2x, midY - cp2y) is continued by (cp3x - midX, cp3y - midY)
    const cp3x = midX - 8;
    const cp3y = midY + 65;
    const cp4x = Math.max(endX + 55, (midX + endX) / 2);
    const cp4y = endY - 26;

    const pathD = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)} C ${cp3x.toFixed(1)} ${cp3y.toFixed(1)}, ${cp4x.toFixed(1)} ${cp4y.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

    // Tangent arrival angle at (endX, endY) pointing directly towards the badge
    const angle = Math.atan2(endY - cp4y, endX - cp4x);
    const len = 16;
    const barbAngle = 0.48; // ~27.5 degrees
    const leftX = endX - len * Math.cos(angle - barbAngle);
    const leftY = endY - len * Math.sin(angle - barbAngle);
    const rightX = endX - len * Math.cos(angle + barbAngle);
    const rightY = endY - len * Math.sin(angle + barbAngle);

    const headD = `M ${leftX.toFixed(1)} ${leftY.toFixed(1)} L ${endX.toFixed(1)} ${endY.toFixed(1)} L ${rightX.toFixed(1)} ${rightY.toFixed(1)}`;

    setArrowData({ pathD, headD });
  }, []);

  useEffect(() => {
    computeArrow();

    window.addEventListener('resize', computeArrow);

    const timer1 = setTimeout(computeArrow, 60);
    const timer2 = setTimeout(computeArrow, 250);
    const timer3 = setTimeout(computeArrow, 600);

    if (document.fonts?.ready) {
      document.fonts.ready.then(computeArrow).catch(() => {});
    }

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        computeArrow();
      });
      if (containerRef.current) observer.observe(containerRef.current);
      if (yetRef.current) observer.observe(yetRef.current);
      if (formBoxRef.current) observer.observe(formBoxRef.current);
      if (badgeRef.current) observer.observe(badgeRef.current);
    }

    return () => {
      window.removeEventListener('resize', computeArrow);
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      if (observer) observer.disconnect();
    };
  }, [computeArrow]);

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError(null);

    const emailTrimmed = inlineEmail.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailTrimmed && !emailRegex.test(emailTrimmed)) {
      setInlineError('Please provide a valid email address.');
      return;
    }

    if (onJoinClick) {
      onJoinClick(emailTrimmed);
    } else {
      scrollTo('#waitlist');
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

      <Container size="xl" className="relative z-10">
        <div ref={containerRef} className="relative">
          {/* Sweeping Handcrafted Curved Arrow Reaching Interactive Product Preview */}
          {arrowData && (
            <svg
              className="hidden md:block pointer-events-none absolute inset-0 z-20 w-full h-full overflow-visible select-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hero-arrow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EA5A18" />
                  <stop offset="50%" stopColor="#F47A38" />
                  <stop offset="100%" stopColor="#FF8E43" />
                </linearGradient>
              </defs>

              {/* Clickable group for scrolling down to preview */}
              <g
                onClick={scrollToDashboard}
                className="pointer-events-auto cursor-pointer group transition-all duration-200"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    scrollToDashboard();
                  }
                }}
                aria-label="Scroll down to interactive product preview"
              >
                {/* Wide invisible stroke for easy hit-testing */}
                <path
                  d={arrowData.pathD}
                  stroke="transparent"
                  strokeWidth="28"
                  fill="none"
                />

                {/* Main sweeping curved arrow stroke */}
                <path
                  d={arrowData.pathD}
                  stroke="url(#hero-arrow-grad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  style={{ filter: 'drop-shadow(0 2px 8px rgba(244,122,56,0.32))' }}
                />

                {/* Symmetrical precision arrow spearhead pointing at Interactive Product Preview */}
                <path
                  d={arrowData.headD}
                  stroke="url(#hero-arrow-grad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                  style={{ filter: 'drop-shadow(0 2px 8px rgba(244,122,56,0.32))' }}
                />
              </g>
            </svg>
          )}

          <div className="text-center max-w-3xl mx-auto space-y-6 sm:space-y-7">
          {/* Social Proof & Exclusivity Cohort Pill */}
          <button
            type="button"
            onClick={() => (onJoinClick ? onJoinClick() : scrollTo('#waitlist'))}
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

          {/* Editorial Headline with Subtle Brand Gradient Finish & Proper Curved Arrow */}
          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold font-heading text-brand-midnight tracking-tight leading-[1.08] text-balance relative">
            Your next opportunity{' '}
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-midnight via-[#282E55] to-brand-tangerine">
              might not be on
            </span>{' '}
            <span className="relative inline-block">
              <span
                ref={yetRef}
                className="text-transparent bg-clip-text bg-gradient-to-r from-[#282E55] to-brand-tangerine"
              >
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
            <form onSubmit={handleInlineSubmit} className="space-y-2 text-left" noValidate>
              <div
                ref={formBoxRef}
                id="hero-form-box"
                className="flex flex-col sm:flex-row items-stretch gap-2 bg-white p-2 rounded-2xl border border-brand-border shadow-xl shadow-brand-midnight/[0.04] focus-within:border-brand-tangerine focus-within:ring-2 focus-within:ring-brand-tangerine/20 transition-all"
              >
                <label htmlFor="hero-inline-email" className="sr-only">
                  Email address for waitlist
                </label>
                <div className="flex items-center flex-1 pl-3 text-brand-text-muted">
                  <Mail className="h-4 w-4 shrink-0 text-brand-text-muted mr-2.5" />
                  <input
                    id="hero-inline-email"
                    type="email"
                    value={inlineEmail}
                    onChange={(e) => {
                      setInlineEmail(e.target.value);
                      if (inlineError) setInlineError(null);
                    }}
                    placeholder="Enter your email (e.g. alex@example.com)"
                    className="w-full text-sm bg-transparent border-0 text-brand-text placeholder:text-brand-text-muted/80 outline-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:shadow-none shadow-none"
                    style={{ outline: 'none', boxShadow: 'none' }}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="whitespace-nowrap px-6 py-2.5 rounded-xl font-semibold shadow-sm group"
                >
                  <span>Join the First 50</span>
                  <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>

              {inlineError && (
                <p className="text-xs text-brand-error flex items-center gap-1.5 pl-3 pt-0.5" role="alert">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{inlineError}</span>
                </p>
              )}
            </form>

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
                onClick={() => (onJoinClick ? onJoinClick() : scrollTo('#waitlist'))}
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
            <span
              ref={badgeRef}
              id="preview-badge"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider font-semibold text-brand-midnight bg-white/90 backdrop-blur-sm px-3.5 py-1 rounded-full border border-brand-border shadow-subtle"
            >
              <Sparkles className="h-3 w-3 text-brand-tangerine" />
              Interactive Product Preview
            </span>
          </div>

          <DashboardPreview />
        </div>
        </div>
      </Container>
    </section>
  );
};
