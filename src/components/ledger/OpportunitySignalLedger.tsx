import React, { useState } from 'react';
import {
  Zap,
  CheckCircle2,
  GitCommit,
  Calendar,
  Search,
} from 'lucide-react';

export interface LedgerEntry {
  id: string;
  discoveryDate: string;
  companyName: string;
  companyDescription: string;
  stageAndLocation: string;
  classification: 'signal' | 'vacancy';
  roleOrFocus: string;
  techStack: string[];
  evidenceDetails: string;
  sourceReferences: string;
  candidateRelevance: number;
  recommendedAction: string;
}

const SAMPLE_ENTRIES: LedgerEntry[] = [
  {
    id: 'SIG-8492',
    discoveryDate: '24 Nov 2026',
    companyName: 'AuraScale Systems',
    companyDescription: 'Cloud telemetry & developer observability platform for high-scale microservices.',
    stageAndLocation: 'Seed ($3.2M) • Bengaluru & Remote',
    classification: 'signal',
    roleOrFocus: 'Core Frontend & Dashboard Expansion',
    techStack: ['React', 'TypeScript', 'Tailwind', 'Go'],
    evidenceDetails:
      'VP of Engineering appointed 3 weeks ago (ex-Postman). Public GitHub activity indicates active development of a new web console. No public job listing posted yet.',
    sourceReferences: 'RoC filings • Public GitHub telemetry repo • Engineering leadership updates',
    candidateRelevance: 96,
    recommendedAction: 'Prepare context-rich founder / EM inquiry referencing web console migration',
  },
  {
    id: 'VAC-1094',
    discoveryDate: '22 Nov 2026',
    companyName: 'VertexPay Financial',
    companyDescription: 'Modern payment orchestration API suite for digital merchants across India.',
    stageAndLocation: 'Series A ($8.5M) • Mumbai & Bengaluru (Hybrid)',
    classification: 'vacancy',
    roleOrFocus: 'Junior Frontend Engineer (React / TypeScript)',
    techStack: ['React 18', 'TypeScript', 'Next.js', 'REST APIs'],
    evidenceDetails:
      'Confirmed public vacancy published directly on company ATS. Target experience: 0–2 years. Compensation bracket: INR 7–11 LPA.',
    sourceReferences: 'Verified Company ATS • Active vacancy record #48102',
    candidateRelevance: 93,
    recommendedAction: 'Direct application with contextual project portfolio & verified engineering lead contact',
  },
  {
    id: 'SIG-8401',
    discoveryDate: '19 Nov 2026',
    companyName: 'KlarityAI Tools',
    companyDescription: 'Autonomous code review and schema migration copilot for engineering teams.',
    stageAndLocation: 'Pre-Seed • Hyderabad & Remote',
    classification: 'signal',
    roleOrFocus: 'Early Web Interface & CLI Team',
    techStack: ['TypeScript', 'Node.js', 'React', 'Python'],
    evidenceDetails:
      'Headcount expanded +40% in last 60 days following product beta launch. Repository commits reflect rapid SDK integrations.',
    sourceReferences: 'Developer release notes • GitHub public PR logs • Team directory growth',
    candidateRelevance: 89,
    recommendedAction: 'Early connection with founding engineer before formal public recruiting cycles',
  },
];

interface OpportunitySignalLedgerProps {
  className?: string;
}

