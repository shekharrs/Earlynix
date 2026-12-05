import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EarlynixMark } from '@/components/common/Logo';

interface FinalCTASectionProps {
  onJoinClick?: (email?: string) => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({
  onJoinClick,
}) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onJoinClick?.(email.trim() || undefined);
  };

  return (
    <section
      id="waitlist"
      className="relative border-t border-white/[0.08] bg-black text-white pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-32 lg:pb-44 overflow-hidden text-center scroll-mt-14 min-[510px]:scroll-mt-16"
    >
      {/* Subtle Top Architectural Micro-Dot Matrix fading softly into black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-60 sm:h-80 opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(65% 80% at 50% 25%, black 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(65% 80% at 50% 25%, black 0%, transparent 100%)',
        }}
      />

      {/* Silky Ambient Orbital Glow (Zero hard edges or footer seam on any viewport) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] sm:h-[420px] z-0 overflow-hidden select-none"
      >
        <div
          className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[680px] sm:w-[1040px] h-[220px] sm:h-[280px] rounded-full opacity-70 blur-[90px] sm:blur-[110px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(48,128,255,0.42) 0%, rgba(99,102,241,0.3) 48%, rgba(124,58,237,0.16) 76%, transparent 100%)',
          }}
        />
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-10 sm:bottom-14 w-[420px] sm:w-[640px] h-[120px] sm:h-[160px] rounded-full opacity-55 blur-[70px]"
          style={{
            background:
              'radial-gradient(closest-side, rgba(96,165,250,0.45) 0%, rgba(139,92,246,0.22) 60%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 sm:h-36"
          style={{
            background:
              'linear-gradient(to top, #000000 0%, #000000 40%, rgba(0,0,0,0.75) 75%, transparent 100%)',
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Brand Emblem + Pill Lockup */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.12] bg-[#0c0c10]/90 backdrop-blur-md text-[11px] font-mono tracking-[0.14em] uppercase text-zinc-200 mb-7 shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
          <EarlynixMark className="size-3.5 text-white shrink-0" />
          <span className="text-white/25">|</span>
          <span>First 50 Early Access</span>
        </div>

        {/* High-Contrast Balanced 2-Line Headline */}
        <h2 className="text-[26px] min-[375px]:text-[30px] min-[440px]:text-[34px] sm:text-5xl lg:text-[60px] font-[550] font-sans tracking-[-0.035em] leading-[1.08] bg-gradient-to-b from-white via-white to-zinc-300 bg-clip-text text-transparent text-balance">
          Start exploring before
          <br className="hidden sm:inline" /> opportunities hit job boards.
        </h2>

        <p className="mt-4 sm:mt-5 max-w-sm min-[440px]:max-w-md sm:max-w-xl mx-auto text-[13.5px] min-[400px]:text-sm sm:text-base text-zinc-400 leading-relaxed font-sans text-balance">
          Complimentary early access for our first 50 members. Open to developers at all experience levels.
        </p>

        {/* Elevated Quick-Access Pill Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-7 sm:mt-9 max-w-[496px] mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-[#0a0a0e]/95 border border-white/[0.16] hover:border-white/[0.26] focus-within:border-site-blue-400/70 focus-within:shadow-[0_0_45px_rgba(48,128,255,0.22)] backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.8)] transition-all duration-200"
        >
          <label htmlFor="final-cta-email" className="sr-only">
            Email address for Earlynix early access
          </label>
          <input
            id="final-cta-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address..."
            autoComplete="email"
            className="flex-1 min-w-0 bg-transparent rounded-xl sm:rounded-full px-4 py-3 sm:py-2 text-base sm:text-sm text-white placeholder:text-zinc-500 outline-none focus:outline-none focus-visible:outline-none font-sans"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 transform-gpu items-center justify-center gap-2 text-sm font-[560] tracking-[-0.011em] whitespace-nowrap rounded-xl sm:rounded-full bg-white text-black hover:bg-neutral-100 active:scale-97 h-11 px-6 transition-all duration-150 cursor-pointer shadow-[0_2px_12px_rgba(255,255,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
          >
            <span>Join the First 50</span>
            <ArrowRight
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </form>

        {/* Clean Restrained Metadata Strip */}
        <p className="mt-6 flex flex-col min-[520px]:flex-row flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-zinc-400 font-sans tracking-[-0.005em]">
          <span>Complimentary for first 50 members</span>
          <span className="hidden min-[520px]:inline text-zinc-600">·</span>
          <span>Open to all experience levels</span>
          <span className="hidden min-[520px]:inline text-zinc-600">·</span>
          <span>Source-verified signals</span>
        </p>
      </div>
    </section>
  );
};
