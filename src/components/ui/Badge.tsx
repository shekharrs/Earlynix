import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'forest' | 'sage' | 'brass' | 'green' | 'outline' | 'orange' | 'navy';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'default',
  ...props
}) => {
  const variants = {
    default: 'bg-white text-brand-ink border border-brand-border font-medium',
    forest: 'bg-brand-forest/10 text-brand-forest border border-brand-forest/25 font-semibold',
    sage: 'bg-brand-sage/60 text-brand-forest border border-brand-forest/20 font-medium',
    brass: 'bg-brand-brass-light text-[#8C6436] border border-brand-brass/30 font-medium',
    green: 'bg-emerald-50 text-brand-success border border-emerald-200 font-medium',
    outline: 'bg-transparent text-brand-muted border border-brand-border font-normal',
    orange: 'bg-brand-forest/10 text-brand-forest border border-brand-forest/25 font-semibold',
    navy: 'bg-brand-ink text-white border border-brand-ink font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans tracking-tight',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
