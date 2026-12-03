import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'horizontal' | 'symbol';
  tone?: 'light' | 'dark' | 'mono';
  isLink?: boolean;
}

export const EarlynixMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={cn('w-full h-full', className)}
    aria-hidden="true"
  >
    {/* Upper Orbital Horizon Wing */}
    <path d="M18.8 5.4Q19.6 6.5 18 6.5H9.5A6 6 0 0 0 6.2 12L2.8 14.4A9.5 9.5 0 0 1 18.8 5.4Z" />
    {/* Emergent Central Signal Ray */}
    <path d="M9.8 12L11.7 10.25H19.6L21.5 12L19.6 13.75H11.7L9.8 12Z" />
    {/* Lower Orbital Anchor Wing */}
    <path d="M3.5 16.2Q5.6 17.5 8.6 17.5H18Q19.6 17.5 18.8 18.6A9.5 9.5 0 0 1 3.5 16.2Z" />
  </svg>
);

export const Logo: React.FC<LogoProps> = ({
  className,
  size = 'md',
  variant = 'horizontal',
  tone = 'light',
  isLink = true,
}) => {
  const iconSize = size === 'sm' ? 'size-5' : size === 'lg' ? 'size-8' : 'size-6';
  const textSize =
    size === 'sm'
      ? 'text-[15px]'
      : size === 'lg'
      ? 'text-[22px]'
      : 'text-[18px]';
  const colorClass =
    tone === 'dark'
      ? 'text-black'
      : tone === 'mono'
      ? 'text-current'
      : 'text-white';
  const focusRingClass =
    tone === 'dark'
      ? 'focus-visible:ring-black/50 focus-visible:ring-offset-white'
      : 'focus-visible:ring-white/50 focus-visible:ring-offset-black';

  const content = (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 select-none group',
        colorClass,
        className
      )}
    >
      <span
        className={cn(
          'flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-[1px]',
          iconSize
        )}
      >
        <EarlynixMark />
      </span>

      {variant === 'horizontal' && (
        <span
          className={cn(
            'font-sans font-[600] tracking-[-0.032em] leading-none',
            textSize
          )}
          style={{ fontFeatureSettings: '"cv01", "ss03"' }}
        >
          Earlynix
        </span>
      )}
    </span>
  );

  if (isLink) {
    return (
      <Link
        to="/"
        className={cn(
          'inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-lg py-1 px-0.5',
          focusRingClass
        )}
        aria-label="Earlynix Home"
      >
        {content}
      </Link>
    );
  }

  return content;
};
