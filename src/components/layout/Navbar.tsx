import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/common/Logo';
import { navItems } from '@/config/navigation.config';
import { useScrollTo } from '@/hooks/useScrollTo';

interface NavbarProps {
  onOpenWaitlist?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWaitlist }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollTo } = useScrollTo();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    scrollTo(href);
  };

  const handleWaitlistClick = () => {
    setMobileMenuOpen(false);
    if (onOpenWaitlist) {
      onOpenWaitlist();
    } else {
      scrollTo('#waitlist');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-brand-border/80 shadow-xs'
          : 'bg-brand-ivory/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <Container size="xl">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo with Emblem Mark */}
          <div className="flex items-center">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1.5 bg-white/70 p-1.5 rounded-full border border-brand-border/60 shadow-xs backdrop-blur-sm" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isFounding = item.href.includes('founding');
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-xs font-semibold text-brand-text-muted hover:text-brand-midnight hover:bg-brand-midnight/[0.04] px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine"
                >
                  <span>{item.label}</span>
                  {isFounding && (
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-[#FDF2EC] text-[#F47A38] text-[9.5px] font-mono font-bold border border-[#F47A38]/30">
                      <span className="h-1 w-1 rounded-full bg-[#F47A38] animate-pulse" />
                      8 left
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Visible Waitlist CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="primary"
              size="sm"
              onClick={handleWaitlistClick}
              className="shadow-md shadow-[#F47A38]/20 font-semibold group px-4 py-2 rounded-xl"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-brand-midnight hover:bg-white border border-transparent hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine transition-all"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-brand-border bg-white/95 backdrop-blur-xl py-4 px-3 space-y-3 rounded-b-2xl shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-left px-4 py-2.5 text-sm font-semibold text-brand-midnight hover:bg-brand-ivory rounded-xl transition-colors flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  {item.href.includes('founding') && (
                    <span className="text-[10px] text-[#F47A38] bg-[#FDF2EC] px-2 py-0.5 rounded-full font-bold">
                      8 spots left
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="pt-2 px-1">
              <Button
                variant="primary"
                size="md"
                onClick={handleWaitlistClick}
                className="w-full justify-center font-semibold rounded-xl py-2.5"
              >
                Join Waitlist
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};
