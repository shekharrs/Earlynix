import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { siteConfig } from '@/config/site.config';

interface FooterProps {
  onOpenWaitlist?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWaitlist }) => {
  const currentYear = new Date().getFullYear();
  void onOpenWaitlist;

  const socialLinks = [
    siteConfig.links.github
      ? { label: 'GitHub', href: siteConfig.links.github }
      : null,
    siteConfig.links.twitter
      ? { label: 'X / Twitter', href: siteConfig.links.twitter }
      : null,
    siteConfig.links.linkedin
      ? { label: 'LinkedIn', href: siteConfig.links.linkedin }
      : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <footer className="border-t border-white/[0.08] bg-[#000000] py-12 sm:py-16 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-8 sm:pb-12 border-b border-white/[0.08] items-start">
          {/* Brand & Calm Summary */}
          <div className="md:col-span-8 space-y-3">
            <Logo size="md" />
            <p className="text-[13px] sm:text-sm font-normal text-[#A1A1AA] leading-relaxed max-w-md">
              Discover opportunities beyond job boards. Understand the signals, explore companies, and take your next career step with confidence.
            </p>
          </div>

          {/* Legal, Contact & Configured Social Links */}
          <div className="md:col-span-4 md:justify-self-end space-y-2.5 sm:space-y-3">
            <h3 className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] text-white/50">
              Company &amp; Legal
            </h3>
            <ul className="flex flex-col space-y-1 sm:space-y-1.5 text-[13px] sm:text-sm">
              <li>
                <Link
                  to="/privacy"
                  className="inline-flex items-center min-h-[36px] sm:min-h-0 py-1 sm:py-0.5 text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="inline-flex items-center min-h-[36px] sm:min-h-0 py-1 sm:py-0.5 text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="inline-flex items-center min-h-[36px] sm:min-h-0 py-1 sm:py-0.5 text-[#A1A1AA] hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center min-h-[36px] sm:min-h-0 py-1 sm:py-0.5 text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs text-zinc-500">
          <p>&copy; {currentYear} Earlynix. All rights reserved.</p>
          <p className="text-zinc-400">
            India-first career opportunity intelligence for technology professionals.
          </p>
        </div>
      </div>
    </footer>
  );
};
