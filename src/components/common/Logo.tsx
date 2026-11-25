import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  isLink?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className,
  size = 'md',
  isLink = true,
}) => {
  const sizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const content = (
    <span
      className={cn(
        'font-sans font-bold tracking-tight inline-flex items-baseline select-none text-brand-ink',
        sizes[size],
        className
      )}
    >
      <span>earlynix</span>
      <span className="text-brand-forest ml-0.5">.</span>
    </span>
  );

  if (isLink) {
    return (
      <Link
        to="/"
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest rounded py-1 px-0.5"
        aria-label="Earlynix Home"
      >
        {content}
      </Link>
    );
  }

  return content;
};
