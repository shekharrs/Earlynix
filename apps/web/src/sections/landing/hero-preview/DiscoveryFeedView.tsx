import React, { useState, useEffect } from 'react';
import {
  Radar,
  Briefcase,
  Bookmark,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import {
  OpportunityCategory,
  UserCareerProfile,
} from './heroPreviewData';
import { EvaluatedOpportunity } from './radarEngine';
import { OpportunityCard } from './OpportunityCard';
import { CareerProfilePanel } from './CareerProfilePanel';

export type FeedMode = 'radar' | 'confirmed_jobs' | 'saved';
export type CategoryFilter = 'all' | OpportunityCategory;

interface DiscoveryFeedViewProps {
  profile: UserCareerProfile;
  onProfileChange: (updated: UserCareerProfile) => void;
  evaluatedOpportunities: EvaluatedOpportunity[];
  selectedOpportunityId: string;
  onSelectOpportunity: (opportunityId: string) => void;
  savedIds: Record<string, boolean>;
  onToggleSave: (opportunityId: string, e?: React.MouseEvent) => void;
  mode?: FeedMode;
  categoryFilter?: CategoryFilter;
  onCategoryFilterChange?: (next: CategoryFilter) => void;
  showProfileEditor?: boolean;
  onToggleProfileEditor?: () => void;
}

export const DiscoveryFeedView: React.FC<DiscoveryFeedViewProps> = ({
  profile,
  onProfileChange,
  evaluatedOpportunities,
  selectedOpportunityId,
  onSelectOpportunity,
  savedIds,
  onToggleSave,
  mode = 'radar',
  categoryFilter: controlledCategoryFilter,
  onCategoryFilterChange,
  showProfileEditor = false,
  onToggleProfileEditor,
}) => {
  const [internalCategoryFilter, setInternalCategoryFilter] =
    useState<CategoryFilter>('all');

  const categoryFilter = controlledCategoryFilter ?? internalCategoryFilter;
  const setCategoryFilter = (next: CategoryFilter) => {
    setInternalCategoryFilter(next);
    onCategoryFilterChange?.(next);
  };

  useEffect(() => {
    if (mode === 'confirmed_jobs') {
      setInternalCategoryFilter('confirmed_job');
    } else if (!controlledCategoryFilter) {
      setInternalCategoryFilter('all');
    }
  }, [mode, controlledCategoryFilter]);

  const counts = {
    all: evaluatedOpportunities.length,
    strong_evidence: evaluatedOpportunities.filter(
      (item) => item.opportunity.category === 'strong_evidence'
    ).length,
    early_signal: evaluatedOpportunities.filter(
      (item) => item.opportunity.category === 'early_signal'
    ).length,
    confirmed_job: evaluatedOpportunities.filter(
      (item) => item.opportunity.category === 'confirmed_job'
    ).length,
  };

  const visibleItems = evaluatedOpportunities.filter((item) => {
    if (mode === 'saved' && !savedIds[item.opportunity.id]) {
      return false;
    }
    if (mode === 'confirmed_jobs' && item.opportunity.category !== 'confirmed_job') {
      return false;
    }
    if (categoryFilter !== 'all' && item.opportunity.category !== categoryFilter) {
      return false;
    }
    return true;
  });

  const heading =
    mode === 'confirmed_jobs'
      ? 'Confirmed Job Openings'
      : mode === 'saved'
      ? 'Saved Opportunities'
      : 'Personalised Opportunity Radar';

  const subtitle =
    mode === 'confirmed_jobs'
      ? 'Publicly advertised roles matched to your skills, preferred roles, and locations.'
      : mode === 'saved'
      ? 'Companies and roles you bookmarked to monitor or pursue.'
      : 'Ranked by skill relevance, role alignment, location fit, experience, and evidence quality.';

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Header & Active Profile Strip */}
      <div className="space-y-2 pb-2.5 border-b border-white/5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {mode === 'confirmed_jobs' ? (
                <Briefcase className="size-3.5 text-emerald-400 shrink-0" />
              ) : mode === 'saved' ? (
                <Bookmark className="size-3.5 text-amber-300 shrink-0" />
              ) : (
                <Radar className="size-3.5 text-site-blue-400 shrink-0" />
              )}
              <h3 className="text-sm font-semibold text-white tracking-tight">
                {heading}
              </h3>
            </div>
            <p className="text-[10.5px] text-muted-foreground mt-0.5">{subtitle}</p>
          </div>

          {onToggleProfileEditor && (
            <button
              type="button"
              onClick={onToggleProfileEditor}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10.5px] font-medium border transition-colors cursor-pointer shrink-0 ${
                showProfileEditor
                  ? 'bg-site-blue-600/20 text-site-blue-200 border-site-blue-500/40'
                  : 'bg-[#171717] hover:bg-[#1f1f1f] text-gray-200 border-white/10'
              }`}
            >
              <SlidersHorizontal className="size-3 text-site-blue-400" />
              <span>{showProfileEditor ? 'Hide Profile' : 'Edit Profile'}</span>
            </button>
          )}
        </div>

        {/* Compact Active Profile Readout */}
        <div
          data-walkthrough-target="radar-profile-summary"
          className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#121212] border border-white/5 text-[10px]"
        >
          <span className="text-white font-medium">{profile.name || 'Shekhar Thakur'}</span>
          <span className="text-white/25">·</span>
          <span className="text-site-blue-300 font-mono">
            {profile.skills.primary.slice(0, 6).join(', ') ||
              'React, TypeScript, Next.js, Node.js, PostgreSQL, Docker'}
          </span>
          <span className="text-white/25">·</span>
          <span className="text-gray-200">
            {profile.preferredRoles.slice(0, 3).join(', ') ||
              'Frontend Engineer, Full Stack Engineer, Software Engineer'}
          </span>
          <span className="text-white/25">·</span>
          <span className="text-gray-300">
            {profile.preferredLocations.slice(0, 2).join(', ') || 'Bengaluru, Pune'}
          </span>
          <span className="text-white/25">·</span>
          <span className="text-gray-300 font-mono">
            {profile.experience.years} year{profile.experience.years === 1 ? '' : 's'}
          </span>
        </div>

        {/* Optional Expandable Career Profile Editor */}
        {showProfileEditor && (
          <CareerProfilePanel
            profile={profile}
            onChange={onProfileChange}
            onClose={onToggleProfileEditor}
          />
        )}

        {/* Category Filter Tabs (Radar Mode) */}
        {mode === 'radar' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
            <button
              type="button"
              data-walkthrough-target="radar-filter-all"
              onClick={() => setCategoryFilter('all')}
              className={`px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                categoryFilter === 'all'
                  ? 'bg-[#222222] text-white border-white/20'
                  : 'bg-[#131313] text-muted-foreground border-white/5 hover:text-white'
              }`}
            >
              All Radar ({counts.all})
            </button>
            <button
              type="button"
              data-walkthrough-target="radar-filter-strong_evidence"
              onClick={() => setCategoryFilter('strong_evidence')}
              className={`px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0 border ${
                categoryFilter === 'strong_evidence'
                  ? 'bg-site-blue-950/70 text-site-blue-200 border-site-blue-500/40'
                  : 'bg-[#131313] text-muted-foreground border-white/5 hover:text-white'
              }`}
            >
              <TrendingUp className="size-3 text-site-blue-400" />
              <span>Strong Evidence ({counts.strong_evidence})</span>
            </button>
            <button
              type="button"
              data-walkthrough-target="radar-filter-early_signal"
              onClick={() => setCategoryFilter('early_signal')}
              className={`px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0 border ${
                categoryFilter === 'early_signal'
                  ? 'bg-amber-950/50 text-amber-200 border-amber-500/35'
                  : 'bg-[#131313] text-muted-foreground border-white/5 hover:text-white'
              }`}
            >
              <Radar className="size-3 text-amber-300" />
              <span>Early Signal ({counts.early_signal})</span>
            </button>
            <button
              type="button"
              data-walkthrough-target="radar-filter-confirmed_job"
              onClick={() => setCategoryFilter('confirmed_job')}
              className={`px-2.5 py-1 rounded-md text-[10.5px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0 border ${
                categoryFilter === 'confirmed_job'
                  ? 'bg-emerald-950/60 text-emerald-200 border-emerald-500/40'
                  : 'bg-[#131313] text-muted-foreground border-white/5 hover:text-white'
              }`}
            >
              <Briefcase className="size-3 text-emerald-400" />
              <span>Confirmed Jobs ({counts.confirmed_job})</span>
            </button>
          </div>
        )}
      </div>

      {/* Feed Cards */}
      {visibleItems.length > 0 ? (
        <div className="space-y-2.5">
          {visibleItems.map((evaluated) => (
            <OpportunityCard
              key={evaluated.opportunity.id}
              evaluated={evaluated}
              isSelected={evaluated.opportunity.id === selectedOpportunityId}
              isSaved={!!savedIds[evaluated.opportunity.id]}
              onSelect={onSelectOpportunity}
              onToggleSave={(id, e) => onToggleSave(id, e)}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl p-6 bg-[#121212] border border-white/10 text-center space-y-2">
          <p className="text-xs font-medium text-white">No saved opportunities yet</p>
          <p className="text-[11px] text-muted-foreground">
            Use the Save icon on any Opportunity Radar card to bookmark companies or confirmed jobs here.
          </p>
        </div>
      )}
    </div>
  );
};
