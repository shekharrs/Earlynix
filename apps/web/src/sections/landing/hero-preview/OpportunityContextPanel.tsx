import React, { useState, useEffect } from 'react';
import {
  Building2,
  Clock,
  ChevronDown,
  ChevronUp,
  FileText,
  Bookmark,
  Users,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Radar,
} from 'lucide-react';
import {
  CompanyIntelligenceProfile,
  OpportunityItem,
} from './heroPreviewData';
import { EvaluatedOpportunity } from './radarEngine';
import { OpportunityCategoryBadge } from './OpportunityCategoryBadge';

interface OpportunityContextPanelProps {
  evaluated: EvaluatedOpportunity;
  company: CompanyIntelligenceProfile;
  isSaved: boolean;
  onToggleSave: (opportunityId: string) => void;
  onExploreCompany: (companyId: string) => void;
  onFindContacts: (companyId: string) => void;
  onSelectOpportunity?: (opportunityId: string) => void;
  allOpportunities?: OpportunityItem[];
}

export const OpportunityContextPanel: React.FC<OpportunityContextPanelProps> = ({
  evaluated,
  company,
  isSaved,
  onToggleSave,
  onExploreCompany,
  onFindContacts,
  onSelectOpportunity,
  allOpportunities = [],
}) => {
  const { opportunity, alignment } = evaluated;
  const [isEvidenceExpanded, setIsEvidenceExpanded] = useState(false);

  // Reset evidence accordion when switching to another opportunity
  useEffect(() => {
    setIsEvidenceExpanded(false);
  }, [opportunity.id]);

  const stackTags = Array.from(
    new Set([
      ...company.evidenceBackedStack.languages,
      ...company.evidenceBackedStack.frameworks,
      ...company.evidenceBackedStack.infrastructure,
    ])
  ).slice(0, 6);

  const handlePrimaryAction = () => {
    switch (opportunity.recommendedAction.primaryTarget) {
      case 'contacts':
        onFindContacts(company.id);
        break;
      case 'save':
        onToggleSave(opportunity.id);
        break;
      case 'companies':
      case 'job_listing':
      default:
        onExploreCompany(company.id);
        break;
    }
  };

  return (
    <div className="space-y-3 text-left font-sans text-muted-foreground">
      {/* Context Header */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-border/60">
        <span className="font-semibold text-white text-xs whitespace-nowrap">
          Opportunity Context
        </span>
        <OpportunityCategoryBadge category={opportunity.category} compact />
      </div>

      {/* SECTION 1: Company Intelligence */}
      <div className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap">
            <Building2 className="size-3.5 text-site-blue-400 shrink-0" />
            <span>Company Intelligence</span>
          </span>
          <span className="text-[9px] font-mono text-gray-300 bg-white/5 px-1.5 py-0.5 rounded border border-white/10 whitespace-nowrap">
            {company.stage}
          </span>
        </div>

        <div>
          <h5 className="text-xs font-semibold text-white">{company.name}</h5>
          <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
            {company.industry} • {company.location}
          </p>
          <p className="text-[10px] text-gray-300 leading-normal mt-1.5">
            {company.description}
          </p>
        </div>

        {stackTags.length > 0 && (
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide block">
              Evidence-Backed Tech Stack
            </span>
            <div className="flex flex-wrap gap-1">
              {stackTags.map((tech) => (
                <span
                  key={tech}
                  className="px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          data-walkthrough-target="context-company-btn"
          onClick={() => onExploreCompany(company.id)}
          className="w-full py-1.5 px-2 rounded-lg bg-[#1d1d1d] hover:bg-[#262626] text-white text-[10px] font-medium border border-white/10 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
        >
          <span>Open Company Intelligence</span>
          <ArrowRight className="size-3 text-site-blue-400" />
        </button>
      </div>

      {/* SECTION 2: Opportunity Evidence */}
      <div className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap">
            <Radar className="size-3.5 text-site-blue-400 shrink-0" />
            <span>Opportunity Evidence</span>
          </span>
          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10 whitespace-nowrap">
            {opportunity.evidence.qualityLabel}
          </span>
        </div>

        <div>
          <span className="text-[10px] text-gray-200 font-semibold block">
            {opportunity.evidence.classificationLabel}
          </span>
          <p className="text-[9px] font-mono text-muted-foreground mt-0.5 flex items-center gap-1">
            <Clock className="size-2.5 shrink-0" />
            <span>
              {opportunity.category === 'confirmed_job'
                ? `Posted ${opportunity.jobListing?.postedDate ?? opportunity.evidence.observedDate}`
                : `Observed ${opportunity.evidence.observedDate}`}
            </span>
          </p>
          <p className="text-[10px] text-gray-300 leading-relaxed mt-1.5">
            {opportunity.evidence.summary}
          </p>
        </div>

        {/* Source Reference (clearly labelled illustrative demo source) */}
        <div className="p-2 rounded-lg bg-[#0d0d0d] border border-white/5 space-y-1 text-[9px] font-mono">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">
              {opportunity.category === 'confirmed_job' ? 'Job Source:' : 'Source:'}
            </span>
            <span className="text-site-blue-300 inline-flex items-center gap-1">
              <span>Illustrative Demo</span>
              <ExternalLink className="size-2.5" />
            </span>
          </div>
          <p className="text-gray-300 truncate" title={opportunity.evidence.sourceName}>
            {opportunity.evidence.sourceName}
          </p>
          <p className="text-muted-foreground truncate" title={opportunity.evidence.sourceUrlLabel}>
            {opportunity.category === 'confirmed_job' && opportunity.jobListing
              ? `Listing URL: ${opportunity.jobListing.directJobUrlLabel}`
              : `Ref: ${opportunity.evidence.sourceUrlLabel}`}
          </p>
        </div>

        {/* Why the Evidence Matters */}
        <div className="p-2 rounded-lg bg-[#0f1624] border border-site-blue-500/20 text-[10px] leading-relaxed">
          <span className="font-semibold text-site-blue-300 block mb-0.5 text-[9px] font-mono uppercase">
            {opportunity.category === 'early_signal'
              ? 'Why worth monitoring:'
              : 'Why this evidence matters:'}
          </span>
          <p className="text-gray-300">{opportunity.evidence.whyItMatters}</p>
        </div>

        {opportunity.evidence.evidencePoints.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => setIsEvidenceExpanded((prev) => !prev)}
              className="w-full flex items-center justify-between p-1.5 rounded-lg bg-[#191919] hover:bg-[#222222] text-gray-300 hover:text-white text-[10px] font-medium border border-white/5 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-1">
                <FileText className="size-3 text-site-blue-400" />
                <span>
                  {isEvidenceExpanded
                    ? 'Hide Supporting Points'
                    : `View ${opportunity.evidence.evidencePoints.length} Supporting Point${
                        opportunity.evidence.evidencePoints.length === 1 ? '' : 's'
                      }`}
                </span>
              </span>
              {isEvidenceExpanded ? (
                <ChevronUp className="size-3" />
              ) : (
                <ChevronDown className="size-3" />
              )}
            </button>

            {isEvidenceExpanded && (
              <div className="space-y-1.5 text-[9px] font-mono">
                {opportunity.evidence.evidencePoints.map((ev, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 rounded bg-[#0d0d0d] border border-white/5 space-y-0.5"
                  >
                    <div className="flex items-center justify-between text-site-blue-300 font-medium">
                      <span>
                        {idx + 1}. {ev.title}
                      </span>
                      <span className="text-muted-foreground">{ev.date}</span>
                    </div>
                    <p className="text-gray-300 font-sans text-[10px]">{ev.detail}</p>
                    <p className="text-muted-foreground">{ev.source}</p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* SECTION 3: Profile-to-Opportunity Explanation */}
      <div className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-2">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="size-3.5 text-emerald-400 shrink-0" />
          <span className="text-[11px] font-semibold text-white">
            Why this appeared in your radar
          </span>
        </div>
        <ul className="space-y-1.5 text-[10px] text-gray-300">
          {alignment.explanationBullets.map((reason, idx) => (
            <li key={idx} className="flex items-start gap-1.5 leading-snug">
              <span className="size-1 rounded-full bg-site-blue-400 mt-1.5 shrink-0" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* SECTION 4: Related Opportunities */}
      {company.relatedOpportunities.length > 0 && (
        <div className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-1.5">
          <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide block">
            Related Opportunities
          </span>
          <div className="space-y-1">
            {company.relatedOpportunities.map((rel, idx) => {
              const linked = allOpportunities.find((o) => o.id === rel.opportunityId);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (linked && onSelectOpportunity) {
                      onSelectOpportunity(linked.id);
                    } else {
                      onExploreCompany(company.id);
                    }
                  }}
                  className="w-full flex items-center justify-between text-left text-[10px] text-gray-200 bg-[#191919] hover:bg-[#212121] px-2 py-1.5 rounded border border-white/5 transition-colors cursor-pointer"
                >
                  <span className="truncate">{rel.title}</span>
                  <OpportunityCategoryBadge category={rel.category} compact />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 5: Recommended Next Action */}
      <div className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-2">
        <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide block">
          Recommended Next Action
        </span>
        <p className="text-[10.5px] text-gray-200 leading-snug">
          {opportunity.recommendedAction.description}
        </p>
        <div className="flex flex-col gap-1.5 pt-0.5">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="w-full py-1.5 px-2.5 rounded-lg bg-site-blue-600 hover:bg-site-blue-500 text-white text-[10.5px] font-medium transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>{opportunity.recommendedAction.label}</span>
            <ArrowRight className="size-3" />
          </button>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onFindContacts(company.id)}
              className="py-1.5 px-2 rounded-lg bg-[#1d1d1d] hover:bg-[#252525] text-gray-200 text-[10px] font-medium border border-white/10 transition-colors cursor-pointer inline-flex items-center justify-center gap-1"
            >
              <Users className="size-3 text-site-blue-400" />
              <span>Contacts</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleSave(opportunity.id)}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer inline-flex items-center justify-center gap-1 ${
                isSaved
                  ? 'bg-amber-950/30 border-amber-500/35 text-amber-300'
                  : 'bg-[#1d1d1d] hover:bg-[#252525] border-white/10 text-gray-200'
              }`}
            >
              <Bookmark className={`size-3 ${isSaved ? 'fill-amber-300' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
