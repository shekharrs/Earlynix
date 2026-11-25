import React, { useState, useEffect } from 'react';
import { Logo } from '@/components/common/Logo';
import { CtaButton } from '@/components/ui/CtaButton';
import { useScrollTo } from '@/hooks/useScrollTo';

export const Navbar: React.FC = () => {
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

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollTo(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[rgba(10,17,40,0.85)] backdrop-blur-md border-b border-mist-faint/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Left: Wordmark */}
          <Logo />

          {/* Desktop Links & CTA */}
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex items-center space-x-7" aria-label="Main navigation">
              <button
                type="button"
                onClick={() => handleNavClick('#how-it-works')}
                className="text-[16px] text-mist hover:text-white transition-colors cursor-pointer"
              >
                How it works
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('#why-earlynix')}
                className="text-[16px] text-mist hover:text-white transition-colors cursor-pointer"
              >
                Why Earlynix
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('#faq')}
                className="text-[16px] text-mist hover:text-white transition-colors cursor-pointer"
              >
                FAQ
              </button>
            </nav>

            <CtaButton
              onClick={() => handleNavClick('#final-cta')}
              fullWidthOnMobile={false}
              className="text-[15px] min-h-[46px] px-6"
            >
              Join the waitlist
            </CtaButton>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mist rounded-lg"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 px-2 space-y-3 bg-midnight border-b border-mist-faint rounded-b-xl animate-fadeIn">
            <button
              type="button"
              onClick={() => handleNavClick('#how-it-works')}
              className="block w-full text-left py-2 text-[17px] text-mist"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#why-earlynix')}
              className="block w-full text-left py-2 text-[17px] text-mist"
            >
              Why Earlynix
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('#faq')}
              className="block w-full text-left py-2 text-[17px] text-mist"
            >
              FAQ
            </button>
            <div className="pt-2">
              <CtaButton
                onClick={() => handleNavClick('#final-cta')}
                fullWidthOnMobile={true}
              >
                Join the waitlist
              </CtaButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
