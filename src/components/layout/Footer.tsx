import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/common/Logo';
import { siteConfig } from '@/config/site.config';
import { useScrollTo } from '@/hooks/useScrollTo';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { scrollTo } = useScrollTo();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      scrollTo(href);
    }
  };

  return (
    <footer className="bg-white text-brand-ink pt-16 pb-12 border-t border-brand-border">
      <Container size="lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-brand-border-subtle">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3.5 text-left">
            <div className="flex items-center space-x-2">
              <Logo size="md" />
              <span className="text-xs text-brand-muted tracking-tight">
                Opportunity Intelligence
              </span>
            </div>
            <p className="text-sm text-brand-muted font-sans max-w-sm leading-relaxed">
              Earlynix helps early-career software developers in India identify growing startups, verified vacancies, and early hiring signals before they become widely visible.
            </p>
            <div className="pt-1">
              <a
                href={`mailto:${siteConfig.links.contactEmail}`}
                className="inline-flex items-center text-xs text-brand-muted hover:text-brand-forest transition-colors font-mono"
              >
                <Mail className="h-3.5 w-3.5 mr-1.5 text-brand-forest" />
                <span>{siteConfig.links.contactEmail}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-ink font-sans">
              Product
            </h4>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#how-it-works')}
                  className="hover:text-brand-ink transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#ledger-showcase')}
                  className="hover:text-brand-ink transition-colors"
                >
                  Signal Ledger
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#founding-50')}
                  className="hover:text-brand-ink transition-colors"
                >
                  Founding Members
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#faq')}
                  className="hover:text-brand-ink transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Supported Roles */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-ink font-sans">
              Initial Focus (0–3 YOE)
            </h4>
            <ul className="space-y-1.5 text-xs text-brand-muted font-sans">
              <li>Frontend &amp; React Developers</li>
              <li>Backend &amp; Node.js Developers</li>
              <li>Full Stack Engineers</li>
              <li>Software Development Engineers (SDE I)</li>
              <li>Python &amp; Angular Developers</li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brand-ink font-sans">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-brand-muted">
              <li>
                <Link to="/privacy" className="hover:text-brand-ink transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-brand-ink transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-muted space-y-4 sm:space-y-0">
          <p>© {currentYear} Earlynix. All rights reserved.</p>
          <p>
            Initial market: India • Private Beta Phase
          </p>
        </div>
      </Container>
    </footer>
  );
};
