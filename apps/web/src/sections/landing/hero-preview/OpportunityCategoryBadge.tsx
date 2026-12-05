import React from 'react';
import { Briefcase, Radar, TrendingUp } from 'lucide-react';
import { OpportunityCategory } from './heroPreviewData';

interface OpportunityCategoryBadgeProps {
  category: OpportunityCategory;
  compact?: boolean;
}

const CATEGORY_META: Record<
  OpportunityCategory,
  {
    label: string;
    shortLabel: string;
    className: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  strong_evidence: {
    label: 'Strong Evidence',
    shortLabel: 'Strong Evidence',
    className:
      'bg-site-blue-950/70 text-site-blue-300 border-site-blue-500/35',
    icon: TrendingUp,
  },
  early_signal: {
    label: 'Early Signal',
    shortLabel: 'Early Signal',
    className:
      'bg-amber-950/50 text-amber-300 border-amber-500/30',
    icon: Radar,
  },
  confirmed_job: {
    label: 'Confirmed Job',
    shortLabel: 'Confirmed Job',
    className:
      'bg-emerald-950/60 text-emerald-300 border-emerald-500/35',
    icon: Briefcase,
  },
};

export const OpportunityCategoryBadge: React.FC<OpportunityCategoryBadgeProps> = ({
  category,
  compact = false,
}) => {
  const meta = CATEGORY_META[category];
  const Icon = meta.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium whitespace-nowrap shrink-0 ${
        compact ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-0.5 text-[10px]'
      } ${meta.className}`}
    >
      <Icon className={compact ? 'size-2.5 shrink-0' : 'size-3 shrink-0'} />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
};
