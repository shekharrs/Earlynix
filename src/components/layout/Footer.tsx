import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/config/site.config';
import { footerNavigation } from '@/config/navigation.config';
import { useScrollTo } from '@/hooks/useScrollTo';
import { Mail, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { scrollTo } = useScrollTo();

  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      scrollTo(href);
    }
  };

  return (
    <footer className="bg-[#171B35] text-white pt-16 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Top subtle gradient hairline */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#F47A38]/40 to-transparent" />

      <Container size="xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center">
              <span className="font-extrabold font-heading tracking-tight text-2xl text-white">
                earlynix<span className="text-[#F47A38]">.</span>
              </span>
            </div>
            <p className="text-sm text-gray-300 max-w-sm leading-relaxed font-sans">
              Job-search copilot and opportunity discovery platform for early-career software developers in India. Discover growing startups and hiring signals before the crowd.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a
                href={`mailto:${siteConfig.links.contactEmail}`}
                className="inline-flex items-center text-xs text-gray-300 hover:text-[#F47A38] transition-colors group"
              >
                <Mail className="h-3.5 w-3.5 mr-1.5 text-[#F47A38]" />
                <span>{siteConfig.links.contactEmail}</span>
              </a>
              <span className="hidden sm:inline text-gray-600">•</span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Beta Cohort 1 Active
              </span>
            </div>
          </div>

          {/* Product links */}
          <div className="md:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-heading">
              Product
            </h4>
            <ul className="space-y-2 text-sm">
              {footerNavigation.product.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.href)}
                    className="text-gray-300 hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Roles */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-heading">
              Focus Roles (0–3 YOE)
            </h4>
            <ul className="space-y-2 text-sm">
              {footerNavigation.roles.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.href)}
                    className="text-gray-300 hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Compliance */}
          <div className="md:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-heading">
              Legal
            </h4>
            <ul className="space-y-2 text-sm">
              {footerNavigation.legal.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 space-y-4 sm:space-y-0">
          <p>© {currentYear} Earlynix. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>Built for developers in India</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Honest Provenance
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
