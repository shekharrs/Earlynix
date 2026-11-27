import React, { useState, useRef, useEffect } from 'react';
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

interface ArrowCurveData {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  pathD: string;
  arrowD: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const { scrollTo } = useScrollTo();
  const [inlineEmail, setInlineEmail] = useState('');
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

      // Start: right side of the "yet." span with clean spacing
      const startX = yetRect.right - containerRect.left + 8;
      const startY = yetRect.top - containerRect.top + yetRect.height * 0.45;

      // End: touch top-right edge of the dashboard preview window
      const endX = Math.min(
        dashRect.left - containerRect.left + dashRect.width * 0.82,
        containerRect.width - 24
      );
      // Touches the dashboard preview window top bar
      const endY = dashRect.top - containerRect.top + 38;

      const deltaY = endY - startY;

      // Initial playful loop near launch point
      const p1x = startX + 30;
      const p1y = startY - 16;
      const p2x = startX + 68;
      const p2y = startY - 8;
      const topX = startX + 80;
      const topY = startY + 18;

      const p3x = startX + 92;
      const p3y = startY + 42;
      const p4x = startX + 76;
      const p4y = startY + 62;
      const botX = startX + 54;
      const botY = startY + 56;

      const p5x = startX + 36;
      const p5y = startY + 52;
      const p6x = startX + 35;
      const p6y = startY + 30;
      const crossX = startX + 54;
      const crossY = startY + 26;

      const p7x = startX + 70;
      const p7y = startY + 24;
      const p8x = startX + 86;
      const p8y = startY + 38;
      const exitX = startX + 82;
      const exitY = startY + 56;

      // Sweeping descent through the open right gutter down to the dashboard
      const gutterX = Math.max(startX + 95, endX + 40);
      const cp1x = gutterX;
      const cp1y = startY + deltaY * 0.38;

      const cp2x = Math.max(endX + 25, (gutterX + endX) / 2);
      const cp2y = startY + deltaY * 0.78;

      const pathD = [
        `M ${startX} ${startY}`,
        `C ${p1x} ${p1y}, ${p2x} ${p2y}, ${topX} ${topY}`,
        `C ${p3x} ${p3y}, ${p4x} ${p4y}, ${botX} ${botY}`,
        `C ${p5x} ${p5y}, ${p6x} ${p6y}, ${crossX} ${crossY}`,
        `C ${p7x} ${p7y}, ${p8x} ${p8y}, ${exitX} ${exitY}`,
        `C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`
      ].join(' ');

      const angle = Math.atan2(endY - cp2y, endX - cp2x);
      const arrowLen = 16;
      const leftX = endX - arrowLen * Math.cos(angle - 0.4);
      const leftY = endY - arrowLen * Math.sin(angle - 0.4);
      const rightX = endX - arrowLen * Math.cos(angle + 0.4);
      const rightY = endY - arrowLen * Math.sin(angle + 0.4);

      const arrowD = `M ${endX} ${endY} L ${leftX} ${leftY} L ${rightX} ${rightY} Z`;

      setArrowData({
        startX,
        startY,
        endX,
        endY,
        pathD,
        arrowD,
      });
    };

    computeArrow();

    window.addEventListener('resize', computeArrow);
    const timer1 = setTimeout(computeArrow, 100);
    const timer2 = setTimeout(computeArrow, 500);

    return () => {
      window.removeEventListener('resize', computeArrow);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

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
          {/* Dynamic Sweeping Spiral Arrow Reaching Till Dashboard */}
          {arrowData && (
            <div
              className="hidden md:block pointer-events-none absolute inset-0 z-30 select-none overflow-visible"
              aria-hidden="true"
            >
              <svg className="w-full h-full absolute inset-0 overflow-visible pointer-events-none">
                <defs>
                  <linearGradient
                    id="hero-arrow-long-grad"
                    x1={arrowData.startX}
                    y1={arrowData.startY}
                    x2={arrowData.endX}
                    y2={arrowData.endY}
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#EA5A18" />
                    <stop offset="45%" stopColor="#F47A38" />
                    <stop offset="85%" stopColor="#FF8533" />
                    <stop offset="100%" stopColor="#FFA048" />
                  </linearGradient>

                  <filter id="hero-arrow-long-glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#F47A38" floodOpacity="0.35" />
                  </filter>
                </defs>

                {/* Generous clickable stroke hover target */}
                <path
                  d={arrowData.pathD}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="28"
                  className="pointer-events-auto cursor-pointer"
                  onClick={scrollToDashboard}
                />

                {/* Smooth Cursive Loop & Sweeping Arrow Path */}
                <path
                  d={arrowData.pathD}
                  fill="none"
                  stroke="url(#hero-arrow-long-grad)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#hero-arrow-long-glow)"
                  className="pointer-events-auto cursor-pointer transition-all duration-200 hover:brightness-110"
                  onClick={scrollToDashboard}
                  style={{
                    stroke: 'url(#hero-arrow-long-grad)',
                    color: '#F47A38',
                  }}
                />

                {/* Solid Precision Arrowhead Touching Dashboard Preview Window */}
                <path
                  d={arrowData.arrowD}
                  fill="url(#hero-arrow-long-grad)"
                  stroke="url(#hero-arrow-long-grad)"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                  filter="url(#hero-arrow-long-glow)"
                  className="pointer-events-auto cursor-pointer transition-transform duration-200 hover:scale-110"
                  onClick={scrollToDashboard}
                  style={{
                    fill: 'url(#hero-arrow-long-grad)',
                    color: '#F47A38',
                  }}
                />
              </svg>
            </div>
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

          {/* Editorial Headline with Subtle Brand Gradient Finish & Spiral Round Loop Arrow */}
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
              <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-white p-2 rounded-2xl border border-brand-border shadow-xl shadow-brand-midnight/[0.04] focus-within:border-brand-tangerine focus-within:ring-2 focus-within:ring-brand-tangerine/20 transition-all">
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
