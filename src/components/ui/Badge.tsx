import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'orange' | 'navy' | 'green' | 'outline';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'default',
  ...props
}) => {
  const variants = {
    default: 'bg-brand-ivory text-brand-midnight border border-brand-border',
    orange: 'bg-brand-tangerine-light text-brand-tangerine border border-brand-tangerine/30',
    navy: 'bg-brand-midnight text-white border border-brand-midnight',
    green: 'bg-emerald-50 text-brand-success border border-emerald-200',
    outline: 'bg-transparent text-brand-text-muted border border-brand-border',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
