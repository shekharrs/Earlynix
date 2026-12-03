import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { useScrollTo } from '@/hooks/useScrollTo';

interface NavbarProps {
  onOpenWaitlist?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWaitlist }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollTo } = useScrollTo();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWaitlistClick = () => {
    if (onOpenWaitlist) {
      onOpenWaitlist();
    } else {
      scrollTo('#waitlist');
    }
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full backdrop-blur-xl transition-all duration-200 ${isScrolled
        ? 'border-b border-white/[0.12] bg-black/85 shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
        : 'border-b border-white/[0.08] bg-black/70'
        }`}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className="flex h-14 min-[510px]:h-16 items-center justify-between gap-2 sm:gap-4"
        >
          {/* Left: Earlynix Logo & Brand Name */}
          <div className="flex items-center shrink-0">
            <Logo size="md" />
          </div>

          {/* Right: Primary CTA (Desktop, Tablet & Mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleWaitlistClick}
              className="inline-flex shrink-0 transform-gpu items-center justify-center gap-1.5 text-xs sm:text-[13px] font-[540] tracking-[-0.011em] whitespace-nowrap rounded-full bg-white text-black hover:bg-zinc-100 active:scale-97 h-8 sm:h-9 px-3.5 sm:px-4 transition-all duration-150 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
            >
              <span>Join the First 50</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
