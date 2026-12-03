import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { siteConfig } from '@/config/site.config';
import { useScrollTo } from '@/hooks/useScrollTo';

interface FooterProps {
  onOpenWaitlist?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWaitlist }) => {
  const currentYear = new Date().getFullYear();
  const { scrollTo } = useScrollTo();

  const handleAnchorClick = (href: string) => {
    if (href.startsWith('#')) {
      scrollTo(href);
    }
  };

  const handleWaitlistClick = () => {
    if (onOpenWaitlist) {
      onOpenWaitlist();
    } else {
      scrollTo('#waitlist');
    }
  };

  return (
    <footer className="bg-[#000000] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 pb-10 sm:pb-12 border-b border-white/[0.08]">
          {/* Brand Summary */}
          <div className="col-span-2 md:col-span-6 space-y-3 sm:space-y-4">
            <Logo size="md" />
            <p className="text-[13px] sm:text-sm text-[#A1A1AA] leading-relaxed max-w-md">
              Career opportunity intelligence for developers. Discover growing companies, distinguish confirmed openings from hiring signals, and connect with relevant teams.
            </p>
          </div>

          {/* Platform Anchors */}
          <div className="col-span-1 md:col-span-3 space-y-3 sm:space-y-3.5">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] text-white/50">
              Platform
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-[13px] sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorClick('#features')}
                  className="text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  Inside Earlynix
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorClick('#capabilities')}
                  className="text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  Capabilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorClick('#signals-vs-jobs')}
                  className="text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  Signals vs. Openings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleAnchorClick('#faq')}
                  className="text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleWaitlistClick}
                  className="text-white font-medium hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Join the First 50
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="col-span-1 md:col-span-3 space-y-3 sm:space-y-3.5">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] text-white/50">
              Company & Legal
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-[13px] sm:text-sm">
              <li>
                <Link
                  to="/privacy"
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {currentYear} Earlynix. All rights reserved.</p>
          <p className="text-zinc-400">Open to developers at all experience levels.</p>
        </div>
      </div>
    </footer>
  );
};
