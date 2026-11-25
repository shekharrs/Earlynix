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
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  const content = (
    <span
      className={cn(
        'font-heading font-extrabold tracking-tight inline-flex items-baseline select-none text-brand-midnight',
        sizes[size],
        className
      )}
    >
      <span>earlynix</span>
      <span className="text-brand-tangerine ml-0.5">.</span>
    </span>
  );

  if (isLink) {
    return (
      <Link
        to="/"
        className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine rounded py-1 px-0.5"
        aria-label="Earlynix Home"
      >
        {content}
      </Link>
    );
  }

  return content;
};
