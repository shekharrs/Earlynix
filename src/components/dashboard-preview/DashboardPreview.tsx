import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  Bookmark,
  Copy,
  Check,
  ShieldCheck,
  SlidersHorizontal,
  ExternalLink,
  Layers,
  RefreshCw,
  Cpu,
  Play,
  Pause,
  Radio,
  Terminal,
} from 'lucide-react';

export type OutreachTone = 'technical' | 'growth' | 'quick';

export interface OutreachVariation {
  subject: string;
  body: string;
  highlightHook: string;
  highlightHookSecondary?: string;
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
    email: string;
    pastCompany: string;
    avatarInitials: string;
    avatarColor: string;
  };
  evidenceHeadline: string;
  evidencePoints: Array<{
    source: string;
    text: string;
    timestamp: string;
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
      email: 'rahul.s@paymesh.tech',
      pastCompany: 'ex-Swiggy, IIT-M',
      avatarInitials: 'RS',
      avatarColor: 'bg-orange-500',
    },
    evidenceHeadline: 'Confirmed Public Vacancy on Company ATS',
    evidencePoints: [
      {
        source: 'Greenhouse ATS API #48201',
        text: 'Direct opening published on company Greenhouse careers portal with 0–2 YOE bracket.',
        timestamp: 'Verified 4 hours ago',
      },
      {
        source: 'RoC Filings & Equity Register',
        text: 'Engineering headcount increased +28% following Series A close led by Elevation.',
        timestamp: 'Verified 3 days ago',
      },
      {
        source: 'Public GitHub Repositories',
        text: 'Active production migration from CRA to Next.js 14 App Router and Tailwind v3.',
        timestamp: 'Verified yesterday',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'Frontend role at PayMesh & merchant onboarding API experience',
        body: 'Hi Rahul, I noticed PayMesh recently opened the Frontend Engineer role for your Indiranagar team following your merchant API rollout. I recently built an open-source checkout engine in React 18 and TypeScript featuring optimistic UI updates. Would love to share the repository and explore how I could contribute to your core merchant dashboard.',
        highlightHook: 'merchant API rollout',
        highlightHookSecondary: 'React 18 checkout engine',
        wordCount: 65,
      },
      growth: {
        subject: 'Congrats on Series A — Scaling PayMesh Frontend Architecture',
        body: 'Hi Rahul, congratulations on the recent $8.5M Series A round. With PayMesh scaling its engineering headcount by +28%, frontend reliability and fast customer onboarding become critical. I specialize in TypeScript component systems and sub-second page performance. Would love to learn where your frontend team is focusing this quarter.',
        highlightHook: '+28% headcount growth',
        highlightHookSecondary: 'Series A scaling',
        wordCount: 58,
      },
      quick: {
        subject: 'Quick note regarding Frontend opening at PayMesh',
        body: 'Hi Rahul, quick note — I saw the Frontend opening at PayMesh. I have 1.5 years building high-throughput React/TypeScript apps with clean state management. Are you open to reviewing a 2-minute video walkthrough of my work?',
        highlightHook: '1.5 YOE high-throughput React',
        highlightHookSecondary: 'clean state management',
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
    postedAgo: 'Early Signal • 4 days ago',
    tags: ['React', 'TypeScript', 'Tailwind', 'Go', 'Seed Stage'],
    matchScore: 92,
    matchBreakdown: {
      stack: 94,
      experience: 90,
      location: 92,
    },
    contact: {
      name: 'Tanya Malhotra',
      role: 'Head of Engineering',
      email: 'tanya@kubescale.io',
      pastCompany: 'ex-Postman VP Eng',
      avatarInitials: 'TM',
      avatarColor: 'bg-indigo-600',
    },
    evidenceHeadline: 'High-Probability Pre-Vacancy Momentum Window',
    evidencePoints: [
      {
        source: 'Executive Appointment Filing',
        text: 'New Head of Engineering appointed 3 weeks ago (former VP of Engineering at Postman).',
        timestamp: 'Verified 2 weeks ago',
      },
      {
        source: 'Public GitHub Repo Activity',
        text: '31 commits this week creating a new web UI dashboard monorepo package in TypeScript.',
        timestamp: 'Verified 12 hours ago',
      },
      {
        source: 'Venture Capital Signal Wire',
        text: 'Seed round led by Surge with specific allocation for engineering expansion.',
        timestamp: 'Verified 1 week ago',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'KubeScale console telemetry & React / Go dashboard architecture',
        body: 'Hi Tanya, I noticed your recent appointment leading engineering at KubeScale and the rapid development on your telemetry frontend package. As a developer passionate about developer tools and streaming UI metrics, I have built real-time WebSocket state handlers in React. I would love to connect and share thoughts on your upcoming console UI.',
        highlightHook: 'telemetry frontend package',
        highlightHookSecondary: 'real-time WebSocket state handlers',
        wordCount: 61,
      },
      growth: {
        subject: 'Building KubeScale’s founding developer experience UI',
        body: 'Hi Tanya, excited to see your move to KubeScale. Scaling an infrastructure tool requires developer tooling interfaces that rival Postman in polish. If you are starting to assemble your founding frontend squad before public listings open, I would appreciate the chance to share my recent developer portal project.',
        highlightHook: 'founding frontend squad',
        highlightHookSecondary: 'Postman-grade polish',
        wordCount: 52,
      },
      quick: {
        subject: 'Frontend developer tools enthusiast — connecting with KubeScale',
        body: 'Hi Tanya, saw KubeScale’s exciting infrastructure telemetry roadmap. I build robust React + TypeScript interfaces for complex developer consoles. Would you be open to a 5-minute chat about your engineering priorities?',
        highlightHook: 'complex developer consoles',
        highlightHookSecondary: 'robust React + TypeScript',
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
    postedAgo: 'Early Signal • 1 week ago',
    tags: ['React', 'D3.js', 'TypeScript', 'Node.js', 'Fintech'],
    matchScore: 89,
    matchBreakdown: {
      stack: 86,
      experience: 90,
      location: 91,
    },
    contact: {
      name: 'Aditya Verma',
      role: 'Co-Founder & CTO',
      email: 'aditya.v@dataorbit.dev',
      pastCompany: 'ex-Razorpay Lead',
      avatarInitials: 'AV',
      avatarColor: 'bg-cyan-600',
    },
    evidenceHeadline: 'Headcount Velocity: +42% Engineering Growth',
    evidencePoints: [
      {
        source: 'Talent Directory & LinkedIn Insights',
        text: 'Engineering team scaled from 14 to 28 engineers in the past 90 days.',
        timestamp: 'Verified 4 days ago',
      },
      {
        source: 'Company Engineering Blog',
        text: 'Announced real-time ledger audit product release scheduled for Q2.',
        timestamp: 'Verified 1 week ago',
      },
      {
        source: 'Lever ATS Pattern Recognition',
        text: 'Backend listings active on Lever; frontend roles typically lag by 2–3 weeks.',
        timestamp: 'Verified yesterday',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'Real-time ledger analytics & frontend visualization at DataOrbit',
        body: 'Hi Aditya, I read your engineering blog post on real-time transaction processing. At my previous project, I implemented canvas-based rendering for high-frequency charts in React and D3.js. Knowing you are ramping up for the Q2 audit console, I would love to explore how my frontend background fits DataOrbit’s needs.',
        highlightHook: 'canvas-based rendering for high-frequency charts',
        highlightHookSecondary: 'real-time ledger analytics',
        wordCount: 56,
      },
      growth: {
        subject: 'Supporting DataOrbit’s +42% engineering expansion with fast frontend velocity',
        body: 'Hi Aditya, incredible growth at DataOrbit over the past quarter. Scaling to 28+ engineers brings big challenges in UI consistency and rapid feature delivery. I specialize in building reusable design systems and clean TypeScript foundations. Would love to introduce myself as you expand the team.',
        highlightHook: '+42% growth & design system foundations',
        highlightHookSecondary: 'reusable design systems',
        wordCount: 50,
      },
      quick: {
        subject: 'Data visualization engineer for DataOrbit’s Q2 launch',
        body: 'Hi Aditya, saw your upcoming real-time analytics release. I build performant React + D3 visualization dashboards. Open to a brief note on how I could help accelerate your dashboard rollout?',
        highlightHook: 'performant React + D3 visualization dashboards',
        highlightHookSecondary: 'real-time analytics rollout',
        wordCount: 33,
      },
    },
  },
  {
    id: 'opp-4',
    type: 'vacancy',
    title: 'SDE I – Frontend & Platform',
    company: 'Zendox Security',
    stage: 'Seed ($1.9M)',
    location: 'Remote (India)',
    compensation: 'INR 7–10 LPA + Equity',
    postedAgo: 'Posted 3 days ago',
    tags: ['React', 'TypeScript', 'Node.js', 'Remote', 'Cybersecurity'],
    matchScore: 94,
    matchBreakdown: {
      stack: 96,
      experience: 98,
      location: 88,
    },
    contact: {
      name: 'Kavita Nair',
      role: 'Staff Engineer & Hiring Lead',
      email: 'kavita@zendox.security',
      pastCompany: 'ex-Cisco, BITS Pilani',
      avatarInitials: 'KN',
      avatarColor: 'bg-emerald-600',
    },
    evidenceHeadline: 'Verified Seed-Stage Vacancy (Active Interviews)',
    evidencePoints: [
      {
        source: 'Lever Careers API Feed',
        text: 'Fresh public listing published directly on Lever ATS yesterday for SDE I.',
        timestamp: 'Verified 1 day ago',
      },
      {
        source: 'Changelog Publication v1.4',
        text: 'SOC-2 Type II audit dashboard module currently in sprint review.',
        timestamp: 'Verified 2 days ago',
      },
      {
        source: 'Employee Onboarding Guide',
        text: 'Remote-first engineering team with async communication culture.',
        timestamp: 'Verified 1 week ago',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'SDE I Frontend application & secure web interface experience',
        body: 'Hi Kavita, I saw your fresh Lever opening for SDE I Frontend at Zendox. I specialize in clean TypeScript architecture, state sanitization, and responsive interfaces. Having built secure administrative dashboards, I am eager to contribute to Zendox’s compliance monitoring workflows.',
        highlightHook: 'TypeScript architecture & state sanitization',
        highlightHookSecondary: 'compliance monitoring workflows',
        wordCount: 47,
      },
      growth: {
        subject: 'Joining Zendox Security as SDE I Frontend',
        body: 'Hi Kavita, seeing Zendox expand its compliance security suite is inspiring. As an engineer with 0–2 YOE who thrives in remote async environments, I take pride in shipping tested, bulletproof UI code. I would love to submit my portfolio for the SDE I vacancy.',
        highlightHook: 'remote async environments',
        highlightHookSecondary: 'tested bulletproof UI code',
        wordCount: 47,
      },
      quick: {
        subject: 'Quick application for SDE I Frontend (Zendox)',
        body: 'Hi Kavita, I just applied to the SDE I Frontend listing on Lever. With deep React/TypeScript skills and immediate availability, I’d love to connect for a brief 5-minute chat.',
        highlightHook: 'deep React/TypeScript skills',
        highlightHookSecondary: 'immediate availability',
        wordCount: 30,
      },
    },
  },
];

interface SimStep {
  id: number;
  label: string;
  detail: string;
  targetId: string;
  tab: 'all' | 'jobs' | 'signals';
  filterTag: string | null;
  outreachTone: OutreachTone;
  sidebarTab: 'copilot' | 'evidence';
  focusBadge: string;
}

const SIMULATION_STEPS: SimStep[] = [
  {
    id: 0,
    label: 'Filtering Bengaluru Hub',
    detail: 'Shekhar filtered by Bengaluru (Indiranagar / Hybrid)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: 'Bengaluru',
    outreachTone: 'technical',
    sidebarTab: 'copilot',
    focusBadge: 'Shekhar filtered by Bengaluru',
  },
  {
    id: 1,
    label: 'Inspecting PayMesh Technologies',
    detail: 'Shekhar selected PayMesh (96% Match • Series A)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: 'Bengaluru',
    outreachTone: 'technical',
    sidebarTab: 'copilot',
    focusBadge: 'Shekhar inspecting opportunity',
  },
  {
    id: 2,
    label: 'Testing AI Outreach Angle',
    detail: 'Shekhar switched angle to 📈 Momentum (+28% Headcount)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: 'Bengaluru',
    outreachTone: 'growth',
    sidebarTab: 'copilot',
    focusBadge: 'Shekhar toggled AI Momentum angle',
  },
  {
    id: 3,
    label: 'Bookmarking Opportunity',
    detail: 'Shekhar saved PayMesh to personal pipeline (Saved: 1)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: null,
    outreachTone: 'growth',
    sidebarTab: 'copilot',
    focusBadge: 'Shekhar bookmarked to pipeline',
  },
  {
    id: 4,
    label: 'Scanning Early Signals Stream',
    detail: 'Shekhar switched to Early Signals (Pre-Vacancy Momentum)',
    targetId: 'opp-2',
    tab: 'signals',
    filterTag: null,
    outreachTone: 'technical',
    sidebarTab: 'copilot',
    focusBadge: 'Shekhar analyzing pre-vacancy signal',
  },
  {
    id: 5,
    label: 'Verifying Signal Audit & Telemetry',
    detail: 'Shekhar auditing Ex-Postman VP & 31 GitHub commits',
    targetId: 'opp-2',
    tab: 'signals',
    filterTag: null,
    outreachTone: 'technical',
    sidebarTab: 'evidence',
    focusBadge: 'Shekhar auditing verified telemetry',
  },
  {
    id: 6,
    label: 'Drafting Outreach to Tanya Malhotra',
    detail: 'AI generated tailored intro citing telemetry monorepo',
    targetId: 'opp-2',
    tab: 'signals',
    filterTag: null,
    outreachTone: 'quick',
    sidebarTab: 'copilot',
    focusBadge: 'AI Drafter generating message',
  },
  {
    id: 7,
    label: 'Filtering React 18 Remote Vacancies',
    detail: 'Shekhar searching remote roles: Zendox Security (Lever ATS)',
    targetId: 'opp-4',
    tab: 'all',
    filterTag: 'React',
    outreachTone: 'technical',
    sidebarTab: 'copilot',
    focusBadge: 'Shekhar inspecting 94% remote match',
  },
];

// Helper to render authentic startup brand logo
const CompanyLogo: React.FC<{ companyId: string }> = ({
  companyId,
}) => {
  if (companyId === 'opp-1') {
    return (
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#EA5A18] to-[#FF8E43] text-white flex items-center justify-center shadow-xs shrink-0 border border-white/20">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <line x1="2" y1="10" x2="22" y2="10" />
          <circle cx="7" cy="15" r="1.5" fill="currentColor" />
          <path d="M12 15h5" />
        </svg>
      </div>
    );
  }
  if (companyId === 'opp-2') {
    return (
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-xs shrink-0 border border-white/20">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>
    );
  }
  if (companyId === 'opp-3') {
    return (
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-600 text-white flex items-center justify-center shadow-xs shrink-0 border border-white/20">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          <path d="M2 12h20" />
        </svg>
      </div>
    );
  }
  return (
    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-xs shrink-0 border border-white/20">
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <circle cx="12" cy="11" r="2.5" fill="currentColor" />
      </svg>
    </div>
  );
};

export const DashboardPreview: React.FC = () => {
  // Interactive State
  const [selectedId, setSelectedId] = useState<string>('opp-1');
  const [activeTab, setActiveTab] = useState<'all' | 'jobs' | 'signals'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilterTag, setActiveFilterTag] = useState<string | null>(null);
  const [outreachTone, setOutreachTone] = useState<OutreachTone>('technical');
  const [sidebarTab, setSidebarTab] = useState<'copilot' | 'evidence'>('copilot');
  const [savedIds, setSavedIds] = useState<string[]>(['opp-1']);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [copiedSubject, setCopiedSubject] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  // Live Simulation / Motion Effect State
  const [isLiveSimulating, setIsLiveSimulating] = useState(true);
  const [simStepIndex, setSimStepIndex] = useState(0);
  const [manualPauseNotice, setManualPauseNotice] = useState(false);
  const autoResumeTimeoutRef = useRef<number | null>(null);

  // Cycle through live simulation steps automatically
  useEffect(() => {
    if (!isLiveSimulating) return;

    const interval = window.setInterval(() => {
      setSimStepIndex((prev) => {
        const next = (prev + 1) % SIMULATION_STEPS.length;
        const step = SIMULATION_STEPS[next];

        setSelectedId(step.targetId);
        setActiveTab(step.tab);
        setActiveFilterTag(step.filterTag);
        setOutreachTone(step.outreachTone);
        setSidebarTab(step.sidebarTab);

        if (step.id === 3) {
          setSavedIds((prevSaved) =>
            prevSaved.includes('opp-1') ? prevSaved : [...prevSaved, 'opp-1']
          );
        }

        return next;
      });
    }, 4200);

    return () => window.clearInterval(interval);
  }, [isLiveSimulating]);

  // Handle user manual interaction: politely pauses simulation so user has full control
  const handleUserInteraction = () => {
    if (isLiveSimulating) {
      setIsLiveSimulating(false);
      setManualPauseNotice(true);

      if (autoResumeTimeoutRef.current) {
        window.clearTimeout(autoResumeTimeoutRef.current);
      }

      autoResumeTimeoutRef.current = window.setTimeout(() => {
        setManualPauseNotice(false);
      }, 9000);
    }
  };

  const toggleSimulation = () => {
    setIsLiveSimulating((prev) => !prev);
    setManualPauseNotice(false);
  };

  // Filter pipeline
  const filteredList = useMemo(() => {
    return OPPORTUNITIES_DATA.filter((item) => {
      if (activeTab === 'jobs' && item.type !== 'vacancy') return false;
      if (activeTab === 'signals' && item.type !== 'signal') return false;

      if (activeFilterTag === 'saved' && !savedIds.includes(item.id)) {
        return false;
      }
      if (activeFilterTag && activeFilterTag !== 'saved') {
        const matchesTag = item.tags.some((t) =>
          t.toLowerCase().includes(activeFilterTag.toLowerCase())
        );
        const matchesLoc = item.location
          .toLowerCase()
          .includes(activeFilterTag.toLowerCase());
        const matchesStage = item.stage
          .toLowerCase()
          .includes(activeFilterTag.toLowerCase());
        if (!matchesTag && !matchesLoc && !matchesStage) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesText =
          item.title.toLowerCase().includes(q) ||
          item.company.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesText) return false;
      }

      return true;
    });
  }, [activeTab, activeFilterTag, searchQuery, savedIds]);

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
    handleUserInteraction();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyMessage = () => {
    handleUserInteraction();
    if (!selectedItem) return;
    const fullMessage = `Subject: ${activeVariation.subject}\n\n${activeVariation.body}`;
    navigator.clipboard?.writeText(fullMessage);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2000);
  };

  const handleCopySubject = () => {
    handleUserInteraction();
    if (!selectedItem) return;
    navigator.clipboard?.writeText(activeVariation.subject);
    setCopiedSubject(true);
    setTimeout(() => setCopiedSubject(false), 2000);
  };

  const handleToneChange = (tone: OutreachTone) => {
    handleUserInteraction();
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

  const currentStep = SIMULATION_STEPS[simStepIndex];

  return (
    <div className="w-full rounded-2xl border border-brand-border bg-white shadow-2xl shadow-black/8 overflow-hidden text-left font-sans text-brand-text">
      {/* =========================================================================
          1. APPLICATION CHROME / WINDOW HEADER (ACTUAL SAAS STYLE)
      ========================================================================== */}
      <div className="bg-[#171B35] text-white px-4 py-3 flex flex-wrap items-center justify-between border-b border-white/10 select-none gap-2">
        {/* Left: Window Controls & User Profile Context */}
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1.5 items-center">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/90 hover:opacity-100 cursor-pointer" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90 hover:opacity-100 cursor-pointer" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90 hover:opacity-100 cursor-pointer" />
          </div>

          <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />

          {/* User Profile Badge (Shekhar Thakur) */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-[#EA5A18] to-[#FF8E43] text-white flex items-center justify-center font-bold text-[10px] shadow-xs">
                ST
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border border-[#171B35]"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-gray-100">
                  Shekhar Thakur
                </span>
                <span className="text-[10px] bg-white/10 text-emerald-300 px-1.5 py-0.2 rounded font-mono font-medium hidden xs:inline">
                  Active Now
                </span>
              </div>
              <span className="text-[11px] text-gray-400 hidden sm:inline font-mono">
                Software Engineer / SDE (0–2 YOE)
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right: Live Motion / Auto-Simulation Status */}
        <div className="flex items-center space-x-2 text-xs">
          {/* Live Action Ticker Bar */}
          <div className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/10 transition-colors">
            <span className="relative flex h-2 w-2 shrink-0">
              {isLiveSimulating ? (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </>
              ) : (
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
              )}
            </span>

            <div className="flex items-center gap-1.5 text-[11px] font-mono">
              <span className="font-bold text-emerald-400 hidden sm:inline">
                {isLiveSimulating ? 'LIVE DEMO:' : 'PAUSED:'}
              </span>
              <span className="text-gray-200 truncate max-w-[170px] sm:max-w-[260px] md:max-w-xs">
                {isLiveSimulating ? currentStep.detail : 'Interactive mode active'}
              </span>
            </div>

            {/* Play/Pause Motion Toggle */}
            <button
              type="button"
              onClick={toggleSimulation}
              className="ml-1 p-1 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isLiveSimulating ? 'Pause automated demo' : 'Resume live demo'}
            >
              {isLiveSimulating ? (
                <Pause className="h-3 w-3 text-amber-300" />
              ) : (
                <Play className="h-3 w-3 text-emerald-300 fill-emerald-300" />
              )}
            </button>
          </div>

          {/* Saved Items Counter Button */}
          <button
            type="button"
            onClick={() => {
              handleUserInteraction();
              setActiveFilterTag(activeFilterTag === 'saved' ? null : 'saved');
            }}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border transition-all text-[11px] font-medium ${
              activeFilterTag === 'saved'
                ? 'bg-[#F47A38] text-white border-[#F47A38]'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border-white/10'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${savedIds.length > 0 ? 'text-amber-300 fill-amber-300' : ''}`} />
            <span className="whitespace-nowrap">Saved ({savedIds.length})</span>
          </button>
        </div>
      </div>

      {/* Optional Interactive Notice Bar when User Pauses Simulation */}
      {manualPauseNotice && (
        <div className="bg-[#FFF8F3] border-b border-[#F47A38]/30 px-4 py-1.5 flex items-center justify-between text-xs text-[#EA5A18] animate-fadeIn">
          <div className="flex items-center gap-1.5">
            <Radio className="h-3.5 w-3.5 text-[#F47A38] animate-pulse" />
            <span>
              <strong>You have manual control.</strong> Click cards or switches to explore freely.
            </span>
          </div>
          <button
            type="button"
            onClick={toggleSimulation}
            className="text-[11px] font-bold text-[#EA5A18] hover:underline flex items-center gap-1"
          >
            <span>Resume live Shekhar demo</span>
            <Play className="h-2.5 w-2.5 fill-current" />
          </button>
        </div>
      )}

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
              onChange={(e) => {
                handleUserInteraction();
                setSearchQuery(e.target.value);
              }}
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
                onClick={() => {
                  handleUserInteraction();
                  setSearchQuery('');
                }}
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
              onClick={() => {
                handleUserInteraction();
                setActiveTab('all');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              All Stream (14)
            </button>
            <button
              type="button"
              onClick={() => {
                handleUserInteraction();
                setActiveTab('jobs');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                activeTab === 'jobs'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              Confirmed Jobs (6)
            </button>
            <button
              type="button"
              onClick={() => {
                handleUserInteraction();
                setActiveTab('signals');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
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
                onClick={() => {
                  handleUserInteraction();
                  setActiveFilterTag(isSelected ? null : opt.value);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#171B35] text-white border-[#171B35] shadow-xs ring-1 ring-[#F47A38]/50'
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
              onClick={() => {
                handleUserInteraction();
                setActiveFilterTag(null);
              }}
              className="text-[11px] text-[#F47A38] font-semibold hover:underline ml-1 whitespace-nowrap"
            >
              Clear filters
            </button>
          )}

          <div className="ml-auto text-[11px] font-mono text-brand-text-muted hidden md:flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Updated 4 mins ago via Greenhouse/Lever feed</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. MAIN TWO-COLUMN WORKSPACE: OPPORTUNITY STREAM + AI INSPECTOR
      ========================================================================== */}
      <div className="p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Opportunity Feed Cards (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs text-brand-text-muted pb-1 px-1">
            <span className="font-semibold text-brand-midnight">
              Showing {filteredList.length} matching opportunities
            </span>
            <span className="text-[11px] font-mono">
              Sorted by: Relevance ▼
            </span>
          </div>

          {filteredList.length === 0 ? (
            <div className="p-8 text-center rounded-xl border border-dashed border-brand-border bg-[#F8F7F3] space-y-2">
              <p className="text-xs font-semibold text-brand-midnight">
                No matching opportunities found
              </p>
              <p className="text-[11px] text-brand-text-muted">
                Try clearing your search query or selecting &quot;All Stream&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleUserInteraction();
                  setSearchQuery('');
                  setActiveFilterTag(null);
                  setActiveTab('all');
                }}
                className="text-xs font-bold text-[#F47A38] hover:underline pt-1"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredList.map((opp) => {
              const isSelected = selectedItem.id === opp.id;
              const isSaved = savedIds.includes(opp.id);

              return (
                <div
                  key={opp.id}
                  onClick={() => {
                    handleUserInteraction();
                    setSelectedId(opp.id);
                  }}
                  className={`group relative rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-l-4 border-l-[#F47A38] bg-white ring-1 ring-[#F47A38]/30 shadow-md'
                      : 'border-brand-border bg-white hover:border-gray-300 hover:shadow-subtle'
                  }`}
                >
                  {/* Floating Live Motion Focus Pill if Shekhar is currently acting on this card */}
                  {isLiveSimulating && isSelected && (
                    <div className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-[#171B35] text-white text-[10px] font-mono font-bold shadow-md border border-white/20 flex items-center gap-1.5 animate-bounce z-10 select-none">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{currentStep.focusBadge}</span>
                    </div>
                  )}

                  {/* Header Row: Authentic Startup Logo, Title & Bookmark */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      <CompanyLogo companyId={opp.id} />

                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="text-sm font-bold text-brand-midnight group-hover:text-[#EA5A18] transition-colors font-heading">
                            {opp.title}
                          </h4>

                          {opp.type === 'vacancy' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              Confirmed Vacancy
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.2 rounded-full text-[10px] font-semibold bg-[#FDF2EC] text-[#EA5A18] border border-[#F47A38]/30 whitespace-nowrap">
                              <Sparkles className="h-2.5 w-2.5" />
                              Pre-Vacancy Signal
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-brand-text-muted mt-0.5">
                          <span className="font-semibold text-brand-midnight">
                            {opp.company}
                          </span>
                          <span>•</span>
                          <span>{opp.stage}</span>
                          <span>•</span>
                          <span>{opp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bookmark Toggle */}
                    <button
                      type="button"
                      onClick={(e) => toggleSave(opp.id, e)}
                      className={`p-1.5 rounded-lg border transition-colors shrink-0 ${
                        isSaved
                          ? 'bg-[#FDF2EC] border-[#F47A38]/40 text-[#F47A38]'
                          : 'border-brand-border text-gray-400 hover:text-brand-midnight hover:bg-[#F8F7F3]'
                      }`}
                      title={isSaved ? 'Remove from saved' : 'Save opportunity'}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Evidence / Signal Callout Strip */}
                  <div
                    className={`mt-3 p-2.5 rounded-lg border text-xs flex items-start space-x-2 ${
                      opp.type === 'vacancy'
                        ? 'bg-emerald-50/60 border-emerald-100 text-emerald-950'
                        : 'bg-amber-50/70 border-amber-100 text-amber-950'
                    }`}
                  >
                    <span className="text-xs shrink-0 mt-0.5">
                      {opp.type === 'vacancy' ? '📄' : '⚡'}
                    </span>
                    <div className="space-y-0.5">
                      <p className="font-semibold text-[11px] leading-tight">
                        {opp.evidenceHeadline}
                      </p>
                      <p className="text-[11px] text-gray-600 leading-snug">
                        {opp.evidencePoints[0].text}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: Skills & Exact Match Badge */}
                  <div className="mt-3 pt-2.5 border-t border-brand-border/60 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {opp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#F8F7F3] text-gray-600 text-[10px] font-mono border border-brand-border/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <span className="text-xs font-semibold text-brand-midnight font-mono">
                        {opp.compensation}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-mono font-bold whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>{opp.matchScore}% Match</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT COLUMN: AI Copilot & Deep Signal Inspector (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-4">
          {/* Main Inspection Card */}
          <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 shadow-card text-left space-y-4">
            {/* 1. OPPORTUNITY DETAIL HEADER: Title, Company & Beautiful Precision Match Gauge */}
            <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-brand-border">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-brand-text-muted truncate">
                  <span className="font-bold text-brand-midnight truncate">{selectedItem.company}</span>
                  <span>•</span>
                  <span className="truncate">{selectedItem.stage}</span>
                </div>
                <h3 className="text-sm font-bold text-brand-midnight font-heading mt-0.5 leading-snug">
                  {selectedItem.title}
                </h3>
              </div>

              {/* Startup Precision Match Score Gauge with 100% Optical Centering */}
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-emerald-50/90 border border-emerald-200/80 shrink-0 shadow-2xs">
                {/* SVG Progress Ring */}
                <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                  <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 32 32">
                    <circle
                      cx="16"
                      cy="16"
                      r="12.5"
                      stroke="#D1FAE5"
                      strokeWidth="2.75"
                      fill="none"
                    />
                    <circle
                      cx="16"
                      cy="16"
                      r="12.5"
                      stroke="#059669"
                      strokeWidth="2.75"
                      strokeDasharray={78.5}
                      strokeDashoffset={78.5 * (1 - selectedItem.matchScore / 100)}
                      strokeLinecap="round"
                      fill="none"
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-black text-emerald-950">
                    {selectedItem.matchScore}
                  </span>
                </div>

                <div className="flex flex-col text-left leading-tight">
                  <span className="text-[11px] font-bold text-emerald-950 whitespace-nowrap">
                    {selectedItem.matchScore}% Match
                  </span>
                  <span className="text-[9.5px] font-mono text-emerald-700 font-semibold uppercase tracking-wider">
                    High Fit
                  </span>
                </div>
              </div>
            </div>

            {/* 2. FULL-WIDTH BALANCED 2-TAB SEGMENTED CONTROL */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F8F7F3] border border-brand-border text-xs gap-1">
              <button
                type="button"
                onClick={() => {
                  handleUserInteraction();
                  setSidebarTab('copilot');
                }}
                className={`py-2 px-3 rounded-lg font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                  sidebarTab === 'copilot'
                    ? 'bg-[#171B35] text-white shadow-xs'
                    : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white/50'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F47A38] shrink-0" />
                <span className="whitespace-nowrap">AI Outreach Copilot</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleUserInteraction();
                  setSidebarTab('evidence');
                }}
                className={`py-2 px-3 rounded-lg font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                  sidebarTab === 'evidence'
                    ? 'bg-[#171B35] text-white shadow-xs'
                    : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white/50'
                }`}
              >
                <Layers className="h-3.5 w-3.5 shrink-0" />
                <span className="whitespace-nowrap">
                  Signal Audit ({selectedItem.evidencePoints.length})
                </span>
              </button>
            </div>

            {/* TAB CONTENT A: OUTREACH COPILOT (REAL AI WORKSTATION) */}
            {sidebarTab === 'copilot' && (
              <div className="space-y-3.5 animate-fadeIn">
                {/* Target Lead Contact Card */}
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
                        <span className="text-[10px] text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded font-semibold whitespace-nowrap">
                          Verified Lead
                        </span>
                      </div>
                      <p className="text-[11px] text-brand-text-muted truncate">
                        {selectedItem.contact.role} • {selectedItem.contact.pastCompany}
                      </p>
                    </div>
                  </div>

                  <a
                    href="#founding-50"
                    className="p-1.5 rounded-lg text-brand-text-muted hover:text-brand-midnight border border-brand-border hover:bg-white transition-colors shrink-0"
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
                      className={`py-1.5 px-1.5 rounded-lg transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap ${
                        outreachTone === 'technical'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <span>⚡ Technical</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToneChange('growth')}
                      className={`py-1.5 px-1.5 rounded-lg transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap ${
                        outreachTone === 'growth'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <span>📈 Momentum</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToneChange('quick')}
                      className={`py-1.5 px-1.5 rounded-lg transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap ${
                        outreachTone === 'quick'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <span>⏱️ Quick</span>
                    </button>
                  </div>
                </div>

                {/* Subject Line Composer Field */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted">
                      Tailored Subject Line
                    </label>
                    <button
                      type="button"
                      onClick={handleCopySubject}
                      className="text-[10px] text-brand-text-muted hover:text-brand-midnight font-mono flex items-center gap-1"
                    >
                      {copiedSubject ? (
                        <span className="text-emerald-600 font-bold">✓ Copied</span>
                      ) : (
                        <span>Copy Subject</span>
                      )}
                    </button>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8F7F3] border border-brand-border text-xs font-medium text-brand-midnight transition-all">
                    {activeVariation.subject}
                  </div>
                </div>

                {/* Email Body Preview with Context Highlighter */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted">
                      Personalized Message Pitch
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
                    onClick={handleCopyMessage}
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

            {/* TAB CONTENT B: VERIFIED TELEMETRY AUDIT */}
            {sidebarTab === 'evidence' && (
              <div className="space-y-3 animate-fadeIn">
                <div className="text-xs text-brand-midnight font-bold flex items-center justify-between pb-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-[#F47A38]" />
                    <span>Telemetry Audit &amp; Source Proof</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    3 Verified Telemetries
                  </span>
                </div>

                <div className="space-y-2.5">
                  {selectedItem.evidencePoints.map((pt, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#F8F7F3] border border-brand-border text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold text-brand-midnight uppercase flex items-center gap-1">
                          <Terminal className="h-3 w-3 text-[#EA5A18]" />
                          Proof #{i + 1}
                        </span>
                        <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-brand-border font-mono text-gray-500">
                          {pt.timestamp}
                        </span>
                      </div>
                      <p className="text-brand-midnight text-xs leading-relaxed font-medium">
                        {pt.text}
                      </p>
                      <div className="text-[10px] font-mono text-brand-text-muted flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>Source: {pt.source}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-2 pt-2 border-t border-brand-border text-[11px] text-brand-text-muted flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Earlynix indexes verifiable telemetry (ATS feeds, corporate filings, public repos). Zero rumors.</span>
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
                  <span className="font-semibold text-brand-midnight font-mono">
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
                  <span className="font-semibold text-brand-midnight font-mono">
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
                  <span className="font-semibold text-brand-midnight font-mono">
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
          4. BOTTOM TELEMETRY FOOTER & ASSURANCE
      ========================================================================== */}
      <div className="bg-[#F8F7F3] border-t border-brand-border px-4 py-2.5 flex flex-wrap items-center justify-between text-[11px] text-brand-text-muted gap-2">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="h-3.5 w-3.5 text-[#F47A38] shrink-0" />
          <span>
            <strong className="text-brand-midnight">Opportunity Integrity:</strong> Confirmed vacancies are verified via ATS feeds; hiring signals represent observable activity.
          </span>
        </div>
        <div className="flex items-center space-x-3 text-[10px] font-mono text-gray-400">
          <span>Zero scraping of confidential records</span>
          <span>•</span>
          <span>India first</span>
          <span>•</span>
          <span className="text-emerald-600 font-semibold flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Sync: 24ms
          </span>
        </div>
      </div>
    </div>
  );
};
