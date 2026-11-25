import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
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
      scrollTo('#founding-50');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-subtle'
          : 'bg-[#EBF3FC]/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <Container size="xl">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo with Mascot Dot */}
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-[#F47A20] text-white flex items-center justify-center text-xs font-bold shadow-sm">
              ★
            </span>
            <Logo size="md" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="text-xs sm:text-sm font-sans font-medium text-gray-600 hover:text-gray-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded px-1.5 py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action: Black Pill Button (Backdoor Style) */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              type="button"
              onClick={handleWaitlistClick}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#111827] text-white font-sans text-xs sm:text-sm font-semibold hover:bg-black transition-all shadow-sm active:scale-95 group"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-800 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white py-4 px-3 space-y-2 rounded-b-2xl shadow-card animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-left px-4 py-2.5 text-base font-sans font-medium text-gray-900 hover:bg-gray-50 rounded-xl transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-2 px-2">
              <button
                type="button"
                onClick={handleWaitlistClick}
                className="w-full justify-center py-3 rounded-full bg-[#111827] text-white font-sans font-semibold text-sm shadow-sm flex items-center justify-center gap-1.5"
              >
                <span>Join Waitlist</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};
