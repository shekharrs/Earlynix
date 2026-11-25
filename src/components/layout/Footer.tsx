import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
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
    <footer className="bg-[#0A0B0E] text-white pt-20 pb-12 border-t border-gray-900 relative overflow-hidden select-none">
      <Container size="xl">
        {/* Top Tagline & Philosophy (Backdoor Image 10 Style) */}
        <div className="pb-14 border-b border-gray-800/80">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-5 w-5 rounded-full bg-[#F47A20] flex items-center justify-center text-white text-[10px] font-bold">
              ★
            </span>
            <span className="text-xs font-mono text-gray-400 font-semibold tracking-wider uppercase">
              Opportunity Intelligence Copilot
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-normal text-white max-w-xl leading-snug">
            Skip the pile.{' '}
            <span className="text-gray-400">
              Earlynix connects developers with high-growth startups before the crowd.
            </span>
          </h3>

          <div className="pt-3">
            <a
              href={`mailto:${siteConfig.links.contactEmail}`}
              className="inline-flex items-center text-xs text-gray-400 hover:text-[#F47A20] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 mr-1.5 text-[#F47A20]" />
              <span>{siteConfig.links.contactEmail}</span>
            </a>
          </div>
        </div>

        {/* Multi-Column Directory */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-14 border-b border-gray-800/80 text-xs font-sans">
          {/* Column 1: Product */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Product
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#how-it-works')}
                  className="hover:text-white transition-colors"
                >
                  How it works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#faq')}
                  className="hover:text-white transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleLinkClick('#founding-50')}
                  className="hover:text-white transition-colors"
                >
                  Founding 50 Cohort
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Job Board Alternatives */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Board Alternatives
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>LinkedIn Jobs</li>
              <li>Naukri</li>
              <li>Instahyre</li>
              <li>Wellfound (AngelList)</li>
              <li>Cutshort</li>
            </ul>
          </div>

          {/* Column 3: Tool Alternatives */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Tool Comparisons
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>Generic ChatGPT</li>
              <li>Auto-Apply Bots</li>
              <li>Apollo &amp; Hunter</li>
              <li>Cold email scrapers</li>
            </ul>
          </div>

          {/* Column 4: Focus Roles */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Roles (0–3 YOE)
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>Frontend Developer</li>
              <li>Backend Developer</li>
              <li>Full Stack Engineer</li>
              <li>React / Node.js Developer</li>
              <li>Software Engineer (SDE)</li>
            </ul>
          </div>

          {/* Column 5: Company & Legal */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Company &amp; Legal
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li className="text-gray-500">Early Access Beta</li>
              <li className="text-gray-500">India Ecosystem First</li>
            </ul>
          </div>
        </div>

        {/* Massive 3D Statement Wordmark (Backdoor Image 10 Signature Element) */}
        <div className="pt-16 pb-10 text-center relative overflow-hidden">
          <div className="text-[14vw] sm:text-[13vw] font-serif font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#2B2D38] via-[#1A1B22] to-[#0A0B0E] select-none pointer-events-none drop-shadow-sm">
            earlynix<span className="text-[#F47A20] drop-shadow-[0_0_25px_rgba(244,122,32,0.6)]">.</span>
          </div>

          {/* Small Mascot / Star Light floating above wordmark */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center justify-center">
            <div className="h-7 w-7 rounded-full bg-[#F47A20] shadow-[0_0_30px_#F47A20] flex items-center justify-center text-white text-xs font-bold animate-pulse">
              ★
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-sans space-y-3 sm:space-y-0">
          <p>© {currentYear} Earlynix Inc. All rights reserved.</p>
          <div className="flex items-center space-x-6 text-gray-400">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span className="text-gray-600">Built for early-career developers</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