export const OpportunitySignalLedger: React.FC<OpportunitySignalLedgerProps> = ({
  className = '',
}) => {
  const [filter, setFilter] = useState<'all' | 'signal' | 'vacancy'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = SAMPLE_ENTRIES.filter((entry) => {
    if (filter === 'signal' && entry.classification !== 'signal') return false;
    if (filter === 'vacancy' && entry.classification !== 'vacancy') return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        entry.companyName.toLowerCase().includes(q) ||
        entry.techStack.some((t) => t.toLowerCase().includes(q)) ||
        entry.roleOrFocus.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div
      className={`rounded-card border border-brand-border bg-white shadow-card overflow-hidden text-left font-sans ${className}`}
    >
      {/* 1. Ledger Title & Meta Header */}
      <div className="bg-brand-paper px-4 py-3 sm:px-6 sm:py-3.5 border-b border-brand-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center space-x-2.5">
          <span className="h-2 w-2 rounded-full bg-brand-forest" />
          <span className="font-mono text-xs uppercase tracking-wider font-semibold text-brand-ink">
            OPPORTUNITY SIGNAL LEDGER
          </span>
          <span className="text-brand-border font-mono">|</span>
          <span className="font-mono text-[11px] text-brand-muted">
            INDEX 2026-IN-048
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <span className="font-mono text-[11px] text-brand-forest bg-brand-sage/40 px-2 py-0.5 rounded border border-brand-forest/20">
            Illustrative Interface Preview
          </span>
        </div>
      </div>

      {/* 2. Ledger Controls & Filters */}
      <div className="p-4 sm:p-5 border-b border-brand-border bg-white flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stack (React, Go) or company..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-brand-paper/50 border border-brand-border rounded-btn text-brand-ink placeholder:text-brand-muted focus:outline-none focus:border-brand-forest focus:ring-1 focus:ring-brand-forest"
          />
        </div>

        {/* Classification Filter Tabs */}
        <div className="flex items-center space-x-1 border border-brand-border p-1 rounded-btn bg-brand-paper/60 text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-btn font-medium transition-colors ${
              filter === 'all'
                ? 'bg-[#466653] text-white shadow-subtle'
                : 'text-brand-muted hover:text-brand-ink hover:bg-white'
            }`}
          >
            All Entries ({SAMPLE_ENTRIES.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('signal')}
            className={`px-2.5 py-1 rounded-btn font-medium transition-colors ${
              filter === 'signal'
                ? 'bg-[#466653] text-white shadow-subtle'
                : 'text-brand-muted hover:text-brand-ink hover:bg-white'
            }`}
          >
            Pre-Vacancy Signals
          </button>
          <button
            type="button"
            onClick={() => setFilter('vacancy')}
            className={`px-2.5 py-1 rounded-btn font-medium transition-colors ${
              filter === 'vacancy'
                ? 'bg-[#466653] text-white shadow-subtle'
                : 'text-brand-muted hover:text-brand-ink hover:bg-white'
            }`}
          >
            Confirmed Jobs
          </button>
        </div>
      </div>

      {/* 3. Ledger Entries Feed */}
      <div className="divide-y divide-brand-border">
        {filteredEntries.map((entry) => {
          const isSignal = entry.classification === 'signal';
          return (
            <article
              key={entry.id}
              className={`p-4 sm:p-5 transition-colors ${
                isSignal ? 'bg-brand-paper/25 hover:bg-brand-paper/50' : 'bg-white hover:bg-brand-paper/30'
              }`}
            >
              {/* Header row: Identification + Classification Badge + Match Score */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5">
                <div className="flex items-center space-x-2 text-xs">
                  <span className="font-mono text-brand-muted text-[11px] font-semibold">
                    [{entry.id}]
                  </span>
                  <span className="text-brand-border">•</span>
                  <span className="flex items-center gap-1 text-[11px] text-brand-muted font-mono">
                    <Calendar className="h-3 w-3" />
                    {entry.discoveryDate}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {isSignal ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-sage/60 text-brand-forest border border-brand-forest/20">
                      <Zap className="h-3 w-3 text-brand-forest" />
                      Potential Hiring Signal
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-brand-success border border-emerald-200">
                      <CheckCircle2 className="h-3 w-3 text-brand-success" />
                      Confirmed Vacancy
                    </span>
                  )}

                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-brand-paper border border-brand-border text-brand-ink">
                    {entry.candidateRelevance}% Match
                  </span>
                </div>
              </div>

              {/* Main Information */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
                {/* Left 8 cols: Company & Role context */}
                <div className="md:col-span-8 space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="font-display text-base sm:text-lg font-medium text-brand-ink">
                      {entry.companyName}
                    </h4>
                    <span className="text-xs text-brand-muted font-sans">
                      • {entry.stageAndLocation}
                    </span>
                  </div>

                  <p className="text-xs text-brand-muted leading-relaxed font-sans">
                    {entry.companyDescription}
                  </p>

                  <div className="text-xs font-medium text-brand-ink pt-0.5 flex items-center gap-1.5">
                    <span className="text-brand-muted font-normal">Opportunity:</span>
                    <span>{entry.roleOrFocus}</span>
                  </div>

                  {/* Evidence block */}
                  <div className="mt-2.5 p-2.5 rounded-btn bg-white border border-brand-border text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-brand-forest font-semibold text-[11px] font-mono">
                      <GitCommit className="h-3.5 w-3.5" />
                      <span>EVIDENCE &amp; DETECTION SUMMARY:</span>
                    </div>
                    <p className="text-brand-ink text-xs leading-relaxed font-sans">
                      {entry.evidenceDetails}
                    </p>
                  </div>
                </div>

                {/* Right 4 cols: Tech Stack & Verification Sources */}
                <div className="md:col-span-4 flex flex-col justify-between space-y-3 pt-1 md:pt-0">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-brand-muted font-mono block mb-1.5">
                      Tech Stack Profile
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {entry.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand-paper border border-brand-border text-brand-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-brand-border/60 text-[11px] text-brand-muted space-y-1">
                    <span className="font-mono block text-[10px] text-brand-muted uppercase">
                      Primary Sources:
                    </span>
                    <p className="font-mono text-[11px] text-brand-ink line-clamp-2">
                      {entry.sourceReferences}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* 4. Ledger Ethical Disclaimer Footer */}
      <div className="px-4 sm:px-5 py-2.5 bg-brand-paper border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-brand-muted gap-2 sm:gap-4">
        <span className="truncate sm:overflow-visible">
          <strong className="text-brand-ink">Illustrative preview:</strong> Earlynix explicitly distinguishes confirmed job listings from predictive hiring signals.
        </span>
        <span className="font-medium text-brand-ink shrink-0 whitespace-nowrap self-start sm:self-auto text-[11px]">
          Zero confidential or scraped private data
        </span>
      </div>
    </div>
  );
};
