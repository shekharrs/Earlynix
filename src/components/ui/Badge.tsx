import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'orange' | 'navy' | 'green' | 'outline' | 'indigo' | 'emerald' | 'blue';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'default',
  size = 'sm',
  ...props
}) => {
  const variants = {
    // Rightfit Clean Hairline Card Badge
    default: 'border-border bg-card text-foreground font-normal',
    // Rightfit Electric Blue Tag
    blue: 'border-blue-900/60 bg-blue-950/70 text-blue-300 font-medium',
    // Amber / Attention Tag
    orange: 'border-amber-900/60 bg-amber-950/60 text-amber-300 font-medium',
    // Slate / Dark Tag
    navy: 'border-white/10 bg-[#222222] text-[#eeeeee] font-medium',
    // Rightfit Verified / Active Green Tag
    green: 'border-emerald-800/80 bg-emerald-950/70 text-emerald-300 font-medium',
    emerald: 'border-emerald-800/80 bg-emerald-950/70 text-emerald-300 font-medium',
    // Rightfit Featured / Lead Tag
    indigo: 'border-indigo-800/80 bg-indigo-950/70 text-indigo-300 font-medium',
    // Subtle Outline
    outline: 'border-border/80 bg-transparent text-muted-foreground font-normal',
  };

  const sizes = {
    sm: 'h-5 px-1.5 text-2xs rounded-xl gap-1',
    md: 'h-6 px-2.5 text-xs rounded-xl gap-1.5',
  };

  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center border tracking-[0.01em] whitespace-nowrap select-none transition-colors duration-150',
        variants[variant] || variants.default,
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
