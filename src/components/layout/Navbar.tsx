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
          ? 'bg-white/95 backdrop-blur-md border-b border-brand-border shadow-subtle'
          : 'bg-brand-ivory/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <Container size="xl">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Logo size="md" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-medium text-brand-text-muted hover:text-brand-midnight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine rounded px-1.5 py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action: Visible Waitlist CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="primary"
              size="sm"
              onClick={handleWaitlistClick}
              className="shadow-sm font-semibold group"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-midnight hover:bg-brand-border-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine"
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
          <div className="md:hidden border-t border-brand-border bg-white py-4 px-3 space-y-2 rounded-b-xl shadow-card animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-left px-4 py-2.5 text-base font-medium text-brand-midnight hover:bg-brand-ivory rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-2 px-2">
              <Button
                variant="primary"
                size="md"
                onClick={handleWaitlistClick}
                className="w-full justify-center font-semibold"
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
