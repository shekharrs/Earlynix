import React, { useState, useMemo } from 'react';
import {
  Building2,
  Zap,
  Search,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  GitCommit,
  Bookmark,
  Copy,
  Check,
  ShieldCheck,
  SlidersHorizontal,
  ExternalLink,
  Layers,
  FileText,
  RefreshCw,
  Cpu,
} from 'lucide-react';

export type OutreachTone = 'technical' | 'growth' | 'quick';

export interface OutreachVariation {
  subject: string;
  body: string;
  highlightHook: string;
  wordCount: number;
}

export interface OpportunityItem {
  id: string;
  type: 'vacancy' | 'signal';
  title: string;
  company: string;
  stage: string;
  location: string;
  compensation: string;
  postedAgo: string;
  tags: string[];
  matchScore: number;
  matchBreakdown: {
    stack: number;
    experience: number;
    location: number;
  };
  contact: {
    name: string;
    role: string;
    pastCompany: string;
    avatarInitials: string;
  };
  evidenceHeadline: string;
  evidencePoints: Array<{
    icon: string;
    text: string;
    source: string;
  }>;
  outreachVariations: {
    technical: OutreachVariation;
    growth: OutreachVariation;
    quick: OutreachVariation;
  };
}

const OPPORTUNITIES_DATA: OpportunityItem[] = [
  {
    id: 'opp-1',
    type: 'vacancy',
    title: 'Frontend Engineer (React / TypeScript)',
    company: 'PayMesh Technologies',
    stage: 'Series A ($8.5M)',
    location: 'Bengaluru (Indiranagar / Hybrid)',
    compensation: 'INR 8–12 LPA',
    postedAgo: 'Posted 2 days ago',
    tags: ['React 18', 'TypeScript', 'Next.js', 'Tailwind', '0–2 YOE'],
    matchScore: 96,
    matchBreakdown: {
      stack: 98,
      experience: 100,
      location: 90,
    },
    contact: {
      name: 'Rahul Sengupta',
      role: 'VP of Engineering',
      pastCompany: 'ex-Swiggy, IIT-M',
      avatarInitials: 'RS',
    },
    evidenceHeadline: 'Confirmed Public Vacancy on Company ATS',
    evidencePoints: [
      {
        icon: 'ats',
        text: 'Direct opening published on company Greenhouse careers portal.',
        source: 'Greenhouse ATS API #48201',
      },
      {
        icon: 'growth',
        text: 'Engineering headcount increased +28% following Series A close.',
        source: 'RoC Filings & Team Directory',
      },
      {
        icon: 'stack',
        text: 'Core merchant portal migrated to Next.js App Router & Turborepo.',
        source: 'Public Engineering Blog & Releases',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'Frontend role at PayMesh & merchant onboarding API experience',
        body: 'Hi Rahul, I noticed PayMesh recently opened the Frontend Engineer role for your Indiranagar team following your merchant API rollout. I recently built an open-source checkout engine in React 18 and TypeScript featuring optimistic UI updates. Would love to share the repository and explore how I could contribute to your core merchant dashboard.',
        highlightHook: 'merchant API rollout & React 18 checkout engine',
        wordCount: 62,
      },
      growth: {
        subject: 'Congratulations on Series A & scaling PayMesh merchant frontend',
        body: 'Hi Rahul, congrats on closing PayMesh’s Series A and bringing on the new merchant partnerships. With your team scaling Next.js App Router across high-concurrency checkout flows, I built an open telemetry console with similar performance constraints. Would welcome 10 minutes to discuss how my front-end background aligns with your hiring goals.',
        highlightHook: 'Series A close & Next.js App Router migration',
        wordCount: 58,
      },
      quick: {
        subject: 'Quick connect regarding PayMesh Indiranagar frontend role',
        body: 'Hi Rahul, hope you’re having a great week. I saw PayMesh’s verified frontend opening on Greenhouse. With hands-on experience building production React and TypeScript dashboards, I would love to share my portfolio and see if my background matches what your engineering team needs.',
        highlightHook: 'Greenhouse opening & React/TS dashboard portfolio',
        wordCount: 46,
      },
    },
  },
  {
    id: 'opp-2',
    type: 'signal',
    title: 'Developer Console & Telemetry UI',
    company: 'KubeScale Infrastructure',
    stage: 'Seed ($2.8M)',
    location: 'Pune / Remote',
    compensation: 'INR 9–14 LPA (Estimated)',
    postedAgo: 'Detected 4 days ago',
    tags: ['React', 'TypeScript', 'Tailwind', 'Go', 'Pre-Vacancy'],
    matchScore: 92,
    matchBreakdown: {
      stack: 94,
      experience: 90,
      location: 92,
    },
    contact: {
      name: 'Ankit Verma',
      role: 'Co-founder & Head of Product',
      pastCompany: 'ex-Docker, Bits Pilani',
      avatarInitials: 'AV',
    },
    evidenceHeadline: 'High-Probability Pre-Vacancy Momentum Window',
    evidencePoints: [
      {
        icon: 'leadership',
        text: 'New Head of Engineering appointed 3 weeks ago (ex-Postman VP).',
        source: 'Executive Leadership Announcement',
      },
      {
        icon: 'github',
        text: '48 commits pushed to private repo "kubescale-web-console" in Go & React.',
        source: 'Public GitHub Telemetry & Org PRs',
      },
      {
        icon: 'timing',
        text: 'Zero public job listings advertised yet. Estimated 2–3 week pre-crowd window.',
        source: 'Earlynix Signal Prediction Engine',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'KubeScale developer console UI & congratulations on seed round',
        body: 'Hi Ankit, congratulations on your recent seed funding and bringing on your new engineering lead. I saw your team’s public commits moving toward a standalone web console in React and TypeScript. As an early-career developer specializing in high-throughput dashboard interfaces, I would love to connect and share relevant projects before your formal hiring sprint opens.',
        highlightHook: 'recent seed funding & telemetry web console in React',
        wordCount: 59,
      },
      growth: {
        subject: 'KubeScale Seed round & pre-vacancy engineering interest',
        body: 'Hi Ankit, saw KubeScale’s recent momentum following your seed funding. Noticed your engineering leadership is scaling cloud console telemetry. As someone with hands-on React and Go experience who loves pre-public-launch engineering environments, I would value a short conversation to connect before public vacancies open.',
        highlightHook: 'Seed momentum & pre-public console development',
        wordCount: 49,
      },
      quick: {
        subject: 'Quick note on KubeScale developer console telemetry',
        body: 'Hi Ankit, congratulations on bringing on your new engineering lead. I’m an early-career developer specializing in modern React interfaces. I would love to share a few dashboard prototypes I built and learn about your roadmap for the KubeScale console.',
        highlightHook: 'New engineering lead & React dashboard prototypes',
        wordCount: 42,
      },
    },
  },
  {
    id: 'opp-3',
    type: 'signal',
    title: 'Streaming Telemetry & Visualization',
    company: 'DataOrbit Systems',
    stage: 'Series A ($6.2M)',
    location: 'Gurugram & Bengaluru',
    compensation: 'INR 10–15 LPA (Estimated)',
    postedAgo: 'Detected 6 days ago',
    tags: ['React', 'D3.js', 'TypeScript', 'Node.js', 'Fast Headcount'],
    matchScore: 89,
    matchBreakdown: {
      stack: 90,
      experience: 95,
      location: 82,
    },
    contact: {
      name: 'Megha Nair',
      role: 'Senior Director of Engineering',
      pastCompany: 'ex-Flipkart, IIIT-H',
      avatarInitials: 'MN',
    },
    evidenceHeadline: 'Headcount Velocity: +42% Engineering Growth',
    evidencePoints: [
      {
        icon: 'growth',
        text: 'Engineering team scaled from 14 to 28 engineers in the past 90 days.',
        source: 'Quarterly Headcount Audit',
      },
      {
        icon: 'hiring',
        text: 'Added 3 former senior data platform engineers from Walmart Tech.',
        source: 'Verified Talent Inflow Feed',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'Real-time telemetry frontend engineering at DataOrbit',
        body: 'Hi Megha, noticed DataOrbit’s impressive headcount expansion over the past quarter and your focus on streaming metrics. I specialize in React, TypeScript, and high-frequency canvas/D3 visualizations. I would love to share a recent real-time telemetry dashboard I built and explore how my skills fit into your team’s expansion.',
        highlightHook: '+42% headcount expansion & streaming canvas/D3 metrics',
        wordCount: 52,
      },
      growth: {
        subject: 'DataOrbit Series A headcount scaling & frontend engineering',
        body: 'Hi Megha, congrats on scaling the engineering team past 25 members following your Series A. Having tracked DataOrbit’s transition toward enterprise visualization, I’d love to connect and share projects where I handled sub-second UI updates for streaming data.',
        highlightHook: 'Series A scaling & sub-second streaming UI updates',
        wordCount: 43,
      },
      quick: {
        subject: 'DataOrbit streaming visualization & frontend background',
        body: 'Hi Megha, saw the team’s rapid expansion in Gurugram. As a frontend engineer with a focus on React, TypeScript, and interactive data visualization, I would appreciate connecting to learn more about your telemetry engineering roadmap.',
        highlightHook: 'Gurugram expansion & interactive data visualization',
        wordCount: 38,
      },
    },
  },
  {
    id: 'opp-4',
    type: 'vacancy',
    title: 'SDE I – Frontend & Platform',
    company: 'Zendox Security',
    stage: 'Seed ($1.8M)',
    location: 'Remote (India)',
    compensation: 'INR 7–10 LPA + Equity',
    postedAgo: 'Posted 18 hours ago',
    tags: ['React', 'TypeScript', 'Node.js', 'Remote', '0–1 YOE'],
    matchScore: 94,
    matchBreakdown: {
      stack: 95,
      experience: 100,
      location: 100,
    },
    contact: {
      name: 'Karan Dave',
      role: 'Founding Tech Lead',
      pastCompany: 'ex-Razorpay, DTU',
      avatarInitials: 'KD',
    },
    evidenceHeadline: 'Verified Seed-Stage Vacancy (Active Interviews)',
    evidencePoints: [
      {
        icon: 'ats',
        text: 'Fresh public listing published directly on Lever ATS yesterday.',
        source: 'Lever ATS Direct Feed',
      },
      {
        icon: 'role',
        text: 'Entry-level bracket confirmed for 0–2 YOE with focus on clean React code.',
        source: 'Hiring Spec Sheet #Z-04',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'SDE I Frontend opening at Zendox Security',
        body: 'Hi Karan, saw the new SDE I opening for Zendox’s security platform published yesterday on Lever. I have been building type-safe frontend interfaces using React, TypeScript, and Tailwind CSS. I have attached my GitHub profile and would love to submit an early application for your founding team.',
        highlightHook: 'SDE I opening & type-safe frontend with React + TS',
        wordCount: 49,
      },
      growth: {
        subject: 'Founding SDE I interest & congratulations on Zendox Seed round',
        body: 'Hi Karan, congratulations on Zendox’s seed round and your move to founding tech lead. As someone who thrives in early-stage teams with clean React and Node.js architectures, I would love to connect directly regarding your open SDE I role before public applications flood the portal.',
        highlightHook: 'Seed round & founding React/Node.js architecture',
        wordCount: 46,
      },
      quick: {
        subject: 'Quick connect: Zendox Security SDE I Frontend role',
        body: 'Hi Karan, noticed your newly published SDE I opening for Zendox. With strong React, TypeScript, and modern component design fundamentals, I’d welcome 10 minutes to discuss how I can contribute to your core security console.',
        highlightHook: 'Lever SDE I opening & modern component design',
        wordCount: 39,
      },
    },
  },
];

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'jobs' | 'signals'>('all');
  const [selectedId, setSelectedId] = useState<string>('opp-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilterTag, setActiveFilterTag] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(['opp-2']);
  const [copiedDraft, setCopiedDraft] = useState<boolean>(false);
  const [sidebarTab, setSidebarTab] = useState<'copilot' | 'evidence'>('copilot');
  const [outreachTone, setOutreachTone] = useState<OutreachTone>('technical');
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);

  // Filter logic
  const filteredList = useMemo(() => {
    return OPPORTUNITIES_DATA.filter((item) => {
      // Tab filter
      if (activeTab === 'jobs' && item.type !== 'vacancy') return false;
      if (activeTab === 'signals' && item.type !== 'signal') return false;

      // Saved only filter
      if (activeFilterTag === 'saved' && !savedIds.includes(item.id)) return false;

      // Tag filter
      if (activeFilterTag && activeFilterTag !== 'saved') {
        const matchesTag =
          item.tags.some((t) => t.toLowerCase().includes(activeFilterTag.toLowerCase())) ||
          item.location.toLowerCase().includes(activeFilterTag.toLowerCase()) ||
          item.stage.toLowerCase().includes(activeFilterTag.toLowerCase());
        if (!matchesTag) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          item.company.toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)) ||
          item.location.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      return true;
    });
  }, [activeTab, activeFilterTag, searchQuery, savedIds]);

  // Selected item reference
  const selectedItem = useMemo(() => {
    return (
      OPPORTUNITIES_DATA.find((item) => item.id === selectedId) ||
      filteredList[0] ||
      OPPORTUNITIES_DATA[0]
    );
  }, [selectedId, filteredList]);

  const activeVariation = selectedItem.outreachVariations[outreachTone];

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = () => {
    if (!selectedItem) return;
    const fullMessage = `Subject: ${activeVariation.subject}\n\n${activeVariation.body}`;
    navigator.clipboard?.writeText(fullMessage);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  const handleToneChange = (tone: OutreachTone) => {
    setIsRegenerating(true);
    setOutreachTone(tone);
    setTimeout(() => setIsRegenerating(false), 250);
  };

  const quickFilterOptions = [
    { label: 'Bengaluru', value: 'Bengaluru' },
    { label: 'Remote', value: 'Remote' },
    { label: 'Seed / Series A', value: 'Series' },
    { label: 'React 18', value: 'React' },
  ];

  return (
    <div className="w-full rounded-2xl border border-brand-border bg-white shadow-2xl shadow-black/8 overflow-hidden text-left font-sans text-brand-text">
      {/* =========================================================================
          1. APPLICATION CHROME / WINDOW HEADER (MAC SAAS STYLE)
      ========================================================================== */}
      <div className="bg-[#171B35] text-white px-4 py-3 flex flex-wrap items-center justify-between border-b border-white/10 select-none gap-2">
        {/* Left: Window Controls & Workspace Context */}
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 items-center">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/90 hover:opacity-100 cursor-pointer" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90 hover:opacity-100 cursor-pointer" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90 hover:opacity-100 cursor-pointer" />
          </div>

          <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />

          {/* User Profile Badge */}
          <div className="flex items-center space-x-2">
            <div className="h-5 w-5 rounded-full bg-gradient-to-br from-[#EA5A18] to-[#F47A38] text-white flex items-center justify-center font-bold text-[10px] shadow-xs">
              ST
            </div>
            <span className="text-xs font-semibold text-gray-200">
              Shekhar Thakur
            </span>
            <span className="text-gray-400 text-xs hidden sm:inline">•</span>
            <span className="text-xs text-gray-400 hidden sm:inline font-mono">
              Software Engineer / SDE (0–2 YOE)
            </span>
          </div>
        </div>

        {/* Right: Live Feed Indicator, Saved Count & AI Status */}
        <div className="flex items-center space-x-2.5 text-xs">
          <div className="flex items-center space-x-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300 text-[11px] font-medium hidden sm:inline">
              Live Stream Active (14)
            </span>
          </div>

          {/* Saved Items Counter Button */}
          <button
            type="button"
            onClick={() => setActiveFilterTag(activeFilterTag === 'saved' ? null : 'saved')}
            className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-lg border transition-all text-[11px] font-medium ${
              activeFilterTag === 'saved'
                ? 'bg-[#F47A38] text-white border-[#F47A38]'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border-white/10'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${savedIds.length > 0 ? 'text-amber-300 fill-amber-300' : ''}`} />
            <span>Saved ({savedIds.length})</span>
          </button>

          {/* AI Engine Status Pill */}
          <span className="inline-flex items-center gap-1 bg-[#222744] text-[#F47A38] text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border border-[#F47A38]/30 shadow-xs hidden md:inline-flex">
            <Sparkles className="h-2.5 w-2.5" />
            AI Match Engine v2.4
          </span>
        </div>
      </div>

      {/* =========================================================================
          2. COMMAND BAR & DYNAMIC FILTERS
      ========================================================================== */}
      <div className="p-3 sm:p-4 border-b border-brand-border bg-[#F8F7F3] space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Interactive Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search startup, stack (React, Go), or Bengaluru..."
              className="w-full pl-9 pr-14 py-1.5 text-xs bg-white border border-brand-border rounded-lg text-brand-midnight placeholder:text-brand-text-muted focus:outline-none focus:border-[#F47A38] focus:ring-1 focus:ring-[#F47A38] shadow-subtle font-sans"
            />
            {/* Quick ⌘K indicator */}
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
              <kbd className="text-[10px] font-mono text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">⌘K</kbd>
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-9 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
              >
                ×
              </button>
            )}
          </div>

          {/* Classification Switcher Tabs */}
          <div className="flex items-center space-x-1 bg-white p-1 rounded-xl border border-brand-border text-xs self-start md:self-auto shadow-subtle">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              All Stream (14)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jobs')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 ${
                activeTab === 'jobs'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              Confirmed Jobs (6)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('signals')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 ${
                activeTab === 'signals'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              Early Signals (8)
            </button>
          </div>
        </div>

        {/* Quick Filter Tag Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-brand-text-muted">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-brand-midnight mr-1">
            <SlidersHorizontal className="h-3 w-3" />
            Filters:
          </span>
          {quickFilterOptions.map((opt) => {
            const isSelected = activeFilterTag === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setActiveFilterTag(isSelected ? null : opt.value)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                  isSelected
                    ? 'bg-[#171B35] text-white border-[#171B35] shadow-xs'
                    : 'bg-white text-brand-text-muted border-brand-border hover:border-gray-400 hover:text-brand-midnight'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <span className="ml-1 text-[10px]">✕</span>}
              </button>
            );
          })}

          {activeFilterTag && (
            <button
              type="button"
              onClick={() => setActiveFilterTag(null)}
              className="text-[11px] text-[#F47A38] font-semibold hover:underline ml-1"
            >
              Clear filters
            </button>
          )}

          <span className="hidden sm:inline text-gray-400 ml-auto text-[11px]">
            Click any opportunity to inspect live AI outreach &amp; signals
          </span>
        </div>
      </div>

      {/* =========================================================================
          3. MAIN CONTENT: 2-COLUMN SPLIT (STREAM + AI COPILOT DRAWER)
      ========================================================================== */}
      <div className="p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start bg-white">
        {/* LEFT COLUMN: Opportunity Stream List (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs text-brand-text-muted pb-1 px-1">
            <span>
              Showing <strong className="text-brand-midnight">{filteredList.length}</strong> matching opportunities
            </span>
            <span className="font-mono text-[11px]">Sorted by: Relevance ▼</span>
          </div>

          {filteredList.length === 0 ? (
            <div className="p-8 text-center bg-[#F8F7F3] rounded-xl border border-brand-border text-brand-text-muted text-xs space-y-2">
              <p className="font-semibold text-brand-midnight">No opportunities matching your active filter.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setActiveFilterTag(null);
                  setSearchQuery('');
                }}
                className="text-xs text-[#F47A38] font-bold hover:underline"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            filteredList.map((opp) => {
              const isSelected = selectedItem.id === opp.id;
              const isVacancy = opp.type === 'vacancy';
              const isSaved = savedIds.includes(opp.id);

              return (
                <div
                  key={opp.id}
                  onClick={() => setSelectedId(opp.id)}
                  className={`rounded-xl border p-4 sm:p-4.5 cursor-pointer transition-all duration-200 relative text-left ${
                    isSelected
                      ? 'border-l-4 border-l-[#F47A38] bg-white shadow-md ring-1 ring-[#F47A38]/30 border-brand-border'
                      : 'border-l-4 border-l-transparent border-brand-border bg-white hover:border-gray-300 hover:shadow-subtle'
                  }`}
                >
                  {/* Top Row: Icon, Title, Badge, Save Button */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      {/* Logo Icon */}
                      <div
                        className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border shadow-xs ${
                          isVacancy
                            ? 'bg-[#171B35] text-white border-transparent'
                            : 'bg-gradient-to-br from-[#EA5A18] to-[#F47A38] text-white border-transparent'
                        }`}
                      >
                        {isVacancy ? (
                          <Building2 className="h-4 w-4 text-white" />
                        ) : (
                          <Zap className="h-4 w-4 text-white" />
                        )}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-brand-midnight font-heading">
                            {opp.title}
                          </h4>
                          {/* Classification Badge */}
                          {isVacancy ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-brand-success border border-emerald-200">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              Confirmed Vacancy
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FDF2EC] text-[#F47A38] border border-[#F47A38]/30">
                              <Sparkles className="h-2.5 w-2.5" />
                              Pre-Vacancy Signal
                            </span>
                          )}
                        </div>

                        {/* Company & Location Metadata */}
                        <p className="text-xs text-brand-text-muted mt-0.5">
                          <strong className="text-brand-midnight font-medium">{opp.company}</strong> • {opp.stage} • {opp.location}
                        </p>
                      </div>
                    </div>

                    {/* Bookmark Save Action */}
                    <button
                      type="button"
                      onClick={(e) => toggleSave(opp.id, e)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isSaved
                          ? 'bg-[#FDF2EC] border-[#F47A38]/40 text-[#F47A38]'
                          : 'bg-white border-brand-border text-gray-400 hover:text-brand-midnight'
                      }`}
                      title={isSaved ? 'Remove from saved' : 'Save opportunity'}
                      aria-label="Save opportunity"
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Signal or Job Highlight Preview */}
                  <div
                    className={`mt-3 p-2.5 rounded-lg border text-xs leading-relaxed ${
                      isVacancy
                        ? 'bg-[#F8F7F3] border-brand-border text-brand-midnight'
                        : 'bg-[#FDF2EC]/40 border-[#F47A38]/20 text-[#171B35]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-[11px] mb-0.5">
                      {isVacancy ? (
                        <FileText className="h-3 w-3 text-emerald-600" />
                      ) : (
                        <GitCommit className="h-3 w-3 text-[#F47A38]" />
                      )}
                      <span>{opp.evidenceHeadline}</span>
                    </div>
                    <p className="text-[11px] text-brand-text-muted">
                      {opp.evidencePoints[0].text}
                    </p>
                  </div>

                  {/* Tags and Compensation Footer */}
                  <div className="mt-3 pt-2.5 border-t border-brand-border-light flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap gap-1">
                      {opp.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] bg-[#F8F7F3] px-2 py-0.5 rounded border border-brand-border text-brand-midnight font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-mono font-bold text-brand-midnight bg-white px-2 py-0.5 rounded border border-brand-border">
                        {opp.compensation}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {opp.matchScore}% Match
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT COLUMN: AI Copilot & Deep Signal Inspector (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-4">
          {/* Main Inspection Drawer Card */}
          <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 shadow-card text-left space-y-4">
            {/* Drawer Tab Switcher: Copilot vs Evidence */}
            <div className="flex items-center justify-between pb-3 border-b border-brand-border">
              <div className="flex items-center space-x-1 bg-[#F8F7F3] p-1 rounded-xl border border-brand-border text-xs">
                <button
                  type="button"
                  onClick={() => setSidebarTab('copilot')}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all text-xs flex items-center gap-1.5 ${
                    sidebarTab === 'copilot'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight'
                  }`}
                >
                  <Sparkles className="h-3 w-3 text-[#F47A38]" />
                  <span>AI Outreach Drafter</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarTab('evidence')}
                  className={`px-3 py-1 rounded-lg font-semibold transition-all text-xs flex items-center gap-1.5 ${
                    sidebarTab === 'evidence'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight'
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  <span>Signal Audit ({selectedItem.evidencePoints.length})</span>
                </button>
              </div>

              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {selectedItem.matchScore}% Fit
              </span>
            </div>

            {/* TAB CONTENT A: OUTREACH COPILOT */}
            {sidebarTab === 'copilot' && (
              <div className="space-y-3.5 animate-fadeIn">
                {/* Contact Chip */}
                <div className="rounded-xl bg-[#F8F7F3] p-3 border border-brand-border flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-full bg-[#171B35] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                      {selectedItem.contact.avatarInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h5 className="text-xs font-bold text-brand-midnight">
                          {selectedItem.contact.name}
                        </h5>
                        <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded font-semibold">
                          Target Lead
                        </span>
                      </div>
                      <p className="text-[11px] text-brand-text-muted">
                        {selectedItem.contact.role} • {selectedItem.contact.pastCompany}
                      </p>
                    </div>
                  </div>

                  <a
                    href="#founding-50"
                    className="p-1.5 rounded-lg text-brand-text-muted hover:text-brand-midnight border border-brand-border hover:bg-white transition-colors"
                    title="View verified contact profile"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* AI Prompt Angle / Tone Switcher */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted font-bold flex items-center gap-1">
                      <Cpu className="h-3 w-3 text-[#F47A38]" />
                      AI Outreach Angle:
                    </label>
                    <button
                      type="button"
                      onClick={() => handleToneChange(outreachTone)}
                      className="text-[10px] text-[#F47A38] font-bold hover:underline flex items-center gap-1"
                    >
                      <RefreshCw className={`h-2.5 w-2.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                      Regenerate
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1 bg-[#F8F7F3] p-1 rounded-xl border border-brand-border text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => handleToneChange('technical')}
                      className={`py-1 px-1.5 rounded-lg transition-all ${
                        outreachTone === 'technical'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      ⚡ Technical
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToneChange('growth')}
                      className={`py-1 px-1.5 rounded-lg transition-all ${
                        outreachTone === 'growth'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      📈 Momentum
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToneChange('quick')}
                      className={`py-1 px-1.5 rounded-lg transition-all ${
                        outreachTone === 'quick'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      ⏱️ Quick
                    </button>
                  </div>
                </div>

                {/* Subject Line Field */}
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-text-muted mb-1">
                    Generated Subject Line
                  </label>
                  <div className="p-2.5 rounded-lg bg-[#F8F7F3] border border-brand-border text-xs font-medium text-brand-midnight transition-all">
                    {activeVariation.subject}
                  </div>
                </div>

                {/* Email Body Preview with Context Highlighter */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted">
                      Tailored Cold Message
                    </label>
                    <span className="text-[10px] text-brand-text-muted font-mono">
                      ~{activeVariation.wordCount} words • High Response Angle
                    </span>
                  </div>
                  <div
                    className={`p-3.5 rounded-xl bg-white border border-brand-border text-xs text-brand-text leading-relaxed font-sans shadow-subtle transition-opacity duration-200 ${
                      isRegenerating ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    {activeVariation.body}
                  </div>
                </div>

                {/* Highlighted Signal Hook Explanation */}
                <div className="rounded-xl bg-[#FDF2EC] p-3 border border-[#F47A38]/30 text-[11px] text-brand-midnight flex items-start gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#F47A38] shrink-0 mt-0.5" />
                  <span>
                    <strong>Context Hook:</strong> Personalized around{' '}
                    <span className="font-semibold text-[#F47A38]">
                      &quot;{activeVariation.highlightHook}&quot;
                    </span>
                    .
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#EA5A18] via-[#F47A38] to-[#FF8E43] hover:brightness-105 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#F47A38]/20"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-white" />
                        <span>Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-white" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href="#founding-50"
                    className="py-2.5 px-4 rounded-xl bg-white border border-brand-border hover:bg-[#F8F7F3] text-brand-midnight text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <span>Connect</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gray-500" />
                  </a>
                </div>
              </div>
            )}

            {/* TAB CONTENT B: VERIFIED EVIDENCE & EVENT TIMELINE */}
            {sidebarTab === 'evidence' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="text-xs text-brand-midnight font-bold flex items-center gap-1.5 pb-1">
                  <ShieldCheck className="h-4 w-4 text-[#F47A38]" />
                  <span>Telemetry Audit &amp; Source Proof</span>
                </div>

                <div className="space-y-2.5">
                  {selectedItem.evidencePoints.map((pt, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#F8F7F3] border border-brand-border text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-brand-midnight uppercase">
                          Verification #{i + 1}
                        </span>
                        <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-brand-border font-mono text-gray-500">
                          {pt.source}
                        </span>
                      </div>
                      <p className="text-brand-midnight text-xs leading-relaxed">
                        {pt.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-2 pt-2 border-t border-brand-border text-[11px] text-brand-text-muted">
                  Earlynix indexes verifiable telemetry (corporate filings, public repos, executive appointments). Zero speculative rumors.
                </div>
              </div>
            )}
          </div>

          {/* Real-time Match Factor Breakdown */}
          <div className="rounded-xl border border-brand-border bg-[#F8F7F3] p-4 sm:p-4.5 text-left shadow-subtle space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-midnight font-heading">
                Opportunity Match Factors
              </span>
              <span className="text-xs font-mono font-bold text-brand-midnight bg-white px-2 py-0.5 rounded border border-brand-border">
                {selectedItem.matchScore}% Overall
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                  <span>Stack Alignment (React, TypeScript)</span>
                  <span className="font-semibold text-brand-midnight">
                    {selectedItem.matchBreakdown.stack}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#EA5A18] to-[#F47A38] h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${selectedItem.matchBreakdown.stack}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                  <span>Experience Bracket (0–2 YOE)</span>
                  <span className="font-semibold text-brand-midnight">
                    {selectedItem.matchBreakdown.experience}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${selectedItem.matchBreakdown.experience}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                  <span>Location Fit ({selectedItem.location})</span>
                  <span className="font-semibold text-brand-midnight">
                    {selectedItem.matchBreakdown.location}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#171B35] to-[#282E55] h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${selectedItem.matchBreakdown.location}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          4. BOTTOM STATUS BAR & DATA INTEGRITY COMMITMENT
      ========================================================================== */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#F8F7F3] border-t border-brand-border flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-brand-text-muted gap-2 sm:gap-4">
        <div className="flex items-center space-x-2 min-w-0">
          <ShieldCheck className="h-3.5 w-3.5 text-[#F47A38] shrink-0" />
          <span className="truncate sm:overflow-visible">
            <strong className="text-brand-midnight font-semibold">Opportunity Integrity:</strong> Confirmed vacancies are verified via ATS feeds; hiring signals represent observable activity.
          </span>
        </div>
        <div className="text-brand-midnight font-medium shrink-0 whitespace-nowrap text-[11px] flex items-center gap-2 self-start sm:self-auto font-mono">
          <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Sync: 24ms</span>
          <span className="text-gray-300">•</span>
          <span>Zero scraping of confidential records</span>
          <span className="text-gray-300">•</span>
          <span>India first</span>
        </div>
      </div>
    </div>
  );
};
