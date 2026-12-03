import React, { useState, useEffect } from 'react';
import {
  Zap,
  Briefcase,
  Clock,
  ExternalLink,
  Bookmark,
  Building2,
  Users,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Radio,
  FileCheck2,
} from 'lucide-react';
import {
  HiringSignalItem,
  ConfirmedJobItem,
  SAMPLE_HIRING_SIGNALS,
  SAMPLE_CONFIRMED_JOBS,
} from './heroPreviewData';

interface DiscoveryFeedViewProps {
  onExploreCompany: (companyId: string) => void;
  onFindContacts: (companyName: string) => void;
  onOpenOutreach?: (contactId?: string) => void;
  initialFilter?: 'all' | 'signals' | 'jobs';
}

export const DiscoveryFeedView: React.FC<DiscoveryFeedViewProps> = ({
  onExploreCompany,
  onFindContacts,
  initialFilter = 'signals',
}) => {
  const [filter, setFilter] = useState<'all' | 'signals' | 'jobs'>(initialFilter);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);
  const [expandedSignals, setExpandedSignals] = useState<Record<string, boolean>>({
    'sig-1': true, // Expanded by default to showcase evidence
  });
  const [savedItems, setSavedItems] = useState<Record<string, boolean>>({
    'sig-1': false,
    'job-1': true,
  });

  const toggleExpand = (id: string) => {
    setExpandedSignals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Category Discovery Filter Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <div className="flex items-center gap-1.5 bg-[#141414] p-1 rounded-lg border border-white/5 overflow-x-auto max-w-full scrollbar-none">
          <button
            type="button"
            onClick={() => setFilter('signals')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              filter === 'signals'
                ? 'bg-site-blue-600 text-white shadow-xs'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Radio className="size-3 text-site-blue-400 shrink-0" />
            <span>Hiring Signals (2)</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('jobs')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              filter === 'jobs'
                ? 'bg-[#252525] text-white'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Briefcase className="size-3 shrink-0" />
            <span>Confirmed Jobs (2)</span>
          </button>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              filter === 'all'
                ? 'bg-[#252525] text-white'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            All (4)
          </button>
        </div>

        <span className="text-[10px] font-mono text-muted-foreground hidden sm:inline-block">
          Profile: <span className="text-emerald-400 font-medium">Shekhar Thakur</span> (BLR)
        </span>
      </div>

      {/* FEED ITEMS LIST */}
      <div className="space-y-3">
        {/* HIRING SIGNALS */}
        {(filter === 'all' || filter === 'signals') &&
          SAMPLE_HIRING_SIGNALS.map((sig: HiringSignalItem) => {
            const isExpanded = !!expandedSignals[sig.id];
            const isSaved = !!savedItems[sig.id];

            return (
              <div
                key={sig.id}
                className="rounded-xl p-3.5 bg-gradient-to-b from-[#161616] to-[#111111] border border-site-blue-500/35 shadow-lg space-y-3 transition-all hover:border-site-blue-400/50"
              >
                {/* Header row: Category Pill + Date + Save */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-site-blue-950/70 text-site-blue-300 border border-site-blue-500/40 shadow-xs">
                      <Zap className="size-3 text-site-blue-400 animate-pulse" />
                      Potential Hiring Signal
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-muted-foreground border border-white/5">
                      {sig.signalCategory}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                      <Clock className="size-2.5" />
                      {sig.observedDate}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleSave(sig.id, e)}
                      className={`p-1 rounded hover:bg-white/10 transition-colors cursor-pointer ${
                        isSaved ? 'text-amber-400' : 'text-muted-foreground'
                      }`}
                      title={isSaved ? 'Saved opportunity' : 'Save opportunity'}
                    >
                      <Bookmark className={`size-3.5 ${isSaved ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Company Name & Match Score */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-semibold text-white tracking-tight">
                        {sig.companyName}
                      </h4>
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-500/30">
                        {sig.recencyStatus.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 font-medium mt-0.5">
                      {sig.headline}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">
                      {sig.description}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/40 shadow-xs">
                      <ShieldCheck className="size-3 text-emerald-400" />
                      {sig.compatibility.overallScore}% Profile Match
                    </span>
                    <p className="text-[9px] text-muted-foreground mt-0.5 font-mono">
                      Skills: {sig.compatibility.technicalSkills}%
                    </p>
                  </div>
                </div>

                {/* Toggleable Detailed Verifiable Evidence */}
                <div className="rounded-lg bg-[#0e0e0e] border border-white/5 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleExpand(sig.id)}
                    className="w-full flex items-center justify-between p-2.5 text-left text-[11px] font-medium text-gray-200 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5">
                      <FileCheck2 className="size-3.5 text-site-blue-400" />
                      <span>Verifiable Supporting Evidence ({sig.evidencePoints.length} sources)</span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="size-3 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="size-3 text-muted-foreground" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-3 pt-1 border-t border-white/5 space-y-2 text-[10px] font-mono">
                      {sig.evidencePoints.map((ev, idx) => (
                        <div
                          key={idx}
                          className="p-2 rounded bg-[#141414] border border-white/5 space-y-0.5"
                        >
                          <div className="flex items-center justify-between text-gray-200 font-sans font-medium">
                            <span className="text-site-blue-300">● {ev.title}</span>
                            <span className="text-[9px] text-muted-foreground font-mono">{ev.date}</span>
                          </div>
                          <p className="text-gray-300 font-sans text-[11px]">{ev.detail}</p>
                          <p className="text-[9px] text-muted-foreground font-mono">
                            Source: {ev.source}
                          </p>
                        </div>
                      ))}

                      {/* Why it Matters Card */}
                      <div className="p-2.5 rounded-md bg-site-blue-950/30 border border-site-blue-500/30 font-sans text-[11px]">
                        <span className="font-semibold text-site-blue-300 block mb-0.5">
                          💡 Why this signal may matter to you:
                        </span>
                        <p className="text-gray-300 leading-relaxed">{sig.whyItMatters}</p>
                      </div>

                      {/* Data Integrity Disclaimer */}
                      <div className="p-2 rounded bg-amber-950/20 border border-amber-500/20 font-sans text-[10px] text-amber-200/90 leading-normal">
                        <strong>Data Integrity Notice:</strong> {sig.disclaimer}
                      </div>
                    </div>
                  )}
                </div>

                {/* Technology Badges */}
                <div className="flex flex-wrap items-center gap-1 pt-1">
                  <span className="text-[10px] text-muted-foreground font-mono mr-1">Stack:</span>
                  {sig.relatedTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onExploreCompany(sig.companyName)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#202020] hover:bg-[#2a2a2a] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
                    >
                      <Building2 className="size-3 text-site-blue-400" />
                      <span>Company Intelligence</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onFindContacts(sig.companyName)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-site-blue-600/90 hover:bg-site-blue-600 text-white text-[11px] font-medium transition-colors cursor-pointer shadow-xs"
                    >
                      <Users className="size-3" />
                      <span>Find Relevant Contacts</span>
                    </button>
                  </div>

                  <a
                    href={sig.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-white transition-colors"
                  >
                    <span>View Public Source</span>
                    <ExternalLink className="size-2.5" />
                  </a>
                </div>
              </div>
            );
          })}

        {/* CONFIRMED JOBS */}
        {(filter === 'all' || filter === 'jobs') &&
          SAMPLE_CONFIRMED_JOBS.map((job: ConfirmedJobItem) => {
            const isSaved = !!savedItems[job.id];

            return (
              <div
                key={job.id}
                className="rounded-xl p-3.5 bg-gradient-to-b from-[#151515] to-[#101010] border border-white/10 shadow-md space-y-3 transition-all hover:border-white/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 shadow-xs">
                      <Briefcase className="size-3 text-emerald-400" />
                      Confirmed Job Opening
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 text-muted-foreground border border-white/5">
                      ATS: {job.sourceATS}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1">
                      <Clock className="size-2.5" />
                      {job.postedAgo}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleSave(job.id, e)}
                      className={`p-1 rounded hover:bg-white/10 transition-colors cursor-pointer ${
                        isSaved ? 'text-amber-400' : 'text-muted-foreground'
                      }`}
                      title={isSaved ? 'Saved opportunity' : 'Save opportunity'}
                    >
                      <Bookmark className={`size-3.5 ${isSaved ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-tight">
                      {job.jobTitle}
                    </h4>
                    <p className="text-[11px] text-gray-300 font-medium mt-0.5">
                      {job.companyName} • {job.location}
                    </p>
                    <p className="text-[10px] text-emerald-400 font-mono mt-0.5">
                      {job.salaryRange} • {job.experienceRequirement}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-500/40">
                      <ShieldCheck className="size-3" />
                      {job.compatibility.overallScore}% ATS Match
                    </span>
                  </div>
                </div>

                {/* Required Skills */}
                <div className="flex flex-wrap items-center gap-1 pt-1">
                  <span className="text-[10px] text-muted-foreground font-mono mr-1">Required:</span>
                  {job.requiredSkills.map((sk) => (
                    <span
                      key={sk}
                      className="px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                {/* Job Action Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => onExploreCompany(job.companyName)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#202020] hover:bg-[#2a2a2a] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
                  >
                    <Building2 className="size-3 text-site-blue-400" />
                    <span>Company Intelligence</span>
                  </button>

                  <a
                    href={job.applicationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-medium transition-colors cursor-pointer shadow-xs"
                  >
                    <span>View ATS Application</span>
                    <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
