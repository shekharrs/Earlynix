import React, { useState } from 'react';
import {
  ExternalLink,
  Bookmark,
  Users,
  Send,
  Radio,
  FileCode2,
  Calendar,
  Layers,
  Sparkles,
  Check,
} from 'lucide-react';
import {
  SAMPLE_COMPANY_INTELLIGENCE,
  CompanyIntelligenceProfile,
} from './heroPreviewData';

interface CompanyIntelligenceViewProps {
  onFindContacts: (companyName: string) => void;
  onStartOutreach: (contactName?: string) => void;
  onExploreOpportunities: () => void;
  initialCompany?: CompanyIntelligenceProfile;
}

export const CompanyIntelligenceView: React.FC<CompanyIntelligenceViewProps> = ({
  onFindContacts,
  onStartOutreach,
  onExploreOpportunities,
  initialCompany = SAMPLE_COMPANY_INTELLIGENCE,
}) => {
  const company = initialCompany;
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [userNotes, setUserNotes] = useState<string>(
    'Focus on their new telemetry-web dashboard monorepo initialized in TypeScript.'
  );
  const [isEditingNotes, setIsEditingNotes] = useState<boolean>(false);
  const [savedNoteNotification, setSavedNoteNotification] = useState<boolean>(false);

  const handleSaveNotes = () => {
    setIsEditingNotes(false);
    setSavedNoteNotification(true);
    setTimeout(() => setSavedNoteNotification(false), 2000);
  };

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Company Header & Top Action Bar */}
      <div className="rounded-xl p-3.5 bg-gradient-to-b from-[#181818] to-[#121212] border border-white/10 shadow-lg space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-3 min-w-0">
            <div className="size-10 rounded-xl bg-gradient-to-br from-site-blue-600 to-indigo-700 flex items-center justify-center text-white font-bold text-sm shadow-md shrink-0 border border-white/10">
              KS
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-white tracking-tight truncate">
                  {company.name}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-site-blue-500/20 text-site-blue-300 font-semibold border border-site-blue-500/30 shrink-0">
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
              onClick={() => setIsSaved(!isSaved)}
              className={`h-8 px-3 rounded-lg border transition-all cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-medium shrink-0 whitespace-nowrap ${
                isSaved
                  ? 'bg-amber-950/40 border-amber-500/40 text-amber-300'
                  : 'bg-[#1f1f1f] border-white/10 text-muted-foreground hover:text-white'
              }`}
            >
              <Bookmark className={`size-3.5 shrink-0 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
              <span className="whitespace-nowrap">{isSaved ? 'Saved' : 'Save Company'}</span>
            </button>
            <a
              href={company.website}
              target="_blank"
              rel="noreferrer"
              className="h-8 px-3 rounded-lg bg-[#1f1f1f] hover:bg-[#282828] border border-white/10 text-muted-foreground hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-medium shrink-0 whitespace-nowrap"
              title="Open Company Website"
            >
              <ExternalLink className="size-3.5 shrink-0" />
              <span className="whitespace-nowrap">Website</span>
            </a>
          </div>
        </div>

        {/* Company Overview Description */}
        <p className="text-[11px] text-gray-300 leading-relaxed font-sans bg-[#0f0f0f] p-2.5 rounded-lg border border-white/5">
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

      {/* Main Content: 4 Interactive Sections */}
      <div className="space-y-3">
        {/* Section 1: Observable Technology Stack */}
        <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <FileCode2 className="size-3.5 text-site-blue-400 shrink-0" />
              <span>Observable Technology Stack</span>
            </span>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/30 whitespace-nowrap shrink-0">
              Observable from Public Repositories & Deploys
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
            <div className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-1">
              <span className="font-mono text-muted-foreground uppercase text-[9px] block">Languages:</span>
              <div className="flex flex-wrap gap-1">
                {company.technologyStack.languages.map((l) => (
                  <span key={l} className="px-1.5 py-0.5 rounded bg-site-blue-500/10 text-site-blue-300 border border-site-blue-500/20 font-mono">
                    {l}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-1">
              <span className="font-mono text-muted-foreground uppercase text-[9px] block">Frameworks:</span>
              <div className="flex flex-wrap gap-1">
                {company.technologyStack.frameworks.map((f) => (
                  <span key={f} className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-mono">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-1">
              <span className="font-mono text-muted-foreground uppercase text-[9px] block">Infrastructure:</span>
              <div className="flex flex-wrap gap-1">
                {company.technologyStack.infrastructure.map((inf) => (
                  <span key={inf} className="px-1.5 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5 font-mono">
                    {inf}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-1">
              <span className="font-mono text-muted-foreground uppercase text-[9px] block">Developer Tools:</span>
              <div className="flex flex-wrap gap-1">
                {company.technologyStack.developerTools.map((t) => (
                  <span key={t} className="px-1.5 py-0.5 rounded bg-white/5 text-gray-300 border border-white/5 font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Hiring Intelligence & Opportunity Status */}
        <div className="rounded-xl p-3 bg-gradient-to-b from-[#141414] to-[#101010] border border-site-blue-500/30 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <Radio className="size-3.5 text-site-blue-400 animate-pulse shrink-0" />
              <span>Hiring Intelligence & Pre-Vacancy Status</span>
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 whitespace-nowrap">
                0 Public Job Posts
              </span>
              <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-site-blue-500/20 text-site-blue-300 font-semibold border border-site-blue-500/30 whitespace-nowrap">
                2 Potential Signals
              </span>
            </div>
          </div>

          <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
            {company.hiringIntelligence.summary}
          </p>

          <div className="space-y-1.5 pt-1 border-t border-white/5">
            <span className="text-[10px] font-mono text-muted-foreground block">
              Suggested Target Roles:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {company.relatedOpportunities.map((op, idx) => (
                <div
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-[#191919] border border-white/10 text-[10px] text-gray-200 flex items-center gap-1.5"
                >
                  <Sparkles className="size-2.5 text-site-blue-400" />
                  <span>{op.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 3: Chronological Company Activity Log */}
        <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
          <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
            <Calendar className="size-3.5 text-site-blue-400" />
            Publicly Observable Activity Timeline
          </span>

          <div className="space-y-2">
            {company.companyActivity.map((act, idx) => (
              <div
                key={idx}
                className="p-2 rounded-lg bg-[#181818] border border-white/5 space-y-0.5 font-sans"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-site-blue-300 flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-site-blue-400" />
                    {act.category}
                  </span>
                  <span className="text-muted-foreground font-mono text-[9px]">{act.date}</span>
                </div>
                <p className="text-[11px] text-gray-200">{act.headline}</p>
                <p className="text-[9px] text-muted-foreground font-mono">
                  Source: {act.source}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Candidate Research Notes */}
        <div className="rounded-xl p-3 bg-[#131313] border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-white flex items-center gap-1.5">
              <Layers className="size-3.5 text-site-blue-400" />
              Personal Research Notes
            </span>
            {savedNoteNotification && (
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <Check className="size-3" /> Saved to profile
              </span>
            )}
          </div>

          {isEditingNotes ? (
            <div className="space-y-2">
              <textarea
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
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
              onClick={() => setIsEditingNotes(true)}
              className="p-2.5 rounded-lg bg-[#181818] hover:bg-[#1f1f1f] border border-white/5 cursor-pointer transition-colors"
            >
              <p className="text-[11px] text-gray-300 font-sans italic">
                &ldquo;{userNotes}&rdquo;
              </p>
              <span className="text-[9px] text-muted-foreground font-mono mt-1 block">
                Click to edit personal research note
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
        <button
          type="button"
          onClick={onExploreOpportunities}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#202020] hover:bg-[#282828] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
        >
          <Radio className="size-3 text-site-blue-400" />
          <span>Explore All Opportunities</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onFindContacts(company.name)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#202020] hover:bg-[#282828] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
          >
            <Users className="size-3 text-site-blue-400" />
            <span>Find Relevant Contacts</span>
          </button>
          <button
            type="button"
            onClick={() => onStartOutreach()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-site-blue-600 hover:bg-site-blue-500 text-white text-[11px] font-medium transition-colors cursor-pointer shadow-md"
          >
            <Send className="size-3" />
            <span>Start Outreach</span>
          </button>
        </div>
      </div>
    </div>
  );
};
