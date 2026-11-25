import React, { useState, useMemo, useEffect, useRef } from 'react';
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
  Command,
  CornerDownLeft,
  X,
  ChevronDown,
  RefreshCw,
  Clock,
  Code2,
  Plus,
} from 'lucide-react';

export type OutreachTone = 'engineering' | 'founder' | 'concise';
export type PipelineStage = 'Discovered' | 'Researching' | 'Outreach Ready' | 'Contacted';

export interface SignalEvent {
  date: string;
  type: 'funding' | 'leadership' | 'repo' | 'ats' | 'growth';
  title: string;
  source: string;
  detail: string;
  evidencePayload?: Record<string, string | number>;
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
  preVacancyWindow?: string;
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

const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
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
        evidencePayload: {
          filing_ref: 'MCA-PAS-3-2026-8491',
          allotment_inr: '70,80,00,000',
          lead_investor: 'Peak XV Surge IX',
        },
      },
      {
        date: '10 Nov 2026',
        type: 'leadership',
        title: 'Rahul Sengupta joined as VP Engineering',
        source: 'Executive Leadership Announcement',
        detail: 'Previously Senior Director of Engineering at Swiggy leading high-volume consumer checkout.',
        evidencePayload: {
          previous_org: 'Swiggy Consumer Checkout',
          team_target: '30 engineers by Q2',
        },
      },
      {
        date: '18 Nov 2026',
        type: 'repo',
        title: 'Merchant Portal Migrated to Next.js 14 App Router',
        source: 'Public GitHub PR #841',
        detail: 'Core portal migrated to Turborepo with server components and optimistic checkout UI.',
        evidencePayload: {
          pr_id: 'PR #841 (Merged)',
          diff_stats: '+14,290 / -3,810 lines',
          frameworks: 'Next.js 14.2, TypeScript 5.4',
        },
      },
      {
        date: '23 Nov 2026',
        type: 'ats',
        title: 'Junior Frontend Vacancy Published on Greenhouse',
        source: 'Greenhouse ATS API #48201',
        detail: 'Direct opening opened for 0–2 YOE developers. Active initial interview reviews underway.',
        evidencePayload: {
          ats_provider: 'Greenhouse Direct API',
          req_id: 'GH-48201-FE-BLR',
          status: 'Open (Interviewing)',
        },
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
    preVacancyWindow: '~2–3 weeks before public vacancy',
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
        evidencePayload: {
          filing_ref: 'MCA-SEED-2026-PN49',
          stage: 'Seed Equity Allotment',
        },
      },
      {
        date: '08 Nov 2026',
        type: 'leadership',
        title: 'New Head of Engineering Appointed',
        source: 'Engineering Directory Updates',
        detail: 'Former Postman Engineering Lead appointed to oversee cloud agent and web console teams.',
        evidencePayload: {
          executive: 'Senior Postman Platform Lead',
          focus: 'Web telemetry client',
        },
      },
      {
        date: '19 Nov 2026',
        type: 'repo',
        title: '48 Commits to "kubescale-web-console"',
        source: 'Public GitHub Telemetry & Org PRs',
        detail: 'Rapid repository velocity integrating Go microservice agents with a new React + Tailwind portal.',
        evidencePayload: {
          repo_slug: 'kubescale/web-console',
          commits_7d: 48,
          dominant_language: 'TypeScript (72%)',
        },
      },
      {
        date: '24 Nov 2026',
        type: 'ats',
        title: 'Zero Public Job Listings Advertised Yet',
        source: 'Earlynix Pre-Vacancy Detector',
        detail: 'Estimated 2–3 week pre-crowd window before formal public recruitment cycles commence.',
        evidencePayload: {
          public_ats_scan: '0 postings detected',
          hiring_signal_index: '9.4 / 10',
        },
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
    preVacancyWindow: '~1–2 weeks before public vacancy',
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
        evidencePayload: {
          net_headcount_delta: '+14 engineers in 90d',
          growth_rate: '+100% year-on-year',
        },
      },
      {
        date: '05 Nov 2026',
        type: 'leadership',
        title: '3 Senior Data Engineers Hired from Walmart Tech',
        source: 'Engineering Mobility Graph',
        detail: 'Team transition indicates scaling enterprise data pipeline architecture.',
        evidencePayload: {
          talent_source: 'Walmart Global Tech India',
          domain: 'Real-time OLAP Streaming',
        },
      },
      {
        date: '20 Nov 2026',
        type: 'repo',
        title: 'Canvas & D3.js High-FPS Graphing Rollout',
        source: 'Developer Documentation Changelog',
        detail: 'Adoption of custom streaming graphs to display 10,000+ telemetry points at 60 FPS in browser.',
        evidencePayload: {
          rendering_target: 'WebGL / HTML5 Canvas',
          fps_benchmark: '60 FPS @ 10k nodes',
        },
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
        evidencePayload: {
          round: 'Seed Round ($1.8M)',
          lead: 'Surge Accelerator Cohort',
        },
      },
      {
        date: '24 Nov 2026',
        type: 'ats',
        title: 'SDE I Frontend Vacancy Published on Lever',
        source: 'Lever ATS Direct API #ZD-09',
        detail: 'Entry-level position opened with emphasis on type safety and component modularity in React.',
        evidencePayload: {
          req_id: 'LEV-ZD-09',
          open_seats: 2,
          yoe_range: '0–1 years',
        },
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

// Extra live signal for simulated streaming telemetry
const LIVE_SIMULATED_OPPORTUNITY: OpportunityItem = {
  id: 'opp-5',
  type: 'signal',
  title: 'Founding Infrastructure & UI Engineer',
  company: 'TensorStack AI',
  stage: 'Seed ($3.4M)',
  location: 'Bengaluru / Hybrid',
  compensation: 'INR 12–16 LPA + 0.5% Equity',
  postedAgo: 'Detected 45 seconds ago',
  preVacancyWindow: '~3–4 weeks before public listing',
  tags: ['React', 'TypeScript', 'WebGL', 'Go', 'AI Stealth'],
  matchScore: 97,
  matchBreakdown: {
    stack: 98,
    experience: 96,
    location: 95,
  },
  contact: {
    name: 'Vikramaditya Rao',
    role: 'Founder & CEO',
    pastCompany: 'ex-Google DeepMind, IIT-B',
    avatarInitials: 'VR',
  },
  evidenceHeadline: 'Stealth GPU Orchestration Engine (Pre-Launch)',
  timelineEvents: [
    {
      date: 'Just now',
      type: 'funding',
      title: 'Stealth Seed Round ($3.4M) Verified in RoC Filings',
      source: 'Ministry of Corporate Affairs Live Push',
      detail: 'Fresh equity allotment certificate issued for GPU inference virtualization engine.',
      evidencePayload: {
        filing_status: 'Certified PAS-3 Complete',
        valuation_usd: '$16M Post-Money',
        investors: 'Nexus Venture Partners & Operator Angels',
      },
    },
    {
      date: '2 hours ago',
      type: 'repo',
      title: 'Private Engine Core Scaffolded in Go & WebGL',
      source: 'GitHub Push Webhook #TS-291',
      detail: 'High commit frequency to canvas node orchestrator and React dashboard shell.',
      evidencePayload: {
        commits: '64 in last 48 hours',
        architecture: 'Micro-frontends + WebSockets',
      },
    },
    {
      date: '1 day ago',
      type: 'leadership',
      title: 'Founder Left DeepMind Research Lead Role',
      source: 'Executive Career Transition Ledger',
      detail: 'Former senior research scientist transitioned to full-time founder in Bengaluru.',
      evidencePayload: {
        prior_tenure: '4 years Google DeepMind',
      },
    },
  ],
  outreachDrafts: {
    engineering: {
      subject: 'Founding UI engineering at TensorStack & congrats on the seed round',
      body: 'Hi Vikramaditya, saw the corporate filing for TensorStack’s stealth seed round and your recent work on GPU node orchestration. As a frontend engineer with deep focus on React, TypeScript, and high-performance Canvas interfaces, I would love to connect early and learn about your founding frontend engineering needs.',
      highlightHook: 'stealth seed round & GPU node orchestration in React',
      wordCount: 54,
    },
    founder: {
      subject: 'Early engineering connection — TensorStack GPU engine',
      body: 'Hi Vikramaditya, congratulations on launching TensorStack after DeepMind! I build high-concurrency developer dashboards with React and TypeScript and would love to help you build the initial developer console from day one.',
      highlightHook: 'launching TensorStack after DeepMind & high-concurrency dashboards',
      wordCount: 42,
    },
    concise: {
      subject: 'Founding Engineer inquiry — Vikramaditya Rao',
      body: 'Hi Vikramaditya, congrats on the recent seed raise! I specialize in React and WebGL performance frontends. Would love to share my portfolio and connect for 5 minutes before your formal recruitment starts.',
      highlightHook: 'recent seed raise & React WebGL performance',
      wordCount: 36,
    },
  },
};

export const DashboardPreview: React.FC = () => {
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(INITIAL_OPPORTUNITIES);
  const [activeTab, setActiveTab] = useState<'all' | 'jobs' | 'signals'>('all');
  const [selectedId, setSelectedId] = useState<string>('opp-1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilterTag, setActiveFilterTag] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(['opp-2']);
  const [copiedDraft, setCopiedDraft] = useState<boolean>(false);
  const [sidebarTab, setSidebarTab] = useState<'copilot' | 'evidence' | 'match'>('copilot');
  const [selectedTone, setSelectedTone] = useState<OutreachTone>('engineering');
  const [pipelineState, setPipelineState] = useState<Record<string, PipelineStage>>({
    'opp-1': 'Outreach Ready',
    'opp-2': 'Discovered',
    'opp-3': 'Researching',
    'opp-4': 'Contacted',
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeNavView, setActiveNavView] = useState<'stream' | 'signals' | 'vacancies' | 'pipeline'>('stream');
  const [layoutMode, setLayoutMode] = useState<'split' | 'kanban'>('split');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [paletteQuery, setPaletteQuery] = useState<string>('');
  const [expandedTimelineIndex, setExpandedTimelineIndex] = useState<number | null>(null);
  const [editableBody, setEditableBody] = useState<string>('');
  const [isPolishingDraft, setIsPolishingDraft] = useState<boolean>(false);
  const [simulatedPulseCount, setSimulatedPulseCount] = useState<number>(0);
  const [commandPaletteIndex, setCommandPaletteIndex] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync draft text when selected item or tone changes
  useEffect(() => {
    const opp = opportunities.find((o) => o.id === selectedId) || opportunities[0];
    if (opp) {
      setEditableBody(opp.outreachDrafts[selectedTone].body);
      setExpandedTimelineIndex(null);
    }
  }, [selectedId, selectedTone, opportunities]);

  // Filter logic
  const filteredList = useMemo(() => {
    return opportunities.filter((item) => {
      // Navigation view filter
      if (activeNavView === 'signals' && item.type !== 'signal') return false;
      if (activeNavView === 'vacancies' && item.type !== 'vacancy') return false;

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
  }, [opportunities, activeTab, activeFilterTag, searchQuery, activeNavView, savedIds]);

  // Selected item reference
  const selectedItem = useMemo(() => {
    return (
      opportunities.find((item) => item.id === selectedId) ||
      filteredList[0] ||
      opportunities[0]
    );
  }, [selectedId, filteredList, opportunities]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const toggleSave = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setSavedIds((prev) => {
      const isAlreadySaved = prev.includes(id);
      const updated = isAlreadySaved ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(isAlreadySaved ? 'Removed from saved opportunities' : 'Saved to personal opportunity ledger');
      return updated;
    });
  };

  const handleCopy = () => {
    if (!selectedItem) return;
    const currentDraft = selectedItem.outreachDrafts[selectedTone];
    const fullMessage = `Subject: ${currentDraft.subject}\n\n${editableBody || currentDraft.body}`;
    navigator.clipboard?.writeText(fullMessage);
    setCopiedDraft(true);
    showToast('Personalized outreach message copied to clipboard!');
    setTimeout(() => setCopiedDraft(false), 2200);
  };

  const handleMoveToPipeline = (status: PipelineStage, id?: string) => {
    const targetId = id || selectedItem.id;
    const item = opportunities.find((o) => o.id === targetId);
    setPipelineState((prev) => ({
      ...prev,
      [targetId]: status,
    }));
    showToast(`Updated "${item?.company || 'Opportunity'}" to "${status}"`);
  };

  // Simulate AI polishing of outreach pitch
  const handlePolishDraft = () => {
    setIsPolishingDraft(true);
    setTimeout(() => {
      setIsPolishingDraft(false);
      setEditableBody((prev) => {
        return (
          prev +
          ` I have also built an interactive demo of this flow running on GitHub Pages (github.com/my-profile/demo)—would be glad to share the code.`
        );
      });
      showToast('Polished draft with live portfolio demo link!');
    }, 450);
  };

  // Insert variable tokens into message draft
  const handleInsertToken = (token: string) => {
    setEditableBody((prev) => `${prev} ${token}`);
    showToast(`Inserted variable: ${token}`);
  };

  // Simulate incoming live telemetry stream event
  const handleSimulateLiveTelemetry = () => {
    if (opportunities.some((o) => o.id === 'opp-5')) {
      showToast('Live stream is up to date (5/5 signals synced).');
      return;
    }
    setOpportunities((prev) => [LIVE_SIMULATED_OPPORTUNITY, ...prev]);
    setSelectedId('opp-5');
    setSimulatedPulseCount((c) => c + 1);
    setPipelineState((prev) => ({ ...prev, 'opp-5': 'Discovered' }));
    showToast('⚡ New Signal: TensorStack AI stealth seed round verified in RoC filings!');
  };

  // Global Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle Command Palette with Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      // If Command Palette is open, handle Esc
      if (isCommandPaletteOpen) {
        if (e.key === 'Escape') {
          setIsCommandPaletteOpen(false);
        }
        return;
      }

      // Skip shortcuts if user is typing inside an input or textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        if (e.key === 'Escape') {
          target.blur();
          setSearchQuery('');
        }
        return;
      }

      // Arrow navigation across opportunities
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const currentIndex = filteredList.findIndex((item) => item.id === selectedId);
        if (currentIndex < filteredList.length - 1) {
          setSelectedId(filteredList[currentIndex + 1].id);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const currentIndex = filteredList.findIndex((item) => item.id === selectedId);
        if (currentIndex > 0) {
          setSelectedId(filteredList[currentIndex - 1].id);
        }
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        handleCopy();
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        if (selectedItem) toggleSave(selectedItem.id);
      } else if (e.key === '1') {
        setSidebarTab('copilot');
      } else if (e.key === '2') {
        setSidebarTab('evidence');
      } else if (e.key === '3') {
        setSidebarTab('match');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, filteredList, selectedId, selectedItem]);

  const quickFilterOptions = [
    { label: 'Bengaluru', value: 'Bengaluru' },
    { label: 'Remote', value: 'Remote' },
    { label: 'Seed / Series A', value: 'Series' },
    { label: 'React 18', value: 'React' },
  ];

  // Command Palette Items
  const paletteActions = useMemo(() => {
    const list = [
      {
        id: 'action-pulse',
        title: '⚡ Simulate Live Telemetry Stream Event',
        subtitle: 'Inject freshly verified stealth signal into discovery stream',
        handler: () => {
          handleSimulateLiveTelemetry();
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'action-kanban',
        title: 'Switch to Kanban Pipeline View',
        subtitle: 'View opportunities organized by stage (Discovered, Researching, Ready, Contacted)',
        handler: () => {
          setLayoutMode('kanban');
          setActiveNavView('pipeline');
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'action-split',
        title: 'Switch to Opportunity Feed View',
        subtitle: 'Classic split list feed with real-time inspector drawer',
        handler: () => {
          setLayoutMode('split');
          setActiveNavView('stream');
          setIsCommandPaletteOpen(false);
        },
      },
      {
        id: 'action-copy',
        title: `Copy Outreach Pitch for ${selectedItem.company}`,
        subtitle: `Copies tailored ${selectedTone} draft to clipboard`,
        handler: () => {
          handleCopy();
          setIsCommandPaletteOpen(false);
        },
      },
      ...opportunities.map((opp) => ({
        id: `opp-jump-${opp.id}`,
        title: `Jump to ${opp.company} (${opp.type === 'vacancy' ? 'Vacancy' : 'Hiring Signal'})`,
        subtitle: `${opp.title} • ${opp.compensation} • ${opp.location}`,
        handler: () => {
          setSelectedId(opp.id);
          setIsCommandPaletteOpen(false);
        },
      })),
    ];

    if (!paletteQuery.trim()) return list;
    const q = paletteQuery.toLowerCase();
    return list.filter(
      (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }, [opportunities, selectedItem, selectedTone, paletteQuery]);

  const currentDraft = selectedItem.outreachDrafts[selectedTone];
  const draftWordCount = editableBody ? editableBody.trim().split(/\s+/).length : currentDraft.wordCount;

  // Group items by pipeline stage for Kanban View
  const kanbanColumns: { stage: PipelineStage; label: string; count: number; color: string }[] = [
    { stage: 'Discovered', label: 'Discovered Signals', count: 0, color: 'border-amber-400' },
    { stage: 'Researching', label: 'Researching & Signals', count: 0, color: 'border-blue-500' },
    { stage: 'Outreach Ready', label: 'Outreach Ready', count: 0, color: 'border-[#F47A38]' },
    { stage: 'Contacted', label: 'Contacted / In Progress', count: 0, color: 'border-emerald-500' },
  ];

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl border border-brand-border bg-white shadow-card-hover overflow-hidden text-left font-sans text-brand-text relative transition-all"
    >
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-50 bg-[#171B35] text-white px-4 py-2 rounded-full text-xs font-medium shadow-popover flex items-center gap-2 border border-white/20 animate-fadeIn">
          <CheckCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          COMMAND PALETTE MODAL (⌘K / Ctrl+K)
      ========================================================================== */}
      {isCommandPaletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-20 p-4 animate-fadeIn"
          onClick={() => setIsCommandPaletteOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[#171B35] text-white rounded-xl shadow-popover border border-white/20 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Box */}
            <div className="p-3 border-b border-white/10 flex items-center gap-2.5">
              <Command className="h-4 w-4 text-[#F47A38] shrink-0" />
              <input
                autoFocus
                type="text"
                value={paletteQuery}
                onChange={(e) => {
                  setPaletteQuery(e.target.value);
                  setCommandPaletteIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setCommandPaletteIndex((prev) => Math.min(prev + 1, paletteActions.length - 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setCommandPaletteIndex((prev) => Math.max(prev - 1, 0));
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (paletteActions[commandPaletteIndex]) {
                      paletteActions[commandPaletteIndex].handler();
                    }
                  }
                }}
                placeholder="Type a command or search startup, role, or action..."
                className="w-full bg-transparent text-sm text-white placeholder-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsCommandPaletteOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Action Results List */}
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {paletteActions.length === 0 ? (
                <div className="p-4 text-center text-xs text-gray-400">
                  No commands matching &quot;{paletteQuery}&quot;
                </div>
              ) : (
                paletteActions.map((action, idx) => {
                  const isSelected = idx === commandPaletteIndex;
                  return (
                    <div
                      key={action.id}
                      onClick={action.handler}
                      onMouseEnter={() => setCommandPaletteIndex(idx)}
                      className={`p-2.5 rounded-lg text-left cursor-pointer transition-colors flex items-center justify-between ${
                        isSelected ? 'bg-white/15 text-white' : 'hover:bg-white/10 text-gray-200'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-semibold">{action.title}</div>
                        <div className="text-[11px] text-gray-400">{action.subtitle}</div>
                      </div>
                      <CornerDownLeft className="h-3 w-3 text-gray-500 shrink-0 ml-2" />
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Shortcut Bar */}
            <div className="px-3 py-2 bg-[#111428] border-t border-white/10 text-[10px] text-gray-400 flex items-center justify-between font-mono">
              <span>↑ ↓ to navigate • ↵ to select</span>
              <span>esc to close</span>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          1. APPLICATION CHROME / WINDOW HEADER WITH WORKSPACE PILLS & TELEMETRY
      ========================================================================== */}
      <div className="bg-[#171B35] text-white px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between border-b border-white/10 select-none gap-2">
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
            <span className="text-gray-200 hidden sm:inline">India Tech Discovery</span>
            <span className="text-gray-500 font-mono hidden sm:inline">/</span>
            <span className="text-[#F47A38] font-mono text-[11px] font-semibold bg-[#222744] px-1.5 py-0.5 rounded border border-[#F47A38]/30">
              v1.0-workspace
            </span>
          </div>
        </div>

        {/* Right: Live Telemetry Indicator, Pulse Simulator, View Toggle & Command Palette Badge */}
        <div className="flex items-center space-x-2 text-xs">
          {/* Live Telemetry Pulse Button */}
          <button
            type="button"
            onClick={handleSimulateLiveTelemetry}
            title="Click to simulate live incoming telemetry signal"
            className="flex items-center space-x-1.5 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-full border border-white/10 transition-colors group cursor-pointer"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gray-300 text-[11px] font-medium hidden sm:inline group-hover:text-white">
              Telemetry Feed {simulatedPulseCount > 0 ? `(+${simulatedPulseCount} live)` : '(Updated 4m ago)'}
            </span>
            <RefreshCw className="h-3 w-3 text-gray-400 group-hover:text-[#F47A38] transition-transform group-hover:rotate-180" />
          </button>

          {/* View Mode Toggle: Split List vs Kanban Board */}
          <div className="flex items-center bg-[#111428] rounded-lg p-0.5 border border-white/10 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setLayoutMode('split');
                if (activeNavView === 'pipeline') setActiveNavView('stream');
              }}
              className={`px-2 py-0.5 rounded font-medium transition-colors ${
                layoutMode === 'split' ? 'bg-[#222744] text-[#F47A38]' : 'text-gray-400 hover:text-white'
              }`}
              title="Feed List View"
            >
              Feed
            </button>
            <button
              type="button"
              onClick={() => {
                setLayoutMode('kanban');
                setActiveNavView('pipeline');
              }}
              className={`px-2 py-0.5 rounded font-medium transition-colors ${
                layoutMode === 'kanban' ? 'bg-[#222744] text-[#F47A38]' : 'text-gray-400 hover:text-white'
              }`}
              title="Kanban Board View"
            >
              Pipeline
            </button>
          </div>

          {/* Quick Saved Counter */}
          <button
            type="button"
            onClick={() => setActiveFilterTag(activeFilterTag === 'saved' ? null : 'saved')}
            className={`flex items-center space-x-1 px-2 py-1 rounded border text-[11px] font-medium transition-colors ${
              activeFilterTag === 'saved'
                ? 'bg-[#F47A38] text-white border-[#F47A38]'
                : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${savedIds.length > 0 ? 'text-[#F47A38] fill-[#F47A38]' : ''}`} />
            <span className="hidden sm:inline">Saved ({savedIds.length})</span>
          </button>

          {/* Interactive Command Palette Trigger Pill */}
          <button
            type="button"
            onClick={() => setIsCommandPaletteOpen(true)}
            className="flex items-center gap-1 bg-[#222744] hover:bg-[#2c3258] text-[#F47A38] text-[10px] font-semibold px-2 py-1 rounded border border-[#F47A38]/30 transition-colors shadow-subtle cursor-pointer"
            title="Press ⌘K to open Command Palette"
          >
            <Command className="h-3 w-3" />
            <span className="hidden md:inline">⌘K Palette</span>
          </button>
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
                setLayoutMode('split');
              }}
              title="Live Stream (All Opportunities)"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'stream' && layoutMode === 'split'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Radio className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                All Stream ({opportunities.length})
              </span>
            </button>

            {/* Nav 2: Pre-Vacancy Signals */}
            <button
              type="button"
              onClick={() => {
                setActiveNavView('signals');
                setActiveTab('signals');
                setLayoutMode('split');
              }}
              title="Signals Hub (Pre-Vacancy Momentum)"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'signals' && layoutMode === 'split'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Zap className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                Signals Hub ({opportunities.filter((o) => o.type === 'signal').length})
              </span>
            </button>

            {/* Nav 3: Confirmed ATS Vacancies */}
            <button
              type="button"
              onClick={() => {
                setActiveNavView('vacancies');
                setActiveTab('jobs');
                setLayoutMode('split');
              }}
              title="Verified ATS Vacancies"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'vacancies' && layoutMode === 'split'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Briefcase className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                Verified Vacancies ({opportunities.filter((o) => o.type === 'vacancy').length})
              </span>
            </button>

            {/* Nav 4: Pipeline Tracker */}
            <button
              type="button"
              onClick={() => {
                setActiveNavView('pipeline');
                setLayoutMode('kanban');
              }}
              title="Pipeline Tracker & Kanban"
              className={`p-2 rounded-xl transition-all relative group ${
                activeNavView === 'pipeline' || layoutMode === 'kanban'
                  ? 'bg-[#F47A38] text-white shadow-subtle'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <Kanban className="h-4.5 w-4.5" />
              <span className="absolute left-16 bg-[#171B35] text-white text-[11px] font-medium px-2 py-1 rounded shadow-popover whitespace-nowrap hidden md:group-hover:block z-30 border border-white/10">
                Kanban Pipeline ({Object.keys(pipelineState).length})
              </span>
            </button>
          </div>

          {/* User Profile Mini Badge at Bottom */}
          <div className="hidden md:flex flex-col items-center pt-4 border-t border-white/10 w-full">
            <div
              className="h-8 w-8 rounded-full bg-[#F47A38] text-white flex items-center justify-center font-bold text-xs shadow-subtle"
              title="Priya Sharma (0–2 YOE • Frontend / Full Stack)"
            >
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
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter startup, stack (React, Go, WebGL), or Bengaluru..."
                  className="w-full pl-9 pr-16 py-1.5 text-xs bg-white border border-brand-border rounded-lg text-brand-midnight placeholder:text-brand-text-muted focus:outline-none focus:border-[#F47A38] focus:ring-1 focus:ring-[#F47A38] shadow-subtle font-sans"
                />
                <button
                  type="button"
                  onClick={() => setIsCommandPaletteOpen(true)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-mono bg-brand-ivory hover:bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-brand-border cursor-pointer hidden sm:flex items-center gap-1"
                >
                  <Command className="h-2.5 w-2.5" />K
                </button>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs px-1"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Classification Switcher Tabs */}
              <div className="flex items-center space-x-1 bg-white p-1 rounded-lg border border-brand-border text-xs self-start md:self-auto shadow-subtle">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('all');
                    setLayoutMode('split');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150 ${
                    activeTab === 'all' && layoutMode === 'split'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
                  }`}
                >
                  All Stream ({opportunities.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('jobs');
                    setLayoutMode('split');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150 ${
                    activeTab === 'jobs' && layoutMode === 'split'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
                  }`}
                >
                  Confirmed Jobs ({opportunities.filter((o) => o.type === 'vacancy').length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('signals');
                    setLayoutMode('split');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all duration-150 ${
                    activeTab === 'signals' && layoutMode === 'split'
                      ? 'bg-[#171B35] text-white shadow-sm'
                      : 'text-brand-text-muted hover:text-brand-midnight hover:bg-brand-ivory'
                  }`}
                >
                  Early Signals ({opportunities.filter((o) => o.type === 'signal').length})
                </button>
              </div>
            </div>

            {/* Quick Filter Tag Pills & Status Strip */}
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
                {layoutMode === 'kanban'
                  ? 'Kanban Pipeline Mode • Click "Feed" to return to list'
                  : 'Click any opportunity to inspect live intelligence'}
              </span>
            </div>
          </div>

          {/* =========================================================================
              4. VIEW MODE CONDITIONAL: (A) KANBAN PIPELINE OR (B) SPLIT FEED
          ========================================================================== */}
          {layoutMode === 'kanban' ? (
            /* =======================================================================
               (A) FULL INTERACTIVE KANBAN PIPELINE VIEW
            ======================================================================= */
            <div className="p-4 sm:p-5 flex-1 bg-brand-ivory/30 overflow-x-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-[760px]">
                {kanbanColumns.map((col) => {
                  const stageItems = opportunities.filter(
                    (item) => (pipelineState[item.id] || 'Discovered') === col.stage
                  );
                  return (
                    <div
                      key={col.stage}
                      className="rounded-xl border border-brand-border bg-white p-3 space-y-3 shadow-subtle flex flex-col"
                    >
                      {/* Column Header */}
                      <div className={`flex items-center justify-between pb-2 border-b-2 ${col.color}`}>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-xs font-bold text-brand-midnight">{col.label}</span>
                        </div>
                        <span className="font-mono text-[11px] font-semibold bg-brand-ivory text-brand-midnight px-2 py-0.5 rounded border border-brand-border">
                          {stageItems.length}
                        </span>
                      </div>

                      {/* Column Cards */}
                      <div className="space-y-2.5 flex-1">
                        {stageItems.length === 0 ? (
                          <div className="p-4 text-center text-xs text-brand-text-muted border border-dashed border-brand-border rounded-lg bg-brand-ivory/40">
                            No items in {col.stage}
                          </div>
                        ) : (
                          stageItems.map((item) => (
                            <div
                              key={item.id}
                              onClick={() => {
                                setSelectedId(item.id);
                                setLayoutMode('split');
                              }}
                              className="p-3 rounded-lg border border-brand-border bg-white hover:border-[#F47A38] hover:shadow-card cursor-pointer transition-all space-y-2 text-left group"
                            >
                              <div className="flex items-start justify-between gap-1">
                                <div>
                                  <h5 className="text-xs font-bold text-brand-midnight group-hover:text-[#F47A38] transition-colors leading-tight">
                                    {item.company}
                                  </h5>
                                  <p className="text-[11px] text-brand-text-muted mt-0.5 line-clamp-1">
                                    {item.title}
                                  </p>
                                </div>
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  {item.matchScore}%
                                </span>
                              </div>

                              <div className="flex items-center justify-between text-[10px] text-brand-text-muted font-mono pt-1 border-t border-brand-border-light">
                                <span>{item.compensation}</span>
                                <span>{item.type === 'vacancy' ? 'ATS Job' : 'Signal'}</span>
                              </div>

                              {/* Stage Advancement Quick Action */}
                              <div className="flex items-center justify-between pt-1">
                                <span className="text-[10px] text-brand-text-muted">
                                  Contact: {item.contact.name}
                                </span>
                                {col.stage !== 'Contacted' && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const nextStage: PipelineStage =
                                        col.stage === 'Discovered'
                                          ? 'Researching'
                                          : col.stage === 'Researching'
                                          ? 'Outreach Ready'
                                          : 'Contacted';
                                      handleMoveToPipeline(nextStage, item.id);
                                    }}
                                    className="text-[10px] font-semibold text-[#F47A38] hover:underline flex items-center gap-0.5"
                                  >
                                    <span>Advance</span>
                                    <span>→</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* =======================================================================
               (B) TWO-COLUMN SPLIT: MASTER OPPORTUNITY FEED + DEEP INSPECTOR
            ======================================================================= */
            <div className="p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start flex-1">
              {/* LEFT COLUMN: Opportunity Feed List (7 cols) */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between text-xs text-brand-text-muted px-1">
                  <span>
                    Showing <strong>{filteredList.length}</strong> opportunities
                  </span>
                  <div className="flex items-center space-x-2 font-mono text-[11px] text-gray-500">
                    <span>Ranked by Fit ▼</span>
                  </div>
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
                    const currentPipelineStage = pipelineState[opp.id] || 'Discovered';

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
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                                  {currentPipelineStage}
                                </span>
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
                          <div className="flex items-center justify-between font-semibold text-[11px] mb-0.5">
                            <div className="flex items-center gap-1.5">
                              {isVacancy ? (
                                <FileText className="h-3 w-3 text-emerald-600" />
                              ) : (
                                <GitCommit className="h-3 w-3 text-[#F47A38]" />
                              )}
                              <span>{opp.evidenceHeadline}</span>
                            </div>
                            {opp.preVacancyWindow && (
                              <span className="font-mono text-[10px] text-[#F47A38] bg-[#FDF2EC] px-1.5 py-0.5 rounded border border-[#F47A38]/30 flex items-center gap-1">
                                <Clock className="h-2.5 w-2.5" />
                                {opp.preVacancyWindow}
                              </span>
                            )}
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
                              {opp.matchScore}% Fit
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
                        <span>Outreach (1)</span>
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
                                Identified Hiring Contact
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
                            Outreach Tone
                          </label>
                          <span className="text-[10px] text-brand-text-muted font-mono">
                            {draftWordCount} words • ~25s read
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

                      {/* Interactive Editable Message Body with Variable Chips */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[10px] font-mono uppercase tracking-wider text-brand-text-muted">
                            Editable Message Draft
                          </label>
                          <button
                            type="button"
                            onClick={handlePolishDraft}
                            disabled={isPolishingDraft}
                            className="text-[10px] text-[#F47A38] hover:text-[#E06522] flex items-center gap-1 font-semibold cursor-pointer disabled:opacity-50"
                          >
                            <Sparkles className={`h-3 w-3 ${isPolishingDraft ? 'animate-spin' : ''}`} />
                            <span>{isPolishingDraft ? 'Polishing...' : 'Polish with AI'}</span>
                          </button>
                        </div>

                        {/* Variable insertion tokens */}
                        <div className="flex flex-wrap items-center gap-1 mb-1.5">
                          <span className="text-[10px] text-gray-400 font-mono">Insert:</span>
                          <button
                            type="button"
                            onClick={() => handleInsertToken('[GitHub: github.com/user/project]')}
                            className="text-[10px] bg-brand-ivory hover:bg-gray-200 text-brand-midnight px-1.5 py-0.5 rounded border border-brand-border flex items-center gap-0.5"
                          >
                            <Plus className="h-2.5 w-2.5" /> GitHub
                          </button>
                          <button
                            type="button"
                            onClick={() => handleInsertToken('[Portfolio: dev-portfolio.in]')}
                            className="text-[10px] bg-brand-ivory hover:bg-gray-200 text-brand-midnight px-1.5 py-0.5 rounded border border-brand-border flex items-center gap-0.5"
                          >
                            <Plus className="h-2.5 w-2.5" /> Portfolio
                          </button>
                          <button
                            type="button"
                            onClick={() => handleInsertToken('[0–2 YOE Experience]')}
                            className="text-[10px] bg-brand-ivory hover:bg-gray-200 text-brand-midnight px-1.5 py-0.5 rounded border border-brand-border flex items-center gap-0.5"
                          >
                            <Plus className="h-2.5 w-2.5" /> Experience
                          </button>
                        </div>

                        <textarea
                          value={editableBody}
                          onChange={(e) => setEditableBody(e.target.value)}
                          rows={4}
                          className="w-full p-2.5 rounded-lg bg-white border border-brand-border text-xs text-brand-text leading-relaxed font-sans shadow-subtle focus:outline-none focus:border-[#F47A38] focus:ring-1 focus:ring-[#F47A38]"
                        />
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
                          className="flex-1 py-2 px-3 rounded-lg bg-[#171B35] hover:bg-[#222744] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Copied to Clipboard!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message (C)</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleMoveToPipeline('Outreach Ready')}
                          className="py-2 px-3 rounded-lg bg-white border border-brand-border hover:bg-brand-ivory text-brand-midnight text-xs font-medium flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Kanban className="h-3.5 w-3.5 text-brand-text-muted" />
                          <span>Track Lead</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* TAB CONTENT 2: SIGNAL TIMELINE & EVENT LOG WITH RAW EVIDENCE PAYLOADS */}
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

                      {/* Connected Timeline Events with Expandable Raw Payloads */}
                      <div className="relative pl-4 space-y-3.5 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-brand-border">
                        {selectedItem.timelineEvents.map((evt, idx) => {
                          const isExpanded = expandedTimelineIndex === idx;
                          return (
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

                                {/* Expandable Evidence Payload Inspector */}
                                {evt.evidencePayload && (
                                  <div className="pt-1">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setExpandedTimelineIndex(isExpanded ? null : idx)
                                      }
                                      className="text-[10px] text-brand-midnight hover:text-[#F47A38] font-mono flex items-center gap-1 cursor-pointer"
                                    >
                                      <Code2 className="h-3 w-3" />
                                      <span>
                                        {isExpanded ? 'Hide Payload' : 'Inspect Evidence Payload'}
                                      </span>
                                      <ChevronDown
                                        className={`h-3 w-3 transition-transform ${
                                          isExpanded ? 'rotate-180' : ''
                                        }`}
                                      />
                                    </button>

                                    {isExpanded && (
                                      <pre className="mt-1.5 p-2 bg-[#171B35] text-emerald-400 rounded text-[10px] font-mono overflow-x-auto leading-tight border border-white/10">
                                        {JSON.stringify(evt.evidencePayload, null, 2)}
                                      </pre>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="p-2.5 rounded bg-brand-ivory text-[11px] text-brand-text-muted border border-brand-border flex items-center gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                        <span>
                          Verified via corporate filings (RoC/MCA), public git commits, and verified leadership appointments. Zero scraping of private records.
                        </span>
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
                        Pipeline Stage: {pipelineState[selectedItem.id] || 'Discovered'}
                      </span>
                      <span className="text-[11px] text-brand-text-muted">
                        Track progress across search stages
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const stages: PipelineStage[] = [
                        'Discovered',
                        'Researching',
                        'Outreach Ready',
                        'Contacted',
                      ];
                      const current = pipelineState[selectedItem.id] || 'Discovered';
                      const currentIndex = stages.indexOf(current);
                      const next = stages[(currentIndex + 1) % stages.length];
                      handleMoveToPipeline(next);
                    }}
                    className="px-2.5 py-1 rounded bg-white hover:bg-brand-paper border border-brand-border text-brand-midnight font-medium text-[11px] shadow-subtle transition-colors cursor-pointer"
                  >
                    Advance Stage →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              5. BOTTOM COMMAND STRIP (LINEAR / RAYCAST KEYBOARD SHORTCUTS PALETTE)
          ========================================================================== */}
          <div className="px-4 py-2.5 bg-brand-ivory border-t border-brand-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-brand-text-muted gap-2 select-none">
            {/* Left: Keyboard shortcuts */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsCommandPaletteOpen(true)}
                className="flex items-center gap-1 hover:text-brand-midnight cursor-pointer"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight shadow-subtle">
                  ⌘K
                </kbd>{' '}
                Commands
              </button>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight shadow-subtle">
                  ↑ / ↓
                </kbd>{' '}
                Select
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1 hover:text-brand-midnight cursor-pointer"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight shadow-subtle">
                  C
                </kbd>{' '}
                Copy Message
              </button>
              <button
                type="button"
                onClick={() => selectedItem && toggleSave(selectedItem.id)}
                className="flex items-center gap-1 hover:text-brand-midnight cursor-pointer"
              >
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight shadow-subtle">
                  B
                </kbd>{' '}
                Bookmark
              </button>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white border border-brand-border font-mono text-[10px] text-brand-midnight shadow-subtle">
                  1-3
                </kbd>{' '}
                Tabs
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
