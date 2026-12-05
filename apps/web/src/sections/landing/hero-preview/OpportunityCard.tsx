import React from 'react';
import {
  Bookmark,
  Clock,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { EvaluatedOpportunity } from './radarEngine';
import { OpportunityCategoryBadge } from './OpportunityCategoryBadge';

interface OpportunityCardProps {
  evaluated: EvaluatedOpportunity;
  isSelected: boolean;
  isSaved: boolean;
  onSelect: (opportunityId: string) => void;
  onToggleSave: (opportunityId: string, e: React.MouseEvent) => void;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  evaluated,
  isSelected,
  isSaved,
  onSelect,
  onToggleSave,
}) => {
  const { opportunity, alignment } = evaluated;
  const primaryLocation = opportunity.locations[0];
  const locationText =
    opportunity.workMode &&
    primaryLocation.toLowerCase() !== opportunity.workMode.toLowerCase()
      ? `${primaryLocation} / ${opportunity.workMode}`
      : opportunity.locations.join(', ');

  const primaryReason =
    alignment.explanationBullets[0] ??
    `Aligned with ${opportunity.relevantTechnologies.slice(0, 2).join(', ')}.`;

  return (
    <div
      role="button"
      tabIndex={0}
      data-walkthrough-target={`radar-card-${opportunity.id}`}
      onClick={() => onSelect(opportunity.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(opportunity.id);
        }
      }}
      className={`w-full text-left rounded-xl p-3 transition-colors cursor-pointer border space-y-2.5 ${
        isSelected
          ? 'bg-[#171717] border-site-blue-500/45'
          : 'bg-[#121212] border-white/10 hover:border-white/20 hover:bg-[#151515]'
      }`}
    >
      {/* Top Row: Company Identity + Category Badge + Save */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="size-8 rounded-lg bg-[#1d1d1d] border border-white/10 flex items-center justify-center text-[11px] font-semibold text-gray-200 shrink-0">
            {opportunity.companyInitials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-[13px] font-semibold text-white tracking-tight truncate">
                {opportunity.category === 'confirmed_job'
                  ? opportunity.title
                  : opportunity.companyName}
              </h4>
              <OpportunityCategoryBadge category={opportunity.category} compact />
            </div>

            <div className="flex items-center gap-2 text-[11px] text-gray-300 mt-0.5 flex-wrap">
              <span className="font-medium text-gray-200">
                {opportunity.category === 'confirmed_job'
                  ? opportunity.companyName
                  : opportunity.title}
              </span>
              <span className="text-white/20">•</span>
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <MapPin className="size-2.5 shrink-0" />
                <span>{locationText}</span>
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          data-walkthrough-target={`radar-save-${opportunity.id}`}
          onClick={(e) => onToggleSave(opportunity.id, e)}
          className={`p-1.5 rounded-md border transition-colors cursor-pointer shrink-0 ${
            isSaved
              ? 'bg-amber-950/30 border-amber-500/35 text-amber-300'
              : 'bg-[#191919] border-white/10 text-muted-foreground hover:text-white'
          }`}
          title={isSaved ? 'Saved in My Career' : 'Save opportunity'}
          aria-label={isSaved ? 'Remove from saved opportunities' : 'Save opportunity'}
        >
          <Bookmark className={`size-3 ${isSaved ? 'fill-amber-300' : ''}`} />
        </button>
      </div>

      {/* Category-specific qualifier (e.g. Early Signal non-vacancy note or Confirmed Job source) */}
      {opportunity.category === 'early_signal' && (
        <div className="flex items-center justify-between gap-2 text-[10px] px-2 py-1 rounded-md bg-amber-950/20 border border-amber-500/20 text-amber-200/90">
          <span className="inline-flex items-center gap-1 font-medium">
            <AlertCircle className="size-3 text-amber-300 shrink-0" />
            <span>{opportunity.earlySignalCategory ?? 'Early Signal'} — Not a confirmed vacancy</span>
          </span>
        </div>
      )}

      {/* Short Evidence Summary */}
      <p className="text-[11px] text-gray-300 leading-relaxed">
        {opportunity.evidence.summary}
      </p>

      {/* Why this matches your preferences */}
      <div className="rounded-lg bg-[#0d0d0d] border border-white/5 px-2.5 py-2 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-mono uppercase tracking-wider text-site-blue-300 inline-flex items-center gap-1">
            <CheckCircle2 className="size-2.5 text-site-blue-400 shrink-0" />
            <span>Why this appeared in your radar</span>
          </span>
          <span className="text-[9px] font-mono text-muted-foreground">
            {opportunity.evidence.qualityLabel}
          </span>
        </div>
        <p className="text-[10.5px] text-gray-200 leading-snug">{primaryReason}</p>
        {alignment.alignmentSummaryChips.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-0.5">
            {alignment.alignmentSummaryChips.map((chip) => (
              <span
                key={chip}
                className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-300"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Freshness, Tech & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/5">
        <div className="flex items-center gap-2 text-[10px] font-mono text-muted-foreground min-w-0">
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Clock className="size-2.5 shrink-0" />
            <span>{opportunity.evidence.freshnessLabel}</span>
          </span>
          <span className="text-white/20 hidden sm:inline">•</span>
          <span className="truncate hidden sm:inline text-gray-400">
            {opportunity.relevantTechnologies.slice(0, 3).join(', ')}
          </span>
        </div>

        <button
          type="button"
          data-walkthrough-target={`radar-view-details-${opportunity.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(opportunity.id);
          }}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10.5px] font-medium border transition-colors cursor-pointer shrink-0 ${
            isSelected
              ? 'bg-site-blue-600/20 text-site-blue-200 border-site-blue-500/40'
              : 'bg-[#1c1c1c] hover:bg-[#242424] text-white border-white/10'
          }`}
        >
          <span>View Details</span>
          <ArrowUpRight className="size-3" />
        </button>
      </div>
    </div>
  );
};
