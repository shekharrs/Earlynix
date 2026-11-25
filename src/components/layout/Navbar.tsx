import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/common/Logo';
import { siteConfig } from '@/config/site.config';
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
      setIsScrolled(window.scrollY > 15);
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

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Signal Ledger', href: '#ledger-showcase' },
    { label: 'Why Earlynix', href: '#why-earlynix' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-brand-paper/95 backdrop-blur-md border-b border-brand-border shadow-subtle'
          : 'bg-brand-paper/85 backdrop-blur-sm border-b border-brand-border/60'
      }`}
    >
      <Container size="lg">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          {/* Logo & Category Identifier */}
          <div className="flex items-center space-x-3">
            <Logo size="md" />
            <span className="hidden sm:inline-block h-3.5 w-px bg-brand-border" />
            <span className="hidden sm:inline-block text-xs font-sans text-brand-muted tracking-tight">
              {siteConfig.category}
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-sans font-medium text-brand-muted hover:text-brand-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest rounded px-1.5 py-1"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action: Forest Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="primary"
              size="sm"
              onClick={handleWaitlistClick}
              className="shadow-subtle font-medium group"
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
              className="p-2 rounded-btn text-brand-ink hover:bg-brand-sage/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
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
          <div className="md:hidden border-t border-brand-border bg-brand-paper py-4 px-3 space-y-2 rounded-b-xl shadow-card animate-fadeIn">
            <div className="flex flex-col space-y-1">
              {navLinks.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-left px-4 py-2.5 text-base font-sans font-medium text-brand-ink hover:bg-white rounded-btn transition-colors"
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
                className="w-full justify-center font-medium"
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
