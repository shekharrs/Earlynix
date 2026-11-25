import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-mist-faint py-14 sm:py-18 text-left">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="space-y-3 max-w-sm">
            <span className="font-sans font-semibold text-xl tracking-tight text-mist">
              earlynix<span className="text-tangerine">.</span>
            </span>
            <p className="text-[15px] text-[rgba(232,233,247,0.7)] leading-relaxed">
              Earlynix helps developers with 0-3 years of experience discover growing startups, verified openings and early hiring signals before the crowd.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-[15px] text-[rgba(232,233,247,0.85)]">
            <a
              href="mailto:hello@earlynix.com"
              className="text-mist hover:text-white transition-colors underline underline-offset-4 decoration-mist-faint"
            >
              hello@earlynix.com
            </a>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span className="text-[rgba(232,233,247,0.45)]">
              © 2026 Earlynix.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
