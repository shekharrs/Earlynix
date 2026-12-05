import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  Users,
  Send,
  Radar,
  FileCode2,
  Calendar,
  Layers,
  Check,
  Building2,
} from 'lucide-react';
import {
  SAMPLE_COMPANIES,
  SAMPLE_COMPANY_INTELLIGENCE,
  CompanyIntelligenceProfile,
} from './heroPreviewData';
import { OpportunityCategoryBadge } from './OpportunityCategoryBadge';

interface CompanyIntelligenceViewProps {
  onFindContacts: (companyId: string) => void;
  onStartOutreach: () => void;
  onExploreOpportunities: () => void;
  selectedCompany?: CompanyIntelligenceProfile;
  onSelectCompany?: (companyId: string) => void;
  onSelectOpportunity?: (opportunityId: string) => void;
  externalSaveCompanyTick?: number;
}

export const CompanyIntelligenceView: React.FC<CompanyIntelligenceViewProps> = ({
  onFindContacts,
  onStartOutreach,
  onExploreOpportunities,
  selectedCompany = SAMPLE_COMPANY_INTELLIGENCE,
  onSelectCompany,
  onSelectOpportunity,
  externalSaveCompanyTick = 0,
}) => {
  const company = selectedCompany;
  const [savedCompanies, setSavedCompanies] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (externalSaveCompanyTick > 0) {
      setSavedCompanies((prev) => ({ ...prev, [company.id]: true }));
    }
  }, [externalSaveCompanyTick, company.id]);
  const [notesByCompany, setNotesByCompany] = useState<Record<string, string>>({
    'comp-kubescale':
      'Focus on their new TypeScript & React telemetry console activity and engineering leadership update.',
  });
  const [isEditingNotes, setIsEditingNotes] = useState<boolean>(false);
  const [savedNoteNotification, setSavedNoteNotification] = useState<boolean>(false);

  const isSaved = !!savedCompanies[company.id];
  const currentNote =
    notesByCompany[company.id] ??
    `Monitoring ${company.name} for alignment with preferred engineering roles.`;

  const handleSaveNotes = () => {
    setIsEditingNotes(false);
    setSavedNoteNotification(true);
    setTimeout(() => setSavedNoteNotification(false), 2000);
  };

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Company Switcher Strip */}
      {onSelectCompany && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 border-b border-white/5 scrollbar-none">
          <span className="text-[10px] font-mono text-muted-foreground shrink-0 inline-flex items-center gap-1 mr-1">
            <Building2 className="size-3 text-site-blue-400" />
            <span>Companies:</span>
          </span>
          {SAMPLE_COMPANIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setIsEditingNotes(false);
                onSelectCompany(c.id);
              }}
              className={`px-2 py-1 rounded-md text-[10px] font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                c.id === company.id
                  ? 'bg-[#222222] text-white border-site-blue-500/40'
                  : 'bg-[#131313] text-muted-foreground border-white/5 hover:text-white'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {/* Company Header & Top Action Bar */}
      <div className="rounded-xl p-3.5 bg-[#141414] border border-white/10 space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-3 min-w-0">
            <div className="size-10 rounded-xl bg-[#1f1f1f] flex items-center justify-center text-white font-semibold text-sm shrink-0 border border-white/10">
              {company.initials}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-semibold text-white tracking-tight truncate">
                  {company.name}
                </h3>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10 shrink-0">
                  {company.stage}
                </span>
              </div>
              <p className="text-[11px] text-gray-300 mt-0.5 truncate">
                {company.industry} • {company.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-walkthrough-target="company-save-btn"
              onClick={() =>
                setSavedCompanies((prev) => ({ ...prev, [company.id]: !prev[company.id] }))
              }
              className={`h-8 px-3 rounded-lg border transition-colors cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-medium shrink-0 whitespace-nowrap ${
                isSaved
                  ? 'bg-amber-950/35 border-amber-500/40 text-amber-300'
                  : 'bg-[#1f1f1f] border-white/10 text-muted-foreground hover:text-white'
              }`}
            >
              <Bookmark className={`size-3.5 shrink-0 ${isSaved ? 'fill-amber-300 text-amber-300' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save Company'}</span>
            </button>
            <span
              className="h-8 px-2.5 rounded-lg bg-[#191919] border border-white/10 text-muted-foreground inline-flex items-center text-[10px] font-mono shrink-0 whitespace-nowrap"
              title="Illustrative demo domain"
            >
              {company.websiteLabel}
            </span>
          </div>
        </div>

        {/* Company Overview Description */}
        <p className="text-[11px] text-gray-300 leading-relaxed bg-[#0f0f0f] p-2.5 rounded-lg border border-white/5">
          {company.description}
        </p>

        {/* Products and Services Badges */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[10px] font-mono text-muted-foreground mr-1">Products:</span>
          {company.productsAndServices.map((prod) => (
            <span
              key={prod}
              className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-gray-200"
            >
              {prod}
            </span>
          ))}
        </div>
      </div>

      {/* Section 1: Evidence-Backed Technology Stack */}
      <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap">
            <FileCode2 className="size-3.5 text-site-blue-400 shrink-0" />
            <span>Evidence-Backed Technology Stack</span>
          </span>
          <span className="text-[9px] font-mono text-gray-300 bg-white/5 px-2 py-0.5 rounded border border-white/10 whitespace-nowrap">
            Observed in public artifacts (Illustrative)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
          {[
            { label: 'Languages', items: company.evidenceBackedStack.languages },
            { label: 'Frameworks', items: company.evidenceBackedStack.frameworks },
            { label: 'Infrastructure', items: company.evidenceBackedStack.infrastructure },
            { label: 'Developer Tools', items: company.evidenceBackedStack.developerTools },
          ].map((group) => (
            <div key={group.label} className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-1">
              <span className="font-mono text-muted-foreground uppercase text-[9px] block">
                {group.label}:
              </span>
              <div className="flex flex-wrap gap-1">
                {group.items.length > 0 ? (
                  group.items.map((item) => (
                    <span
                      key={item}
                      className="px-1.5 py-0.5 rounded bg-white/5 text-gray-200 border border-white/5 font-mono"
                    >
                      {item}
                    </span>
                  ))
                ) : (
                  <span className="text-muted-foreground font-mono text-[9px]">Not specified</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Hiring Intelligence & Related Opportunities */}
      <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap">
            <Radar className="size-3.5 text-site-blue-400 shrink-0" />
            <span>Hiring Intelligence Summary</span>
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-500/25 whitespace-nowrap">
              {company.hiringIntelligence.confirmedVacanciesCount} Confirmed Job
              {company.hiringIntelligence.confirmedVacanciesCount === 1 ? '' : 's'}
            </span>
            <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-site-blue-950/60 text-site-blue-300 border border-site-blue-500/30 whitespace-nowrap">
              {company.hiringIntelligence.potentialSignalsCount} Signal
              {company.hiringIntelligence.potentialSignalsCount === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        <p className="text-[11px] text-gray-300 leading-relaxed">
          {company.hiringIntelligence.summary}
        </p>

        <div className="space-y-1.5 pt-1 border-t border-white/5">
          <span className="text-[10px] font-mono text-muted-foreground block">
            Related Opportunities at {company.name}:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {company.relatedOpportunities.map((op, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (op.opportunityId && onSelectOpportunity) {
                    onSelectOpportunity(op.opportunityId);
                  }
                  onExploreOpportunities();
                }}
                className="px-2.5 py-1 rounded-md bg-[#191919] hover:bg-[#222222] border border-white/10 text-[10px] text-gray-200 inline-flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>{op.title}</span>
                <OpportunityCategoryBadge category={op.category} compact />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Chronological Company Activity Log */}
      <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
        <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
          <Calendar className="size-3.5 text-site-blue-400" />
          <span>Observed Company Activity Timeline</span>
        </span>

        <div className="space-y-2">
          {company.companyActivity.map((act, idx) => (
            <div
              key={idx}
              className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-0.5"
            >
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-site-blue-300 flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-site-blue-400" />
                  {act.category}
                </span>
                <span className="text-muted-foreground font-mono text-[9px]">{act.date}</span>
              </div>
              <p className="text-[11px] text-gray-200">{act.headline}</p>
              <p className="text-[9px] text-muted-foreground font-mono">Source: {act.source}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Candidate Research Notes */}
      <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
            <Layers className="size-3.5 text-site-blue-400" />
            <span>Personal Research Notes</span>
          </span>
          {savedNoteNotification && (
            <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
              <Check className="size-3" /> Saved
            </span>
          )}
        </div>

        {isEditingNotes ? (
          <div className="space-y-2">
            <textarea
              value={currentNote}
              onChange={(e) =>
                setNotesByCompany((prev) => ({ ...prev, [company.id]: e.target.value }))
              }
              rows={2}
              className="w-full bg-[#181818] border border-site-blue-500/50 rounded-lg p-2 text-white text-[11px] outline-none font-sans"
            />
            <button
              type="button"
              onClick={handleSaveNotes}
              className="px-3 py-1 rounded bg-site-blue-600 hover:bg-site-blue-500 text-white text-[10px] font-medium transition-colors cursor-pointer"
            >
              Save Notes
            </button>
          </div>
        ) : (
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsEditingNotes(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsEditingNotes(true);
              }
            }}
            className="p-2.5 rounded-lg bg-[#181818] hover:bg-[#1f1f1f] border border-white/5 cursor-pointer transition-colors"
          >
            <p className="text-[11px] text-gray-300 italic">&ldquo;{currentNote}&rdquo;</p>
            <span className="text-[9px] text-muted-foreground font-mono mt-1 block">
              Click to edit personal research note
            </span>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
        <button
          type="button"
          onClick={onExploreOpportunities}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#202020] hover:bg-[#282828] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
        >
          <Radar className="size-3 text-site-blue-400" />
          <span>Back to Opportunity Radar</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-walkthrough-target="company-contacts-btn"
            onClick={() => onFindContacts(company.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#202020] hover:bg-[#282828] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
          >
            <Users className="size-3 text-site-blue-400" />
            <span>Discover Contacts</span>
          </button>
          <button
            type="button"
            onClick={onStartOutreach}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-site-blue-600 hover:bg-site-blue-500 text-white text-[11px] font-medium transition-colors cursor-pointer"
          >
            <Send className="size-3" />
            <span>Open Outreach</span>
          </button>
        </div>
      </div>
    </div>
  );
};
