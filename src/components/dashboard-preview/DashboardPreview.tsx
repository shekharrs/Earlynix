import React, { useState, useMemo } from 'react';
import {
  Building2,
  Zap,
  Search,
  CheckCircle2,
  Sparkles,
  GitCommit,
  Bookmark,
  Copy,
  Check,
  ShieldCheck,
  SlidersHorizontal,
  ExternalLink,
  Layers,
  Send,
  FileText,
  Radio,
  Briefcase,
  Award,
  Kanban,
  CheckCheck,
} from 'lucide-react';

export type OutreachTone = 'engineering' | 'founder' | 'concise';

export interface SignalEvent {
  date: string;
  type: 'funding' | 'leadership' | 'repo' | 'ats' | 'growth';
  title: string;
  source: string;
  detail: string;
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
  timelineEvents: SignalEvent[];
  outreachDrafts: Record<
    OutreachTone,
    {
      subject: string;
      body: string;
      highlightHook: string;
      wordCount: number;
    }
  >;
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
    timelineEvents: [
      {
        date: '28 Oct 2026',
        type: 'funding',
        title: 'Series A Funding ($8.5M) Closed',
        source: 'RoC Filings & Peak XV Lead',
        detail: 'Capital allocation earmarks 40% for merchant gateway expansion and developer frontend.',
      },
      {
        date: '10 Nov 2026',
        type: 'leadership',
        title: 'Rahul Sengupta joined as VP Engineering',
        source: 'Executive Leadership Announcement',
        detail: 'Previously Senior Director of Engineering at Swiggy leading high-volume consumer checkout.',
      },
      {
        date: '18 Nov 2026',
        type: 'repo',
        title: 'Merchant Portal Migrated to Next.js 14 App Router',
        source: 'Public GitHub PR #841',
        detail: 'Core portal migrated to Turborepo with server components and optimistic checkout UI.',
      },
      {
        date: '23 Nov 2026',
        type: 'ats',
        title: 'Junior Frontend Vacancy Published on Greenhouse',
        source: 'Greenhouse ATS API #48201',
        detail: 'Direct opening opened for 0–2 YOE developers. Active initial interview reviews underway.',
      },
    ],
    outreachDrafts: {
      engineering: {
        subject: 'Frontend role at PayMesh & merchant onboarding API experience',
        body: 'Hi Rahul, noticed PayMesh recently published the Junior Frontend opening following your merchant API rollout. I recently built a full-stack checkout flow in React 18 and TypeScript with optimistic UI mutations and Tailwind. Would love to share the GitHub repo and see how I can contribute to your Indiranagar frontend team.',
        highlightHook: 'merchant API rollout & React 18 optimistic checkout flow',
        wordCount: 56,
      },
      founder: {
        subject: 'Contributing to PayMesh’s merchant portal expansion in Bengaluru',
        body: 'Hi Rahul, congratulations on the Series A momentum and your transition to PayMesh. Having followed your engineering work at Swiggy, I am inspired by how PayMesh is tackling payment orchestration in India. As an early-career frontend engineer with deep TypeScript experience, I would love to be considered for your open frontend vacancy.',
        highlightHook: 'Series A momentum & payment orchestration in India',
        wordCount: 52,
      },
      concise: {
        subject: 'Junior Frontend Opening — Rahul Sengupta',
        body: 'Hi Rahul, saw the new Frontend Engineer listing on your Greenhouse portal today. I specialize in React 18 and TypeScript with production experience in responsive dashboard development. My portfolio is attached—would appreciate 5 minutes to connect.',
        highlightHook: 'React 18 & TypeScript dashboard development',
        wordCount: 38,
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
      pastCompany: 'ex-Docker, BITS Pilani',
      avatarInitials: 'AV',
    },
    evidenceHeadline: 'High-Probability Pre-Vacancy Momentum Window',
    timelineEvents: [
      {
        date: '02 Nov 2026',
        type: 'funding',
        title: 'Seed Round ($2.8M) Completed',
        source: 'Ministry of Corporate Affairs',
        detail: 'Seed round led by devtool-focused micro-VC with backing from prominent Angel operators.',
      },
      {
        date: '08 Nov 2026',
        type: 'leadership',
        title: 'New Head of Engineering Appointed',
        source: 'Engineering Directory Updates',
        detail: 'Former Postman Engineering Lead appointed to oversee cloud agent and web console teams.',
      },
      {
        date: '19 Nov 2026',
        type: 'repo',
        title: '48 Commits to "kubescale-web-console"',
        source: 'Public GitHub Telemetry & Org PRs',
        detail: 'Rapid repository velocity integrating Go microservice agents with a new React + Tailwind portal.',
      },
      {
        date: '24 Nov 2026',
        type: 'ats',
        title: 'Zero Public Job Listings Advertised Yet',
        source: 'Earlynix Pre-Vacancy Detector',
        detail: 'Estimated 2–3 week pre-crowd window before formal public recruitment cycles commence.',
      },
    ],
    outreachDrafts: {
      engineering: {
        subject: 'KubeScale developer console UI & congratulations on seed round',
        body: 'Hi Ankit, congratulations on your recent seed funding and bringing on your new engineering lead. I saw your team’s public commits moving toward a standalone web console in React and TypeScript. As an early-career developer specializing in high-throughput dashboard interfaces, I would love to connect and share relevant projects before your formal hiring sprint opens.',
        highlightHook: 'recent seed funding & telemetry web console in React',
        wordCount: 60,
      },
      founder: {
        subject: 'Early engineering connection — KubeScale developer portal',
        body: 'Hi Ankit, love what KubeScale is building for cloud telemetry. Having built internal developer tooling at my previous internship, I understand the friction of multi-cloud observability. Would love to share how I can support your frontend console roadmap as you scale your engineering team.',
        highlightHook: 'cloud telemetry & multi-cloud observability',
        wordCount: 46,
      },
      concise: {
        subject: 'Pre-hiring inquiry: KubeScale Web Console',
        body: 'Hi Ankit, congrats on the seed round! Saw your team’s commits to the new React web console. I build type-safe web dashboards with TypeScript and would love to chat before your formal job openings go live.',
        highlightHook: 'seed round & React web console development',
        wordCount: 36,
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
    timelineEvents: [
      {
        date: '15 Oct 2026',
        type: 'growth',
        title: 'Engineering Team Scaled: 14 → 28 Engineers',
        source: 'Quarterly Headcount Audit',
        detail: 'Aggressive expansion across pipeline data ingestion and distributed telemetry processing.',
      },
      {
        date: '05 Nov 2026',
        type: 'leadership',
        title: '3 Senior Data Engineers Hired from Walmart Tech',
        source: 'Engineering Mobility Graph',
        detail: 'Team transition indicates scaling enterprise data pipeline architecture.',
      },
      {
        date: '20 Nov 2026',
        type: 'repo',
        title: 'Canvas & D3.js High-FPS Graphing Rollout',
        source: 'Developer Documentation Changelog',
        detail: 'Adoption of custom streaming graphs to display 10,000+ telemetry points at 60 FPS in browser.',
      },
    ],
    outreachDrafts: {
      engineering: {
        subject: 'DataOrbit engineering expansion & telemetry visualization UI',
        body: 'Hi Megha, I have been following DataOrbit’s rapid engineering expansion this quarter. I recently engineered a real-time data visualizer using React and D3.js handling streaming websocket data without frame drops. I would love to connect and learn what telemetry visualization challenges your front-end team is tackling right now.',
        highlightHook: 'rapid engineering expansion & real-time streaming visualizer',
        wordCount: 54,
      },
      founder: {
        subject: 'Supporting DataOrbit’s enterprise analytics frontend',
        body: 'Hi Megha, congrats on scaling DataOrbit’s engineering team past 28 developers! Your focus on high-throughput streaming metrics aligns directly with my background in performance-oriented web interfaces. I would appreciate the opportunity to discuss entry-level frontend engineering opportunities with you.',
        highlightHook: 'scaling past 28 developers & streaming metrics',
        wordCount: 42,
      },
      concise: {
        subject: 'Frontend Engineer inquiry — DataOrbit Systems',
        body: 'Hi Megha, saw DataOrbit’s recent adoption of streaming D3.js telemetry graphs. I specialize in high-performance frontend interfaces with React and TypeScript. Would love to connect regarding upcoming engineering openings on your team.',
        highlightHook: 'streaming D3.js telemetry graphs',
        wordCount: 35,
      },
    },
  },
  {
    id: 'opp-4',
    type: 'vacancy',
    title: 'SDE I — Frontend & Platform',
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
    timelineEvents: [
      {
        date: '12 Nov 2026',
        type: 'funding',
        title: 'Seed Round ($1.8M) Closed',
        source: 'Venture Intelligence Database',
        detail: 'Cybersecurity compliance copilot startup closes seed round to expand core product suite.',
      },
      {
        date: '24 Nov 2026',
        type: 'ats',
        title: 'SDE I Frontend Vacancy Published on Lever',
        source: 'Lever ATS Direct API #ZD-09',
        detail: 'Entry-level position opened with emphasis on type safety and component modularity in React.',
      },
    ],
    outreachDrafts: {
      engineering: {
        subject: 'SDE I Frontend opening at Zendox Security',
        body: 'Hi Karan, saw the new SDE I opening for Zendox’s security platform published yesterday. I have been building type-safe frontend interfaces using React, TypeScript, and Tailwind CSS and maintain an open-source role-based access dashboard. Would love to submit an early application for your founding team.',
        highlightHook: 'SDE I opening & type-safe frontend with React + TS',
        wordCount: 48,
      },
      founder: {
        subject: 'Applying for SDE I role — Zendox Security',
        body: 'Hi Karan, congrats on the recent seed raise for Zendox. Security compliance automation is an exciting space, and I am keen to contribute to your core web interface as an early-career engineer. Attached is my GitHub and live project link.',
        highlightHook: 'seed raise & security compliance automation',
        wordCount: 40,
      },
      concise: {
        subject: 'SDE I Application — Karan Dave',
        body: 'Hi Karan, saw the SDE I Frontend role posted on Lever. I write clean TypeScript and React with strong foundations in API consumption and testing. Would appreciate an opportunity to interview with your team.',
        highlightHook: 'clean TypeScript and React foundations',
        wordCount: 34,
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
  const [sidebarTab, setSidebarTab] = useState<'copilot' | 'evidence' | 'match'>('copilot');
  const [selectedTone, setSelectedTone] = useState<OutreachTone>('engineering');
  const [pipelineState, setPipelineState] = useState<Record<string, string>>({
    'opp-1': 'Ready to Outreach',
    'opp-2': 'Signal Saved',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeNavView, setActiveNavView] = useState<'stream' | 'signals' | 'vacancies' | 'pipeline'>('stream');

  // Filter logic
  const filteredList = useMemo(() => {
    return OPPORTUNITIES_DATA.filter((item) => {
      // Navigation view filter
      if (activeNavView === 'signals' && item.type !== 'signal') return false;
      if (activeNavView === 'vacancies' && item.type !== 'vacancy') return false;
      if (activeNavView === 'pipeline' && !pipelineState[item.id]) return false;

      // Sub-tab filter
      if (activeTab === 'jobs' && item.type !== 'vacancy') return false;
      if (activeTab === 'signals' && item.type !== 'signal') return false;

      // Tag filter
      if (activeFilterTag) {
        if (activeFilterTag === 'saved') {
          if (!savedIds.includes(item.id)) return false;
        } else {
          const matchesTag =
            item.tags.some((t) => t.toLowerCase().includes(activeFilterTag.toLowerCase())) ||
            item.location.toLowerCase().includes(activeFilterTag.toLowerCase()) ||
            item.stage.toLowerCase().includes(activeFilterTag.toLowerCase());
          if (!matchesTag) return false;
        }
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
  }, [activeTab, activeFilterTag, searchQuery, activeNavView, savedIds, pipelineState]);

  // Selected item reference
  const selectedItem = useMemo(() => {
    return (
      OPPORTUNITIES_DATA.find((item) => item.id === selectedId) ||
      filteredList[0] ||
      OPPORTUNITIES_DATA[0]
    );
  }, [selectedId, filteredList]);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds((prev) => {
      const isAlreadySaved = prev.includes(id);
      const updated = isAlreadySaved ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(isAlreadySaved ? 'Removed from saved opportunities' : 'Saved to your personal discovery list');
      return updated;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2500);
  };

  const handleCopy = () => {
    if (!selectedItem) return;
    const currentDraft = selectedItem.outreachDrafts[selectedTone];
    const fullMessage = `Subject: ${currentDraft.subject}\n\n${currentDraft.body}`;
    navigator.clipboard?.writeText(fullMessage);
    setCopiedDraft(true);
    showToast('Outreach message copied to clipboard!');
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  const handleMoveToPipeline = (status: string) => {
    if (!selectedItem) return;
    setPipelineState((prev) => ({
      ...prev,
      [selectedItem.id]: status,
    }));
    showToast(`Updated "${selectedItem.company}" status to "${status}"!`);
  };

  const quickFilterOptions = [
    { label: 'Bengaluru', value: 'Bengaluru' },
    { label: 'Remote', value: 'Remote' },
    { label: 'Seed / Series A', value: 'Series' },
    { label: 'React 18', value: 'React' },
  ];

  const currentDraft = selectedItem.outreachDrafts[selectedTone];

  return (
    <div className="w-full rounded-2xl border border-brand-border bg-white shadow-card-hover overflow-hidden text-left font-sans text-brand-text relative">
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-[#171B35] text-white px-4 py-2 rounded-full text-xs font-medium shadow-popover flex items-center gap-2 border border-white/20 animate-fadeIn">
          <CheckCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          1. APPLICATION CHROME / WINDOW HEADER WITH WORKSPACE PILLS
      ========================================================================== */}
      <div className="bg-[#171B35] text-white px-4 py-3 flex flex-wrap items-center justify-between border-b border-white/10 select-none gap-2">
        {/* Left: Window Controls & Workspace Context */}
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 items-center">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          </div>

          <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />

          {/* Breadcrumb Context */}
          <div className="flex items-center space-x-1.5 text-xs text-gray-300">
            <span className="font-semibold text-white">earlynix</span>
            <span className="text-[#F47A38] font-bold">.</span>
            <span className="text-gray-500 font-mono">/</span>
            <span className="text-gray-200 hidden sm:inline">India Tech Stream</span>
            <span className="text-gray-500 font-mono hidden sm:inline">/</span>
            <span className="text-[#F47A38] font-mono text-[11px] font-semibold bg-[#222744] px-1.5 py-0.5 rounded border border-[#F47A38]/30">
              v0.8-preview
            </span>
          </div>
        </div>

        {/* Right: Live Telemetry Indicator & Saved Pipeline Counter */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300 text-[11px] font-medium hidden sm:inline">
              Live Telemetry Feed (Updated 4m ago)
            </span>
          </div>

          <button
            type="button"
            onClick={() => setActiveFilterTag(activeFilterTag === 'saved' ? null : 'saved')}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded border text-[11px] font-medium transition-colors ${
              activeFilterTag === 'saved'
                ? 'bg-[#F47A38] text-white border-[#F47A38]'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${savedIds.length > 0 ? 'text-[#F47A38] fill-[#F47A38]' : ''}`} />
            <span>Saved ({savedIds.length})</span>
          </button>

          <span className="bg-[#222744] text-[#F47A38] text-[10px] font-semibold px-2 py-0.5 rounded border border-[#F47A38]/30 hidden md:inline">
            Interactive SaaS Engine
          </span>
        </div>
      </div>

      {/* =========================================================================
          2. WORKSPACE LAYOUT: SLIM NAVIGATION RAIL + MAIN CONTENT PANE
      ========================================================================== */}
      <div className="flex flex-col md:flex-row min-h-[580px]">
        {/* SLIM LEFT NAVIGATION RAIL (60px desktop) */}
        <aside className="w-full md:w-16 bg-[#171B35] md:bg-[#111428] border-r border-white/10 p-2 md:py-4 flex md:flex-col items-center justify-between shrink-0">
          <div className="flex md:flex-col items-center space-x-1 md:space-x-0 md:space-y-3 w-full justify-around md:justify-start">
            {/* Nav 1: All Stream */}
            <button
              type="button"
              onClick={() => {
                setActiveNavView('stream');
                setActiveTab('all');
              }}
              title="Live Stream (All Opportunities)"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'stream'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Radio className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                All Stream (14)
              </span>
            </button>

            {/* Nav 2: Pre-Vacancy Signals */}
            <button
              type="button"
              onClick={() => {
                setActiveNavView('signals');
                setActiveTab('signals');
              }}
              title="Signals Hub (Pre-Vacancy Momentum)"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'signals'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Zap className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                Signals Hub (8)
              </span>
            </button>

            {/* Nav 3: Confirmed ATS Vacancies */}
            <button
              type="button"
              onClick={() => {
                setActiveNavView('vacancies');
                setActiveTab('jobs');
              }}
              title="Confirmed ATS Vacancies"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'vacancies'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Briefcase className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                Verified Vacancies (6)
              </span>
            </button>

            {/* Nav 4: Pipeline Tracker */}
            <button
              type="button"
              onClick={() => setActiveNavView('pipeline')}
              title="Pipeline Tracker"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'pipeline'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Kanban className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                Pipeline Tracker ({Object.keys(pipelineState).length})
              </span>
            </button>
          </div>

          {/* User Profile Mini Badge at Bottom */}
          <div className="hidden md:flex flex-col items-center pt-4 border-t border-white/10 w-full">
            <div className="h-8 w-8 rounded-full bg-[#F47A38] text-white flex items-center justify-center font-bold text-xs shadow-subtle" title="Priya Sharma (0–2 YOE)">
              PS
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-400 -mt-2 ml-5 ring-2 ring-[#111428]" />
          </div>
        </aside>

        {/* MAIN WORKSPACE CONTENT PANE */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* =========================================================================
              3. SEARCH, CLASSIFICATION TABS & QUICK TAG FILTER STRIP
          ========================================================================== */}
          <div className="p-3 sm:p-4 border-b border-brand-border bg-brand-ivory/60 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Interactive Search Bar with Keyboard Hint */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search startup, stack (React, Go), or Bengaluru..."
                  className="w-full pl-9 pr-16 py-1.5 text-xs bg-white border border-brand-border rounded-lg text-brand-midnight placeholder:text-brand-text-muted focus:outline-none focus:border-[#F47A38] focus:ring-1 focus:ring-[#F47A38] shadow-subtle font-sans"
                />
                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono bg-brand-ivory text-gray-500 px-1.5 py-0.5 rounded border border-brand-border pointer-events-none hidden sm:inline">
                  ⌘K
                </span>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs px-1"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Classification Switcher Tabs */}
              <div className="flex items-center space-x-1 bg-white p-1 rounded-lg border border-brand-border text-xs self-start md:self-auto shadow-subtle">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150 ${
                    activeTab === 'all'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
                  }`}
                >
                  All Stream (14)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('jobs')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150 ${
                    activeTab === 'jobs'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
                  }`}
                >
                  Confirmed Jobs (6)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('signals')}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150 ${
                    activeTab === 'signals'
                      ? 'bg-[#171B35] text-white shadow-sm'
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
                Quick Filters:
              </span>
              {quickFilterOptions.map((opt) => {
                const isSelected = activeFilterTag === opt.value;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setActiveFilterTag(isSelected ? null : opt.value)}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-all ${
                      isSelected
                        ? 'bg-[#171B35] text-white border-[#171B35]'
                        : 'bg-white text-brand-text-muted border-brand-border hover:border-gray-400 hover:text-brand-midnight'
                    }`}
                  >
                    {opt.label}
                    {isSelected && <span className="ml-1 text-[10px]">✕</span>}
                  </button>
                );
              })}

              {(activeFilterTag || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilterTag(null);
                    setSearchQuery('');
                  }}
                  className="text-[11px] text-[#F47A38] font-semibold hover:underline ml-1"
                >
                  Reset filters
                </button>
              )}

              <span className="ml-auto text-[11px] text-brand-text-muted hidden sm:inline font-mono">
                Click any opportunity to inspect live intelligence
              </span>
            </div>
          </div>

          {/* =========================================================================
              4. TWO-COLUMN SPLIT: MASTER OPPORTUNITY FEED + DEEP INSPECTOR
          ========================================================================== */}
          <div className="p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start flex-1">
            {/* LEFT COLUMN: Opportunity Feed List (7 cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between text-xs text-brand-text-muted px-1">
                <span>
                  Showing <strong>{filteredList.length}</strong> opportunities
                </span>
                <span className="font-mono text-[11px] text-gray-500">
                  Sorted by: Highest Fit ▼
                </span>
              </div>

              {filteredList.length === 0 ? (
                <div className="rounded-xl border border-dashed border-brand-border p-8 text-center text-xs text-brand-text-muted bg-brand-ivory/30">
                  No matching opportunities found for this filter. Try clearing your search query.
                </div>
              ) : (
                filteredList.map((opp) => {
                  const isSelected = selectedItem.id === opp.id;
                  const isSaved = savedIds.includes(opp.id);
                  const isVacancy = opp.type === 'vacancy';
                  const currentPipelineStage = pipelineState[opp.id];

                  return (
                    <div
                      key={opp.id}
                      onClick={() => setSelectedId(opp.id)}
                      className={`rounded-xl border p-4 sm:p-4.5 cursor-pointer transition-all duration-150 relative ${
                        isSelected
                          ? 'border-[#F47A38] bg-white ring-2 ring-[#F47A38]/20 shadow-card'
                          : 'border-brand-border bg-white hover:border-gray-400 hover:bg-brand-ivory/20 shadow-subtle'
                      }`}
                    >
                      {/* Top Header: Company, Classification Badge & Save Button */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start space-x-3">
                          {/* Icon Container */}
                          <div
                            className={`h-9 w-9 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 shadow-subtle ${
                              isVacancy
                                ? 'bg-[#222744] text-white'
                                : 'bg-[#F47A38] text-white'
                            }`}
                          >
                            {isVacancy ? (
                              <Building2 className="h-4.5 w-4.5 text-[#F47A38]" />
                            ) : (
                              <Zap className="h-4.5 w-4.5" />
                            )}
                          </div>

                          {/* Title & Company */}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                              <h4 className="font-bold text-brand-midnight text-sm sm:text-base leading-snug">
                                {opp.title}
                              </h4>
                              {isVacancy ? (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <CheckCircle2 className="h-3 w-3" />
                                  Confirmed Vacancy
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FDF2EC] text-[#F47A38] border border-[#F47A38]/30">
                                  <Zap className="h-3 w-3" />
                                  Pre-Vacancy Signal
                                </span>
                              )}
                              {currentPipelineStage && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                                  {currentPipelineStage}
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-brand-text-muted mt-0.5">
                              <strong className="text-brand-midnight font-semibold">
                                {opp.company}
                              </strong>{' '}
                              • {opp.stage} • {opp.location}
                            </p>
                          </div>
                        </div>

                        {/* Bookmark Action */}
                        <button
                          type="button"
                          onClick={(e) => toggleSave(opp.id, e)}
                          className={`p-1.5 rounded-lg border transition-colors ${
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
                            ? 'bg-brand-ivory/50 border-brand-border-light text-brand-midnight'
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
                          {opp.timelineEvents[opp.timelineEvents.length - 1].detail}
                        </p>
                      </div>

                      {/* Tags and Compensation Footer */}
                      <div className="mt-3 pt-2.5 border-t border-brand-border-light flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap gap-1">
                          {opp.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] bg-brand-ivory px-2 py-0.5 rounded border border-brand-border text-brand-midnight font-medium"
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

            {/* RIGHT COLUMN: Interactive Copilot & Deep Signal Inspector (5 cols) */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-4">
              {/* Main Inspection Drawer Card */}
              <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 shadow-card text-left space-y-4">
                {/* Drawer Tab Switcher: Copilot vs Evidence vs Match */}
                <div className="flex items-center justify-between pb-3 border-b border-brand-border">
                  <div className="flex items-center space-x-1 bg-brand-ivory p-0.5 rounded-lg border border-brand-border text-xs">
                    <button
                      type="button"
                      onClick={() => setSidebarTab('copilot')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-all text-xs flex items-center gap-1 ${
                        sidebarTab === 'copilot'
                          ? 'bg-[#171B35] text-white shadow-sm'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <Send className="h-3 w-3" />
                      <span>Outreach Drafter</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('evidence')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-all text-xs flex items-center gap-1 ${
                        sidebarTab === 'evidence'
                          ? 'bg-[#171B35] text-white shadow-sm'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <Layers className="h-3 w-3" />
                      <span>Timeline ({selectedItem.timelineEvents.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('match')}
                      className={`px-2 py-1 rounded-md font-semibold transition-all text-xs flex items-center gap-1 ${
                        sidebarTab === 'match'
                          ? 'bg-[#171B35] text-white shadow-sm'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>Fit</span>
                    </button>
                  </div>

                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {selectedItem.matchScore}% Match
                  </span>
                </div>

                {/* TAB CONTENT 1: MULTI-TONE OUTREACH COPILOT */}
                {sidebarTab === 'copilot' && (
                  <div className="space-y-3.5 animate-fadeIn">
                    {/* Target Contact Profile Card */}
                    <div className="rounded-lg bg-brand-ivory p-3 border border-brand-border flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="h-8 w-8 rounded-full bg-[#171B35] text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {selectedItem.contact.avatarInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h5 className="text-xs font-bold text-brand-midnight">
                              {selectedItem.contact.name}
                            </h5>
                            <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded font-semibold">
                              Identified Decision Maker
                            </span>
                          </div>
                          <p className="text-[11px] text-brand-text-muted">
                            {selectedItem.contact.role} • {selectedItem.contact.pastCompany}
                          </p>
                        </div>
                      </div>

                      <a
                        href="#founding-50"
                        className="p-1.5 rounded text-brand-text-muted hover:text-brand-midnight border border-brand-border hover:bg-white"
                        title="View verified contact profile"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    {/* Tone Selector Buttons */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted">
                          Select Outreach Angle
                        </label>
                        <span className="text-[10px] text-brand-text-muted font-mono">
                          {currentDraft.wordCount} words
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 bg-brand-ivory p-1 rounded-lg border border-brand-border text-[11px]">
                        <button
                          type="button"
                          onClick={() => setSelectedTone('engineering')}
                          className={`py-1 px-1.5 rounded font-medium transition-all text-center ${
                            selectedTone === 'engineering'
                              ? 'bg-[#171B35] text-white shadow-subtle'
                              : 'text-brand-text-muted hover:text-brand-midnight'
                          }`}
                        >
                          Engineering Lead
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedTone('founder')}
                          className={`py-1 px-1.5 rounded font-medium transition-all text-center ${
                            selectedTone === 'founder'
                              ? 'bg-[#171B35] text-white shadow-subtle'
                              : 'text-brand-text-muted hover:text-brand-midnight'
                          }`}
                        >
                          Founder Pitch
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedTone('concise')}
                          className={`py-1 px-1.5 rounded font-medium transition-all text-center ${
                            selectedTone === 'concise'
                              ? 'bg-[#171B35] text-white shadow-subtle'
                              : 'text-brand-text-muted hover:text-brand-midnight'
                          }`}
                        >
                          Quick InMail
                        </button>
                      </div>
                    </div>

                    {/* Subject Line Field */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-brand-text-muted mb-1">
                        Contextual Subject Line
                      </label>
                      <div className="p-2 rounded bg-brand-ivory/60 border border-brand-border text-xs font-medium text-brand-midnight">
                        {currentDraft.subject}
                      </div>
                    </div>

                    {/* Email Body Preview with Context Highlighter */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted">
                          Tailored Message Draft
                        </label>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 font-medium">
                          High Reply Rate Profile
                        </span>
                      </div>
                      <div className="p-3 rounded-lg bg-white border border-brand-border text-xs text-brand-text leading-relaxed font-sans shadow-subtle min-h-[90px]">
                        {currentDraft.body}
                      </div>
                    </div>

                    {/* Highlighted Signal Hook Explanation */}
                    <div className="rounded bg-[#FDF2EC] p-2.5 border border-[#F47A38]/30 text-[11px] text-brand-midnight flex items-start gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-[#F47A38] shrink-0 mt-0.5" />
                      <span>
                        <strong>Telemetry Hook:</strong> Tailored around{' '}
                        <span className="font-semibold text-[#F47A38]">
                          &quot;{currentDraft.highlightHook}&quot;
                        </span>
                        .
                      </span>
                    </div>

                    {/* Action Buttons: Copy Draft + Move to Pipeline */}
                    <div className="pt-1 flex flex-col sm:flex-row items-stretch gap-2">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="flex-1 py-2 px-3 rounded-lg bg-[#171B35] hover:bg-[#222744] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                      >
                        {copiedDraft ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Copied to Clipboard!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Message</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleMoveToPipeline('Outreach Ready')}
                        className="py-2 px-3 rounded-lg bg-white border border-brand-border hover:bg-brand-ivory text-brand-midnight text-xs font-medium flex items-center justify-center gap-1"
                      >
                        <Kanban className="h-3.5 w-3.5 text-brand-text-muted" />
                        <span>Track Lead</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* TAB CONTENT 2: SIGNAL TIMELINE & EVENT LOG */}
                {sidebarTab === 'evidence' && (
                  <div className="space-y-3.5 animate-fadeIn">
                    <div className="flex items-center justify-between pb-1 border-b border-brand-border-light text-xs">
                      <span className="font-bold text-brand-midnight flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[#F47A38]" />
                        <span>Signal Timeline &amp; Proof Log</span>
                      </span>
                      <span className="font-mono text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded">
                        Confidence: 98%
                      </span>
                    </div>

                    {/* Connected Timeline Events */}
                    <div className="relative pl-4 space-y-4 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-brand-border">
                      {selectedItem.timelineEvents.map((evt, idx) => (
                        <div key={idx} className="relative">
                          {/* Timeline Node Dot */}
                          <div
                            className={`absolute -left-4 top-1 h-3 w-3 rounded-full border-2 border-white shadow-subtle ${
                              evt.type === 'funding'
                                ? 'bg-amber-500'
                                : evt.type === 'leadership'
                                ? 'bg-purple-600'
                                : evt.type === 'repo'
                                ? 'bg-[#F47A38]'
                                : 'bg-emerald-600'
                            }`}
                          />

                          <div className="bg-brand-ivory/50 rounded-lg p-2.5 border border-brand-border text-xs space-y-1">
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="font-mono font-semibold text-brand-midnight">
                                {evt.date}
                              </span>
                              <span className="font-mono text-gray-500 bg-white px-1.5 py-0.5 rounded border border-brand-border">
                                {evt.source}
                              </span>
                            </div>
                            <h6 className="font-bold text-brand-midnight text-[11px]">
                              {evt.title}
                            </h6>
                            <p className="text-[11px] text-brand-text-muted leading-relaxed">
                              {evt.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-2.5 rounded bg-brand-ivory text-[11px] text-brand-text-muted border border-brand-border">
                      Verified via objective signals (corporate registrations, public git diffs, executive leadership changes). Zero private scraping.
                    </div>
                  </div>
                )}

                {/* TAB CONTENT 3: MATCH FACTORS INSPECTION */}
                {sidebarTab === 'match' && (
                  <div className="space-y-3.5 animate-fadeIn">
                    <div className="flex items-center justify-between pb-1 border-b border-brand-border-light text-xs">
                      <span className="font-bold text-brand-midnight flex items-center gap-1.5">
                        <Award className="h-4 w-4 text-emerald-600" />
                        <span>Candidate Fit Analysis</span>
                      </span>
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[11px] border border-emerald-200">
                        {selectedItem.matchScore}% Score
                      </span>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                          <span>Technology Stack Alignment (React, TypeScript)</span>
                          <span className="font-semibold text-brand-midnight">
                            {selectedItem.matchBreakdown.stack}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-[#F47A38] h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${selectedItem.matchBreakdown.stack}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                          <span>Experience Bracket Compatibility (0–2 YOE)</span>
                          <span className="font-semibold text-brand-midnight">
                            {selectedItem.matchBreakdown.experience}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${selectedItem.matchBreakdown.experience}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                          <span>Geographic &amp; Remote Preference</span>
                          <span className="font-semibold text-brand-midnight">
                            {selectedItem.matchBreakdown.location}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5">
                          <div
                            className="bg-[#171B35] h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${selectedItem.matchBreakdown.location}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-brand-border text-[11px] text-brand-text-muted space-y-1 shadow-subtle">
                      <strong className="text-brand-midnight block">Why this matches your profile:</strong>
                      <span>
                        Your React, TypeScript, and modern frontend projects align with their primary engineering roadmap. Their compensation and 0–2 YOE scope matches your career stage.
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Pipeline Action Card */}
              <div className="rounded-xl border border-brand-border bg-brand-ivory p-3.5 text-left text-xs flex items-center justify-between shadow-subtle">
                <div className="flex items-center space-x-2">
                  <Kanban className="h-4 w-4 text-[#F47A38]" />
                  <div>
                    <span className="font-bold text-brand-midnight block">
                      Pipeline State: {pipelineState[selectedItem.id] || 'Not Yet Tracked'}
                    </span>
                    <span className="text-[11px] text-brand-text-muted">
                      Move across search stages with one click
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleMoveToPipeline('Interview Scheduled')}
                  className="px-2.5 py-1 rounded bg-white hover:bg-brand-paper border border-brand-border text-brand-midnight font-medium text-[11px] shadow-subtle transition-colors"
                >
                  Advance →
                </button>
              </div>
            </div>
          </div>

          {/* =========================================================================
              5. BOTTOM COMMAND STRIP (LINEAR / RAYCAST KEYBOARD SHORTCUTS PALETTE)
          ========================================================================== */}
          <div className="px-4 py-2.5 bg-brand-ivory border-t border-brand-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-brand-text-muted gap-2 select-none">
            {/* Left: Keyboard shortcuts */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight">
                  ⌘K
                </kbd>{' '}
                Filter
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight">
                  ↑ / ↓
                </kbd>{' '}
                Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight">
                  C
                </kbd>{' '}
                Copy Message
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight">
                  B
                </kbd>{' '}
                Bookmark
              </span>
            </div>

            {/* Right: Integrity statement */}
            <div className="flex items-center space-x-1.5 text-gray-500 font-mono text-[10px]">
              <ShieldCheck className="h-3 w-3 text-emerald-600" />
              <span>Zero Scraping of Confidential Records</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
