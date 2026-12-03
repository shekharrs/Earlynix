import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  description,
  align = 'center',
  className,
}) => {
  return (
    <div
      className={cn(
        'max-w-2xl mb-8 sm:mb-12',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {badge && (
        <span className="inline-flex items-center px-3 py-0.5 rounded-full text-2xs font-mono uppercase tracking-widest font-medium text-muted-foreground bg-card border border-border mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-[510] font-sans text-foreground leading-tight tracking-[-0.022em] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed text-balance">
          {description}
        </p>
      )}
    </div>
  );
};
