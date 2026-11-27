import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  isLink?: boolean;
  showBadge?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className,
  size = 'md',
  isLink = true,
  showBadge = true,
}) => {
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl sm:text-2xl',
    lg: 'text-2xl sm:text-3xl',
  };

  const iconSizes = {
    sm: 'h-6 w-6 rounded-lg text-xs',
    md: 'h-7 w-7 sm:h-8 sm:w-8 rounded-xl text-sm',
    lg: 'h-9 w-9 sm:h-10 sm:w-10 rounded-xl text-base',
  };

  const content = (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      {/* AI Startup Geometric Emblem Mark */}
      <div
        className={cn(
          'flex items-center justify-center bg-gradient-to-br from-[#EA5A18] via-[#F47A38] to-[#FF8E43] text-white shadow-md shadow-[#F47A38]/20 border border-white/25 shrink-0 transition-transform group-hover:scale-105',
          iconSizes[size]
        )}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
          {/* Stylized Opportunity Compass / E Monogram */}
          <path d="M4 6h12M4 12h9M4 18h12" />
          <circle cx="19" cy="6" r="2" fill="currentColor" />
          <circle cx="16" cy="12" r="2" fill="currentColor" />
          <circle cx="19" cy="18" r="2" fill="currentColor" />
        </svg>
      </div>

      {/* Wordmark */}
      <span className={cn('font-heading font-extrabold tracking-tight inline-flex items-baseline text-brand-midnight', textSizes[size])}>
        <span>earlynix</span>
        <span className="text-[#F47A38] ml-0.5 font-black">.</span>
      </span>

      {/* Micro AI Beta Badge */}
      {showBadge && (
        <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#FDF2EC] border border-[#F47A38]/30 text-[10px] font-mono font-bold text-[#F47A38] uppercase tracking-wider">
          <Sparkles className="h-2.5 w-2.5" />
          Beta
        </span>
      )}
    </div>
  );

  if (isLink) {
    return (
      <Link
        to="/"
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine rounded-lg group p-0.5"
        aria-label="Earlynix Home"
      >
        {content}
      </Link>
    );
  }

  return content;
};
