import React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex shrink-0 transform-gpu items-center justify-center font-[510] tracking-[-0.011em] whitespace-nowrap rounded-full transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.97] font-sans';

    const variants = {
      // Rightfit White Pill Button with High Contrast
      primary:
        'border border-black/[0.08] bg-white text-[#1c1d1f] hover:bg-[#f2f2f2] shadow-sm',
      // Rightfit Obsidian Pill Button with Subtle Hairline Border
      secondary:
        'border border-white/[0.12] bg-[#191919] text-white hover:bg-[#222222] hover:border-white/[0.22]',
      // Rightfit Dark Button
      dark:
        'border border-white/[0.14] bg-black text-white hover:border-white/[0.25]',
      // Rightfit Electric Blue Accent Button
      accent:
        'bg-[#3080ff] text-white hover:bg-[#155dfc] border border-transparent shadow-sm shadow-[#3080ff]/20',
      // Clean Hairline Outline Button
      outline:
        'border border-border bg-card/60 backdrop-blur-sm text-foreground hover:bg-accent/80 hover:border-border/80',
      // Muted Ghost Link
      ghost:
        'bg-transparent text-muted-foreground hover:text-foreground hover:bg-accent/60',
    };

    const sizes = {
      sm: 'h-8 px-3.5 py-1 text-xs gap-1.5',
      md: 'h-10 px-5 py-2 text-sm gap-2',
      lg: 'h-11 px-6 py-2.5 text-sm sm:text-base gap-2.5 font-[510]',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant as keyof typeof variants] || variants.primary, sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-0.5 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
