import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  CheckCircle2,
  ArrowUpRight,
  Send,
  Compass,
  Bookmark,
  Copy,
  Check,
  ShieldCheck,
  SlidersHorizontal,
  ExternalLink,
  RefreshCw,
  Play,
  Pause,
  Radio,
  Terminal,
  MapPin,
  Briefcase,
  Info,
  UserCheck,
} from 'lucide-react';

export type OutreachTone = 'technical' | 'growth' | 'product';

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
  industry: string;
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
    relevanceNote: string;
    pastCompany: string;
    avatarInitials: string;
    avatarColor: string;
    isSample: boolean;
  };
  discoveryReason: string;
  evidenceHeadline: string;
  evidencePoints: Array<{
    source: string;
    text: string;
    date: string;
  }>;
  outreachVariations: {
    technical: OutreachVariation;
    growth: OutreachVariation;
    product: OutreachVariation;
  };
}

export const OPPORTUNITIES_DATA: OpportunityItem[] = [
  {
    id: 'opp-1',
    type: 'vacancy',
    title: 'Frontend Engineer (React / TypeScript)',
    company: 'PayMesh Technologies',
    stage: 'Series A ($8.5M)',
    industry: 'Fintech & Payments Infrastructure',
    location: 'Bengaluru (Hybrid / Indiranagar)',
    compensation: '₹8–12 LPA (Public ATS Range)',
    postedAgo: 'Published 2 days ago',
    tags: ['React 18', 'TypeScript', 'Next.js', 'Tailwind CSS', '0–2 YOE'],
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
      relevanceNote: 'Oversees core merchant checkout & frontend engineering squads',
      pastCompany: 'ex-Swiggy Platform',
      avatarInitials: 'RS',
      avatarColor: 'bg-orange-500',
      isSample: true,
    },
    discoveryReason: 'Publicly advertised vacancy verified on company Greenhouse careers portal with active hiring rounds.',
    evidenceHeadline: 'Confirmed Public Vacancy on Greenhouse ATS',
    evidencePoints: [
      {
        source: 'Greenhouse Careers ATS',
        text: 'Direct opening for Frontend Engineer published with 0–2 YOE requirements.',
        date: 'Verified Nov 25, 2026',
      },
      {
        source: 'Engineering Expansion Filing',
        text: 'Headcount expanding +28% following Series A funding close led by Elevation Capital.',
        date: 'Announced Nov 12, 2026',
      },
      {
        source: 'Public GitHub Repositories',
        text: 'Active production migration from CRA to Next.js 14 App Router and TypeScript components.',
        date: 'Activity on Nov 24, 2026',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'Frontend role at PayMesh & merchant checkout API experience',
        body: 'Hi Rahul, I saw PayMesh’s frontend opening for the Indiranagar team. I recently built a checkout flow in React 18 and TypeScript with optimistic UI state handling. Given PayMesh’s recent rollout of developer-facing merchant APIs, I would love to share a short demo and explore if my frontend background fits your team.',
        highlightHook: 'merchant checkout APIs & React 18 state handling',
        wordCount: 56,
      },
      growth: {
        subject: 'Congrats on Series A — Scaling PayMesh’s frontend architecture',
        body: 'Hi Rahul, congratulations on PayMesh’s recent Series A round. As you expand the payments engineering squad, maintaining fast merchant onboarding and frontend stability is vital. I specialize in building performant TypeScript components with sub-second load times. I would welcome the chance to learn about your current engineering priorities.',
        highlightHook: 'Series A expansion & frontend stability',
        wordCount: 52,
      },
      product: {
        subject: 'Merchant dashboard UI experience for PayMesh',
        body: 'Hi Rahul, I noticed PayMesh’s focus on simplifying merchant onboarding across Indian SMBs. Having designed accessible dashboard interfaces with Tailwind CSS and Next.js, I would love to explore how I could contribute to your core developer-facing tools. Open to a brief 5-minute chat?',
        highlightHook: 'merchant dashboard interfaces & Next.js',
        wordCount: 47,
      },
    },
  },
  {
    id: 'opp-2',
    type: 'signal',
    title: 'Developer Console & Telemetry UI',
    company: 'KubeScale Infrastructure',
    stage: 'Seed ($2.8M)',
    industry: 'Cloud Infrastructure & Developer Tools',
    location: 'Pune / Remote',
    compensation: 'Market Benchmark: ₹9–14 LPA',
    postedAgo: 'Observable Signal • 4 days ago',
    tags: ['React', 'TypeScript', 'Tailwind', 'Go', 'Developer Tools'],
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
      relevanceNote: 'Leading the new developer console and telemetry web platform initiative',
      pastCompany: 'ex-Postman VP Eng',
      avatarInitials: 'TM',
      avatarColor: 'bg-indigo-600',
      isSample: true,
    },
    discoveryReason: 'Observable engineering leadership appointment and rapid commit activity on new web telemetry monorepo.',
    evidenceHeadline: 'Hiring Signal: Leadership Appointment & Telemetry Roadmap',
    evidencePoints: [
      {
        source: 'Executive Appointment Announcement',
        text: 'Former VP of Engineering appointed Head of Engineering to assemble founding console squad.',
        date: 'Announced Nov 08, 2026',
      },
      {
        source: 'Public GitHub Repository Activity',
        text: 'New web telemetry dashboard package initialized in TypeScript with 31 commits this week.',
        date: 'Activity on Nov 23, 2026',
      },
      {
        source: 'Venture Capital Announcement',
        text: '$2.8M Seed round led by Surge with capital allocated toward developer tooling engineering.',
        date: 'Announced Nov 15, 2026',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'KubeScale telemetry console & real-time WebSocket state in React',
        body: 'Hi Tanya, I noticed your recent appointment leading engineering at KubeScale and the rapid development on your telemetry frontend package. As an engineer focused on developer tools, I have built real-time WebSocket state handlers in React and TypeScript. Would love to connect and share thoughts on your upcoming console UI.',
        highlightHook: 'telemetry frontend package & WebSocket state in React',
        wordCount: 56,
      },
      growth: {
        subject: 'Building KubeScale’s founding developer experience UI',
        body: 'Hi Tanya, excited to see your new chapter at KubeScale. Infrastructure tools require developer interfaces with exceptional polish. If you are starting to assemble your founding frontend team before public listings open, I would appreciate the opportunity to share my recent developer portal project.',
        highlightHook: 'founding developer portal & frontend engineering',
        wordCount: 49,
      },
      product: {
        subject: 'Developer console UX and streaming metrics at KubeScale',
        body: 'Hi Tanya, I saw KubeScale’s work on developer telemetry. Having built responsive dashboards that turn complex system metrics into intuitive UI components, I would love to learn more about your console roadmap and explore potential collaboration.',
        highlightHook: 'telemetry dashboards & intuitive developer UX',
        wordCount: 41,
      },
    },
  },
  {
    id: 'opp-3',
    type: 'signal',
    title: 'Real-Time Telemetry & Data Visualization',
    company: 'DataOrbit Systems',
    stage: 'Series A ($6.2M)',
    industry: 'Observability & Financial Data Analytics',
    location: 'Gurugram & Bengaluru',
    compensation: 'Market Benchmark: ₹10–15 LPA',
    postedAgo: 'Observable Signal • 1 week ago',
    tags: ['React', 'TypeScript', 'D3.js', 'Node.js', 'Fintech'],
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
      relevanceNote: 'Directs platform architecture & real-time analytics engineering',
      pastCompany: 'ex-Razorpay Tech Lead',
      avatarInitials: 'AV',
      avatarColor: 'bg-cyan-600',
      isSample: true,
    },
    discoveryReason: 'Observed engineering team scaling (+14 engineers) ahead of planned Q2 real-time ledger launch.',
    evidenceHeadline: 'Hiring Signal: Team Expansion & Upcoming Product Launch',
    evidencePoints: [
      {
        source: 'Engineering Team Expansion',
        text: '14 new engineers joined across backend and infrastructure during the past quarter.',
        date: 'Recorded Nov 20, 2026',
      },
      {
        source: 'Company Engineering Blog',
        text: 'Announced real-time ledger audit console release scheduled for Q2 production launch.',
        date: 'Published Nov 18, 2026',
      },
      {
        source: 'ATS Job Feed Pattern',
        text: 'Active public listings for backend engineers; frontend roles historically follow within 3 weeks.',
        date: 'Observed Nov 24, 2026',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'Real-time ledger analytics & frontend visualization at DataOrbit',
        body: 'Hi Aditya, I read your engineering blog post on real-time transaction processing. In my recent work, I implemented canvas-based rendering for high-frequency charts in React and D3.js. Knowing you are ramping up for the Q2 audit console, I would love to explore how my frontend background fits DataOrbit’s needs.',
        highlightHook: 'canvas-based rendering for high-frequency charts',
        wordCount: 55,
      },
      growth: {
        subject: 'Supporting DataOrbit’s engineering expansion with frontend velocity',
        body: 'Hi Aditya, congratulations on DataOrbit’s strong expansion over the past quarter. Scaling to 28+ engineers brings big challenges in UI consistency and rapid feature delivery. I specialize in building reusable design systems and clean TypeScript foundations. Would love to introduce myself as you expand the team.',
        highlightHook: 'design system foundations & engineering velocity',
        wordCount: 49,
      },
      product: {
        subject: 'Data visualization for DataOrbit’s upcoming Q2 launch',
        body: 'Hi Aditya, saw your upcoming real-time analytics release. I build performant React + D3 visualization dashboards that simplify complex financial flows. Open to a brief note on how I could help accelerate your dashboard rollout?',
        highlightHook: 'performant React + D3 visualization dashboards',
        wordCount: 39,
      },
    },
  },
  {
    id: 'opp-4',
    type: 'vacancy',
    title: 'SDE I – Frontend & Platform',
    company: 'Zendox Security',
    stage: 'Seed ($1.9M)',
    industry: 'Cloud Security & Compliance Infrastructure',
    location: 'Remote (India)',
    compensation: '₹7–10 LPA (Public ATS Range)',
    postedAgo: 'Published 3 days ago',
    tags: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', '0–2 YOE'],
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
      relevanceNote: 'Evaluates applicant technical profiles and frontend architecture tasks',
      pastCompany: 'ex-Cisco Platform',
      avatarInitials: 'KN',
      avatarColor: 'bg-emerald-600',
      isSample: true,
    },
    discoveryReason: 'Publicly advertised opening verified on company Lever ATS portal with active review rounds.',
    evidenceHeadline: 'Confirmed Public Vacancy on Lever ATS',
    evidencePoints: [
      {
        source: 'Lever ATS Careers Portal',
        text: 'Direct opening published on Lever for SDE I Frontend (0–2 YOE bracket).',
        date: 'Verified Nov 24, 2026',
      },
      {
        source: 'Product Changelog v1.4',
        text: 'SOC-2 compliance audit dashboard module currently in active production development.',
        date: 'Released Nov 19, 2026',
      },
      {
        source: 'Engineering Team Profile',
        text: 'Remote-first engineering team operating with async communication workflows.',
        date: 'Updated Nov 10, 2026',
      },
    ],
    outreachVariations: {
      technical: {
        subject: 'SDE I Frontend application & secure web interface experience',
        body: 'Hi Kavita, I saw your fresh Lever opening for SDE I Frontend at Zendox. I specialize in clean TypeScript architecture, state sanitization, and responsive interfaces. Having built administrative dashboards, I am eager to contribute to Zendox’s compliance monitoring workflows. Would love to share my portfolio.',
        highlightHook: 'TypeScript architecture & compliance workflows',
        wordCount: 47,
      },
      growth: {
        subject: 'Joining Zendox Security as SDE I Frontend',
        body: 'Hi Kavita, seeing Zendox expand its compliance security suite is inspiring. As an early-career engineer who thrives in remote async environments, I take pride in shipping tested, bulletproof UI code. I would love to submit my portfolio for the SDE I vacancy.',
        highlightHook: 'remote async culture & tested UI code',
        wordCount: 46,
      },
      product: {
        subject: 'Building security compliance dashboards at Zendox',
        body: 'Hi Kavita, I saw Zendox’s recent product changelog for the SOC-2 audit console. I enjoy translating complex compliance states into clear, accessible UI workflows in React and Tailwind. Would love to discuss how I can help your team ship faster.',
        highlightHook: 'accessible SOC-2 audit workflows & React',
        wordCount: 44,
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
  sidebarTab: 'outreach' | 'match';
  focusBadge: string;
}

const SIMULATION_STEPS: SimStep[] = [
  {
    id: 0,
    label: 'Filtering Bengaluru Hub',
    detail: 'Filtered by Bengaluru (Hybrid / Indiranagar)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: 'Bengaluru',
    outreachTone: 'technical',
    sidebarTab: 'outreach',
    focusBadge: 'Filtered: Bengaluru (Indiranagar)',
  },
  {
    id: 1,
    label: 'Inspecting PayMesh Technologies',
    detail: 'Inspecting PayMesh (96% Estimated Fit • Series A)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: 'Bengaluru',
    outreachTone: 'technical',
    sidebarTab: 'outreach',
    focusBadge: 'Selected: PayMesh Technologies',
  },
  {
    id: 2,
    label: 'Selecting Company Growth Angle',
    detail: 'Selected Company Growth angle (+28% Headcount)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: 'Bengaluru',
    outreachTone: 'growth',
    sidebarTab: 'outreach',
    focusBadge: 'Outreach Angle: Company Growth',
  },
  {
    id: 3,
    label: 'Bookmarking Opportunity',
    detail: 'Bookmarked PayMesh to pipeline (Saved: 1)',
    targetId: 'opp-1',
    tab: 'all',
    filterTag: null,
    outreachTone: 'growth',
    sidebarTab: 'match',
    focusBadge: 'Bookmarked to Pipeline',
  },
  {
    id: 4,
    label: 'Exploring Hiring Signals',
    detail: 'Switched to Hiring Signals tab (Pre-Vacancy Activity)',
    targetId: 'opp-2',
    tab: 'signals',
    filterTag: null,
    outreachTone: 'technical',
    sidebarTab: 'match',
    focusBadge: 'Exploring: Hiring Signals',
  },
  {
    id: 5,
    label: 'Auditing KubeScale Evidence',
    detail: 'Auditing leadership appointment & telemetry monorepo',
    targetId: 'opp-2',
    tab: 'signals',
    filterTag: null,
    outreachTone: 'technical',
    sidebarTab: 'match',
    focusBadge: 'Auditing: Leadership & Repos',
  },
  {
    id: 6,
    label: 'Drafting Outreach to Tanya Malhotra',
    detail: 'Personalized draft citing telemetry console package',
    targetId: 'opp-2',
    tab: 'signals',
    filterTag: null,
    outreachTone: 'product',
    sidebarTab: 'outreach',
    focusBadge: 'Outreach Angle: Product Interest',
  },
  {
    id: 7,
    label: 'Filtering Confirmed Vacancies',
    detail: 'Inspecting Zendox Security (Lever ATS listing)',
    targetId: 'opp-4',
    tab: 'jobs',
    filterTag: null,
    outreachTone: 'technical',
    sidebarTab: 'outreach',
    focusBadge: 'Confirmed Vacancy: Lever ATS',
  },
];

// Helper to render authentic startup brand logo
const CompanyLogo: React.FC<{ companyId: string }> = ({ companyId }) => {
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
  const [sidebarTab, setSidebarTab] = useState<'outreach' | 'match'>('outreach');
  const [savedIds, setSavedIds] = useState<string[]>(['opp-1']);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [copiedSubject, setCopiedSubject] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [mobileView, setMobileView] = useState<'feed' | 'inspector'>('feed');

  // Live Simulation / Walkthrough Effect State
  const [isLiveSimulating, setIsLiveSimulating] = useState(true);
  const [simStepIndex, setSimStepIndex] = useState(0);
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
    }, 4400);

    return () => window.clearInterval(interval);
  }, [isLiveSimulating]);

  // Handle user manual interaction: politely pauses simulation so user has full control
  const handleUserInteraction = () => {
    if (isLiveSimulating) {
      setIsLiveSimulating(false);

      if (autoResumeTimeoutRef.current) {
        window.clearTimeout(autoResumeTimeoutRef.current);
      }

      autoResumeTimeoutRef.current = window.setTimeout(() => {
        // Keeps user in manual control without intrusive popup banners
      }, 9000);
    }
  };

  const toggleSimulation = () => {
    setIsLiveSimulating((prev) => !prev);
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
          item.industry.toLowerCase().includes(q) ||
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

  const handleCopyEmailDraft = () => {
    handleUserInteraction();
    if (!selectedItem) return;
    const fullDraft = `Subject: ${activeVariation.subject}\n\n${activeVariation.body}`;
    navigator.clipboard?.writeText(fullDraft);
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
    setTimeout(() => setIsRegenerating(false), 220);
  };

  const quickFilterOptions = [
    { label: 'Bengaluru', value: 'Bengaluru' },
    { label: 'Remote', value: 'Remote' },
    { label: 'Seed / Series A', value: 'Series' },
    { label: 'React / TypeScript', value: 'React' },
  ];

  const currentStep = SIMULATION_STEPS[simStepIndex];

  return (
    <div className="w-full rounded-2xl border border-brand-border bg-white shadow-2xl shadow-black/8 overflow-hidden text-left font-sans text-brand-text">
      {/* =========================================================================
          1. HEADER & DISCOVERY NAVIGATION
      ========================================================================== */}
      <div className="bg-[#171B35] text-white px-3 sm:px-4 py-2.5 sm:py-3 flex flex-wrap items-center justify-between border-b border-white/10 select-none gap-2">
        {/* Left: Window Controls, Earlynix Brand & Label */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="flex space-x-1.5 items-center">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/90 hover:opacity-100 cursor-pointer" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/90 hover:opacity-100 cursor-pointer" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/90 hover:opacity-100 cursor-pointer" />
          </div>

          <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />

          {/* Brand & Preview Label */}
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <span className="font-heading font-extrabold text-xs sm:text-sm tracking-tight text-white flex items-center gap-1.5">
              <span>Earlynix</span>
            </span>
            <span className="text-gray-400 text-xs hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-medium text-brand-tangerine bg-white/10 px-2 sm:px-2.5 py-0.5 rounded-full border border-white/10">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-tangerine animate-pulse" />
              <span className="hidden sm:inline">Interactive Product Preview</span>
              <span className="sm:hidden">Preview</span>
            </span>
          </div>
        </div>

        {/* Right: Walkthrough Status & Saved Filter Button */}
        <div className="flex items-center space-x-2 text-xs ml-auto sm:ml-0">
          {/* Status Bar */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/5 hover:bg-white/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full border border-white/10 transition-colors">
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

            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono">
              <span className="text-gray-200 truncate max-w-[120px] sm:max-w-[280px] md:max-w-xs">
                {isLiveSimulating
                  ? currentStep.detail
                  : 'Interactive mode'}
              </span>
            </div>

            {/* Play/Pause Motion Toggle */}
            <button
              type="button"
              onClick={toggleSimulation}
              className="ml-0.5 sm:ml-1 p-0.5 sm:p-1 rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title={isLiveSimulating ? 'Pause automated walkthrough' : 'Resume live walkthrough'}
              aria-label={isLiveSimulating ? 'Pause automated walkthrough' : 'Resume live walkthrough'}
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
            className={`flex items-center space-x-1 sm:space-x-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg border transition-all text-[10.5px] sm:text-[11px] font-medium cursor-pointer ${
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

      {/* =========================================================================
          2. COMMAND BAR, TABS & FILTERS
      ========================================================================== */}
      <div className="p-3 sm:p-4 border-b border-brand-border bg-[#F8F7F3] space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search Input with Exact Prompt Placeholder */}
          <div className="relative flex-1 max-w-lg">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-brand-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                handleUserInteraction();
                setSearchQuery(e.target.value);
              }}
              placeholder="Search companies, roles, technologies or locations..."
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

          {/* Discovery Navigation Tabs: All Opportunities, Confirmed Jobs, Hiring Signals */}
          <div className="flex items-center space-x-1 bg-white p-1 rounded-xl border border-brand-border text-xs self-start md:self-auto shadow-subtle overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => {
                handleUserInteraction();
                setActiveTab('all');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              All Opportunities
            </button>
            <button
              type="button"
              onClick={() => {
                handleUserInteraction();
                setActiveTab('jobs');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'jobs'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              Confirmed Jobs
            </button>
            <button
              type="button"
              onClick={() => {
                handleUserInteraction();
                setActiveTab('signals');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'signals'
                  ? 'bg-gradient-to-r from-[#171B35] to-[#282E55] text-white shadow-sm'
                  : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
              }`}
            >
              Hiring Signals
            </button>
          </div>
        </div>

        {/* Quick Filter Tag Pills */}
        <div className="flex items-center gap-1.5 text-xs text-brand-text-muted overflow-x-auto no-scrollbar max-w-full py-0.5 sm:flex-wrap">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-brand-midnight mr-1 shrink-0">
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
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all whitespace-nowrap cursor-pointer shrink-0 ${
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
              className="text-[11px] text-[#F47A38] font-semibold hover:underline ml-1 whitespace-nowrap cursor-pointer shrink-0"
            >
              Clear filters
            </button>
          )}

          <div className="ml-auto text-[11px] font-mono text-brand-text-muted hidden md:flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Target profile: SDE I / Frontend (0–2 YOE)</span>
          </div>
        </div>
      </div>

      {/* Mobile Screen View Switcher: Feed vs Inspector */}
      <div className="lg:hidden p-2 sm:p-2.5 bg-[#F8F7F3] border-b border-brand-border sticky top-0 z-20 shadow-xs">
        <div className="grid grid-cols-2 p-1 rounded-xl bg-white border border-brand-border text-xs gap-1 shadow-2xs">
          <button
            type="button"
            onClick={() => setMobileView('feed')}
            className={`py-2 px-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              mobileView === 'feed'
                ? 'bg-[#171B35] text-white shadow-xs'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-gray-50'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>Opportunities ({filteredList.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileView('inspector')}
            className={`py-2 px-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer truncate ${
              mobileView === 'inspector'
                ? 'bg-gradient-to-r from-[#EA5A18] to-[#F47A38] text-white shadow-xs'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-gray-50'
            }`}
          >
            <Send className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Outreach: {selectedItem.company}</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          3. MAIN TWO-COLUMN WORKSPACE: OPPORTUNITY FEED + INSPECTOR
      ========================================================================== */}
      <div className="p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Opportunity Feed Cards (7 cols) */}
        <div className={`lg:col-span-7 space-y-3 ${mobileView === 'inspector' ? 'hidden lg:block' : 'block'}`}>
          {/* Feed Header with Exact Prompt Heading */}
          <div className="flex items-center justify-between text-xs text-brand-text-muted pb-0.5 px-1">
            <div className="flex items-center gap-2">
              <h3 className="font-heading font-bold text-sm text-brand-midnight">
                Opportunities worth exploring
              </h3>
              <span className="text-[11px] font-mono text-brand-text-muted bg-[#F8F7F3] px-2 py-0.5 rounded-full border border-brand-border">
                {filteredList.length} discovered
              </span>
            </div>
            <span className="text-[11px] font-mono text-gray-500 hidden sm:inline">
              Sorted by profile relevance
            </span>
          </div>

          {filteredList.length === 0 ? (
            <div className="p-8 text-center rounded-xl border border-dashed border-brand-border bg-[#F8F7F3] space-y-2">
              <p className="text-xs font-semibold text-brand-midnight">
                No matching opportunities found
              </p>
              <p className="text-[11px] text-brand-text-muted">
                Try clearing your search query or selecting &quot;All Opportunities&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleUserInteraction();
                  setSearchQuery('');
                  setActiveFilterTag(null);
                  setActiveTab('all');
                }}
                className="text-xs font-bold text-[#F47A38] hover:underline pt-1 cursor-pointer"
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
                    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                      setMobileView('inspector');
                    }
                  }}
                  className={`group relative rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-l-4 border-l-[#F47A38] bg-white ring-1 ring-[#F47A38]/30 shadow-md'
                      : 'border-brand-border bg-white hover:border-gray-300 hover:shadow-subtle'
                  }`}
                >
                  {/* Walkthrough Focus Tag */}
                  {isLiveSimulating && isSelected && (
                    <div className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-[#171B35] text-white text-[10px] font-mono font-bold shadow-md border border-white/20 flex items-center gap-1.5 animate-bounce z-10 select-none">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{currentStep.focusBadge}</span>
                    </div>
                  )}

                  {/* Header Row: Company Logo, Role Title, Distinct Classification Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3 min-w-0">
                      <CompanyLogo companyId={opp.id} />

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className="text-sm font-bold text-brand-midnight group-hover:text-[#EA5A18] transition-colors font-heading truncate">
                            {opp.title}
                          </h4>

                          {/* Distinct Opportunity Classification Badges */}
                          {opp.type === 'vacancy' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-300/80 whitespace-nowrap">
                              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                              <span>Confirmed Vacancy</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-amber-50 text-amber-900 border border-amber-300/80 whitespace-nowrap">
                              <Radio className="h-3 w-3 text-amber-600 animate-pulse" />
                              <span>Hiring Signal</span>
                            </span>
                          )}
                        </div>

                        {/* Company, Stage, Industry, Location */}
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-brand-text-muted mt-1">
                          <span className="font-semibold text-brand-midnight">
                            {opp.company}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1 text-[11px]">
                            <Briefcase className="h-3 w-3 text-gray-400" />
                            {opp.industry}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1 text-[11px]">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            {opp.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Bookmark Toggle */}
                    <button
                      type="button"
                      onClick={(e) => toggleSave(opp.id, e)}
                      className={`p-1.5 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                        isSaved
                          ? 'bg-[#FDF2EC] border-[#F47A38]/40 text-[#F47A38]'
                          : 'border-brand-border text-gray-400 hover:text-brand-midnight hover:bg-[#F8F7F3]'
                      }`}
                      title={isSaved ? 'Remove from saved pipeline' : 'Save opportunity'}
                      aria-label={isSaved ? 'Remove from saved pipeline' : 'Save opportunity'}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Why it appeared in discovery feed (Concise & Understandable) */}
                  <div
                    className={`mt-3 p-2.5 rounded-lg border text-xs flex items-start space-x-2.5 ${
                      opp.type === 'vacancy'
                        ? 'bg-emerald-50/70 border-emerald-200/80 text-emerald-950'
                        : 'bg-amber-50/80 border-amber-200/80 text-amber-950'
                    }`}
                  >
                    <div className="shrink-0 mt-0.5">
                      {opp.type === 'vacancy' ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                      ) : (
                        <Radio className="h-3.5 w-3.5 text-amber-700" />
                      )}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[11px] uppercase tracking-wider font-mono">
                          {opp.type === 'vacancy' ? 'Verified Job Listing' : 'Observable Signal Evidence'}
                        </span>
                        <span className="text-[10px] font-mono text-gray-500 shrink-0">
                          {opp.evidencePoints[0].date}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-gray-800 leading-snug">
                        {opp.discoveryReason}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: Tech Stack Tags & Estimated Profile Fit */}
                  <div className="mt-3 pt-2.5 border-t border-brand-border/70 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {opp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-[#F8F7F3] text-gray-700 text-[10px] font-mono border border-brand-border/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2.5 shrink-0">
                      <span className="text-xs font-semibold text-brand-midnight font-mono">
                        {opp.compensation}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 text-[11px] font-mono font-bold whitespace-nowrap">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                        <span>{opp.matchScore}% Estimated Fit</span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Tap Cue */}
                  <div className="lg:hidden mt-2.5 pt-2 border-t border-brand-border/60 flex items-center justify-between text-[11px] font-bold text-[#EA5A18]">
                    <span className="flex items-center gap-1">
                      <Send className="h-3 w-3" />
                      Tap to view tailored outreach &amp; fit
                    </span>
                    <span className="flex items-center gap-0.5 text-brand-midnight">
                      View →
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT COLUMN: AI Copilot & Match Intelligence (5 cols) */}
        <div className={`lg:col-span-5 space-y-4 lg:sticky lg:top-4 ${mobileView === 'feed' ? 'hidden lg:block' : 'block'}`}>
          {/* Mobile Back Button */}
          <div className="lg:hidden pb-1">
            <button
              type="button"
              onClick={() => setMobileView('feed')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-midnight hover:text-[#EA5A18] bg-[#F8F7F3] px-3.5 py-2.5 rounded-xl border border-brand-border transition-colors cursor-pointer w-full justify-center shadow-xs"
            >
              <span>← Back to all {filteredList.length} opportunities</span>
            </button>
          </div>
          {/* Main Inspection Card */}
          <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 shadow-card text-left space-y-4">
            {/* Header: Company & Opportunity Title with Estimated Fit Score */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-brand-border">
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

              {/* Estimated Profile-Fit Score Gauge */}
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-emerald-50/90 border border-emerald-200 shrink-0 shadow-2xs">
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
                    {selectedItem.matchScore}% Fit
                  </span>
                  <span className="text-[9px] font-mono text-emerald-700 font-semibold uppercase tracking-wider">
                    Estimated
                  </span>
                </div>
              </div>
            </div>

            {/* Segmented Control: Personalized Outreach vs Why this opportunity matches you */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F8F7F3] border border-brand-border text-xs gap-1">
              <button
                type="button"
                onClick={() => {
                  handleUserInteraction();
                  setSidebarTab('outreach');
                }}
                className={`py-2 px-2 sm:px-2.5 rounded-lg font-semibold text-[11px] sm:text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer min-w-0 ${
                  sidebarTab === 'outreach'
                    ? 'bg-[#171B35] text-white shadow-xs'
                    : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white/50'
                }`}
              >
                <Send className="h-3.5 w-3.5 text-[#F47A38] shrink-0" />
                <span className="font-heading font-bold truncate">Personalized Outreach</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  handleUserInteraction();
                  setSidebarTab('match');
                }}
                className={`py-2 px-2 sm:px-2.5 rounded-lg font-semibold text-[11px] sm:text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer min-w-0 ${
                  sidebarTab === 'match'
                    ? 'bg-[#171B35] text-white shadow-xs'
                    : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white/50'
                }`}
              >
                <Info className="h-3.5 w-3.5 shrink-0" />
                <span className="font-heading font-bold truncate">
                  Why It Matches You
                </span>
              </button>
            </div>

            {/* =========================================================================
                TAB 1: PERSONALIZED OUTREACH PANEL
            ========================================================================== */}
            {sidebarTab === 'outreach' && (
              <div className="space-y-3.5 animate-fadeIn">
                {/* Heading */}
                <div className="flex items-center justify-between pb-0.5">
                  <h4 className="text-xs font-bold font-heading text-brand-midnight flex items-center gap-1.5">
                    <Send className="h-3.5 w-3.5 text-[#F47A38]" />
                    <span>Personalized Outreach</span>
                  </h4>
                  <span className="text-[10px] font-mono text-brand-text-muted">
                    Tailored for {selectedItem.contact.name}
                  </span>
                </div>

                {/* Suggested Contact Card with Clear Role & Relevance */}
                <div className="rounded-xl bg-[#F8F7F3] p-3 border border-brand-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <div className="h-8 w-8 rounded-full bg-[#171B35] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                        {selectedItem.contact.avatarInitials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h5 className="text-xs font-bold text-brand-midnight truncate">
                            {selectedItem.contact.name}
                          </h5>
                          <span className="text-[9.5px] text-gray-600 bg-white px-1.5 py-0.2 rounded border border-brand-border font-mono whitespace-nowrap">
                            Suggested Contact
                          </span>
                        </div>
                        <p className="text-[11px] text-brand-text-muted truncate">
                          {selectedItem.contact.role} ({selectedItem.contact.pastCompany})
                        </p>
                      </div>
                    </div>

                    <a
                      href="#founding-50"
                      className="p-1.5 rounded-lg text-brand-text-muted hover:text-brand-midnight border border-brand-border bg-white hover:bg-[#FAF9F6] transition-colors shrink-0 text-xs font-medium flex items-center gap-1"
                      title="View contact profile source"
                    >
                      <span className="text-[10px] hidden sm:inline">Profile</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <div className="text-[11px] text-gray-700 bg-white/70 p-2 rounded-lg border border-brand-border/60">
                    <strong className="text-brand-midnight">Why this person:</strong> {selectedItem.contact.relevanceNote}
                  </div>
                </div>

                {/* Outreach Angle Tabs: Technical, Company Growth, Product Interest */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[10.5px] font-mono uppercase tracking-wider text-brand-text-muted font-bold">
                      Outreach Angle:
                    </label>
                    <button
                      type="button"
                      onClick={() => handleToneChange(outreachTone)}
                      className="text-[10px] text-[#F47A38] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className={`h-2.5 w-2.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                      <span>Refresh Angle</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1 bg-[#F8F7F3] p-1 rounded-xl border border-brand-border text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={() => handleToneChange('technical')}
                      className={`py-1.5 px-1.5 rounded-lg transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                        outreachTone === 'technical'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold border border-brand-border'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <span>Technical</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToneChange('growth')}
                      className={`py-1.5 px-1.5 rounded-lg transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                        outreachTone === 'growth'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold border border-brand-border'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <span>Company Growth</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToneChange('product')}
                      className={`py-1.5 px-1.5 rounded-lg transition-all inline-flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer ${
                        outreachTone === 'product'
                          ? 'bg-white text-brand-midnight shadow-xs font-bold border border-brand-border'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      <span>Product Interest</span>
                    </button>
                  </div>
                </div>

                {/* Suggested Email Subject Line with Copy Action */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted font-semibold">
                      Suggested Subject Line
                    </label>
                    <button
                      type="button"
                      onClick={handleCopySubject}
                      className="text-[10.5px] text-brand-text-muted hover:text-brand-midnight font-mono flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedSubject ? (
                        <span className="text-emerald-700 font-bold">✓ Copied</span>
                      ) : (
                        <span>Copy Subject</span>
                      )}
                    </button>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8F7F3] border border-brand-border text-xs font-semibold text-brand-midnight select-all">
                    {activeVariation.subject}
                  </div>
                </div>

                {/* Short Personalized Email Draft */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted font-semibold">
                      Short Personalized Email Draft
                    </label>
                    <span className="text-[10px] text-brand-text-muted font-mono">
                      ~{activeVariation.wordCount} words • Direct &amp; Specific
                    </span>
                  </div>
                  <div
                    className={`p-3.5 rounded-xl bg-white border border-brand-border text-xs text-brand-text leading-relaxed font-sans shadow-subtle transition-opacity duration-200 select-all ${
                      isRegenerating ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    {activeVariation.body}
                  </div>
                </div>

                {/* Signal Hook Explanation */}
                <div className="rounded-xl bg-[#FDF2EC] p-2.5 border border-[#F47A38]/30 text-[11px] text-brand-midnight flex items-start gap-2">
                  <Compass className="h-3.5 w-3.5 text-[#F47A38] shrink-0 mt-0.5" />
                  <span>
                    <strong>Context hook:</strong> Anchored on{' '}
                    <span className="font-semibold text-[#EA5A18]">
                      &quot;{activeVariation.highlightHook}&quot;
                    </span>
                    .
                  </span>
                </div>

                {/* Primary & Secondary Action Buttons */}
                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmailDraft}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#EA5A18] via-[#F47A38] to-[#FF8E43] hover:brightness-105 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#F47A38]/20 cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-white" />
                        <span>Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-white" />
                        <span>Copy Email Draft</span>
                      </>
                    )}
                  </button>

                  <a
                    href="#founding-50"
                    className="py-2.5 px-3.5 rounded-xl bg-white border border-brand-border hover:bg-[#F8F7F3] text-brand-midnight text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <span>View Contact</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gray-500" />
                  </a>
                </div>
              </div>
            )}

            {/* =========================================================================
                TAB 2: WHY THIS OPPORTUNITY MATCHES YOU
            ========================================================================== */}
            {sidebarTab === 'match' && (
              <div className="space-y-3.5 animate-fadeIn">
                <div className="flex items-center justify-between pb-0.5">
                  <h4 className="text-xs font-bold font-heading text-brand-midnight flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Why this opportunity matches you</span>
                  </h4>
                  <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                    Estimated Match: {selectedItem.matchScore}%
                  </span>
                </div>

                {/* Compatibility Breakdown Bars */}
                <div className="space-y-2.5 p-3 rounded-xl bg-[#F8F7F3] border border-brand-border text-xs">
                  <div>
                    <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                      <span className="font-medium text-brand-midnight">Matching Tech Stack (React, TypeScript)</span>
                      <span className="font-mono font-bold text-brand-midnight">
                        {selectedItem.matchBreakdown.stack}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#EA5A18] to-[#F47A38] h-1.5 rounded-full"
                        style={{ width: `${selectedItem.matchBreakdown.stack}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                      <span className="font-medium text-brand-midnight">Experience Compatibility (0–2 YOE)</span>
                      <span className="font-mono font-bold text-brand-midnight">
                        {selectedItem.matchBreakdown.experience}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-1.5 rounded-full"
                        style={{ width: `${selectedItem.matchBreakdown.experience}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                      <span className="font-medium text-brand-midnight">Location Compatibility ({selectedItem.location})</span>
                      <span className="font-mono font-bold text-brand-midnight">
                        {selectedItem.matchBreakdown.location}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-[#171B35] to-[#282E55] h-1.5 rounded-full"
                        style={{ width: `${selectedItem.matchBreakdown.location}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Company Intelligence & Verifiable Evidence */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted font-bold block">
                    Company Intelligence &amp; Verified Evidence
                  </span>

                  <div className="space-y-2">
                    {selectedItem.evidencePoints.map((pt, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-white border border-brand-border text-xs space-y-1 shadow-2xs"
                      >
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="font-mono font-bold text-brand-midnight flex items-center gap-1">
                            <Terminal className="h-3 w-3 text-[#EA5A18]" />
                            {pt.source}
                          </span>
                          <span className="font-mono text-gray-500 bg-[#F8F7F3] px-1.5 py-0.2 rounded border border-brand-border/60">
                            {pt.date}
                          </span>
                        </div>
                        <p className="text-gray-800 text-[11.5px] leading-relaxed">
                          {pt.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Available Hiring Contact */}
                <div className="p-3 rounded-xl bg-[#F8F7F3] border border-brand-border text-xs space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted font-bold flex items-center gap-1">
                    <UserCheck className="h-3 w-3 text-emerald-600" />
                    Available Hiring Contact
                  </span>
                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <p className="font-bold text-brand-midnight">{selectedItem.contact.name}</p>
                      <p className="text-[11px] text-brand-text-muted">{selectedItem.contact.role} • {selectedItem.contact.pastCompany}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarTab('outreach')}
                      className="px-2.5 py-1 rounded-lg bg-white border border-brand-border text-[11px] font-bold text-[#EA5A18] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                    >
                      Draft Message →
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Informational Assurance Pill */}
          <div className="rounded-xl border border-brand-border bg-[#F8F7F3] p-3 text-left text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-brand-midnight text-[11px]">
              <Info className="h-3.5 w-3.5 text-[#F47A38]" />
              <span>Developer-Centric Discovery</span>
            </div>
            <p className="text-[11px] text-brand-text-muted leading-relaxed">
              Earlynix pairs verified public job vacancies with pre-vacancy momentum signals so you can reach hiring leaders with thoughtful, tailored context before applicant pools fill up.
            </p>
          </div>
        </div>
      </div>

      {/* =========================================================================
          4. TRUST & DATA INTEGRITY FOOTER
      ========================================================================== */}
      <div className="bg-[#F8F7F3] border-t border-brand-border px-4 py-2.5 flex flex-wrap items-center justify-between text-[11px] text-brand-text-muted gap-2">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>
            <strong className="text-brand-midnight">Illustrative Product Preview:</strong> Fictional startup profiles demonstrate Earlynix workflows. Confirmed vacancies reflect public listings; hiring signals represent observable expansion activity.
          </span>
        </div>
        <div className="flex items-center space-x-3 text-[10px] font-mono text-gray-500">
          <span>Zero scraping of private records</span>
          <span>•</span>
          <span>Sample data for demonstration</span>
        </div>
      </div>
    </div>
  );
};
