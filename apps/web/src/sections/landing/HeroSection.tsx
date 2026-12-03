import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Bell,
  PanelLeftClose,
  Sparkles,
  Briefcase,
  Radio,
  FileText,
  ShieldCheck,
  Building2,
  Users,
  Bookmark,
  TrendingUp,
  Send,
  Zap,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { useScrollTo } from '@/hooks/useScrollTo';
import { DiscoveryFeedView } from './hero-preview/DiscoveryFeedView';
import { CompanyIntelligenceView } from './hero-preview/CompanyIntelligenceView';
import { ContactDiscoveryView } from './hero-preview/ContactDiscoveryView';
import { OutreachEditorView } from './hero-preview/OutreachEditorView';
import { TrackerView } from './hero-preview/TrackerView';
import { SignalCopilotView } from './hero-preview/SignalCopilotView';
import {
  SAMPLE_CANDIDATE,
  SAMPLE_COMPANY_INTELLIGENCE,
  SAMPLE_PROFESSIONAL_CONTACTS,
  SAMPLE_HIRING_SIGNALS,
  ProfessionalContact,
} from './hero-preview/heroPreviewData';

interface HeroSectionProps {
  onJoinClick?: (email?: string) => void;
}

type SidebarTab = 'signals' | 'vacancies' | 'companies' | 'contacts' | 'outreach' | 'copilot' | 'tracker';

interface DemoStepConfig {
  id: number;
  stageName: string;
  title: string;
  sidebarTab: SidebarTab;
  sidebarCursor: { x: string; y: string };
  activityCursor: { x: string; y: string };
  sidebarText: string;
  activityText: string;
  sidebarQuery: string;
  activityQuery: string;
}

const DEMO_STEPS: DemoStepConfig[] = [
  {
    id: 0,
    stageName: 'DISCOVER',
    title: '1. Hiring Signals',
    sidebarTab: 'signals',
    sidebarCursor: { x: '11%', y: '19%' }, // Sidebar: "Hiring Signals" tab
    activityCursor: { x: '48%', y: '30%' }, // Workspace: KubeScale Potential Hiring Signal & Leadership Appointment
    sidebarText: 'Navigating to Hiring Signals feed',
    activityText: 'Inspect verified signal: Leadership Hire & GitHub commit surge',
    sidebarQuery: 'Earlynix radar: Observable pre-vacancy hiring momentum at KubeScale Infrastructure...',
    activityQuery: 'Earlynix evidence: Public GitHub commit surge (+31) & VP Eng appointment verified.',
  },
  {
    id: 1,
    stageName: 'JOBS',
    title: '2. Confirmed Jobs',
    sidebarTab: 'vacancies',
    sidebarCursor: { x: '11%', y: '24%' }, // Sidebar: "Confirmed Jobs" tab
    activityCursor: { x: '48%', y: '28%' }, // Workspace: Senior Frontend Engineer verified ATS opening card
    sidebarText: 'Reviewing verified ATS job openings',
    activityText: 'Confirmed opening: Senior Frontend Engineer (92% ATS Match)',
    sidebarQuery: 'Earlynix ATS Sync: Scanning verified company career openings across India tech hubs...',
    activityQuery: 'Confirmed Vacancy: Senior Frontend Engineer at KubeScale • Greenhouse ATS verified.',
  },
  {
    id: 2,
    stageName: 'RESEARCH',
    title: '3. Companies',
    sidebarTab: 'companies',
    sidebarCursor: { x: '11%', y: '29%' }, // Sidebar: "Companies" tab
    activityCursor: { x: '48%', y: '36%' }, // Workspace: KubeScale Observable Technology Stack & Products
    sidebarText: 'Opening Companies intelligence',
    activityText: 'Reviewing observable tech stack (TypeScript, Go, React 18, K8s)',
    sidebarQuery: 'Company Intelligence: Reviewing KubeScale telemetry monorepo & products...',
    activityQuery: 'Observable Tech Stack: TypeScript, React 18, Next.js 14, Go, Kubernetes, Docker.',
  },
  {
    id: 3,
    stageName: 'CONNECT',
    title: '4. Contact Discovery',
    sidebarTab: 'contacts',
    sidebarCursor: { x: '11%', y: '37%' }, // Sidebar: "Contact Discovery" tab
    activityCursor: { x: '58%', y: '26%' }, // Workspace: Tanya Malhotra (Head of Eng) & Prepare Outreach button
    sidebarText: 'Discovering engineering decision-makers',
    activityText: 'Selected Tanya Malhotra (Head of Engineering) for direct outreach',
    sidebarQuery: 'Contact Discovery: Identifying engineering leaders assembling telemetry console squad...',
    activityQuery: 'Decision Maker: Tanya Malhotra (Head of Engineering) • Relevant to console UI development.',
  },
  {
    id: 4,
    stageName: 'OUTREACH',
    title: '5. Outreach',
    sidebarTab: 'outreach',
    sidebarCursor: { x: '11%', y: '42%' }, // Sidebar: "Outreach" tab
    activityCursor: { x: '56%', y: '65%' }, // Workspace: Outreach Editor pitch review & copy action
    sidebarText: 'Generating context-rich outreach draft',
    activityText: 'Reviewing contextual pitch referencing console stack & monorepo',
    sidebarQuery: 'Outreach Editor: Drafting context-aware pitch referencing public telemetry repo...',
    activityQuery: 'Outreach Ready: High-signal pitch referencing KubeScale console UI & Tanya Malhotra.',
  },
  {
    id: 5,
    stageName: 'COPILOT',
    title: '6. Signal Copilot',
    sidebarTab: 'copilot',
    sidebarCursor: { x: '11%', y: '47%' }, // Sidebar: "Signal Copilot" tab
    activityCursor: { x: '50%', y: '32%' }, // Workspace: Copilot Opportunity Synthesis card & recommendation
    sidebarText: 'Consulting Signal Copilot AI assistant',
    activityText: 'Copilot synthesis: Correlating leadership hire with telemetry monorepo',
    sidebarQuery: 'Signal Copilot: Synthesizing company signals into an actionable opportunity playbook...',
    activityQuery: 'Copilot Insight: High correlation between new VP Eng hire and frontend telemetry expansion.',
  },
  {
    id: 6,
    stageName: 'TRACK',
    title: '7. Applications',
    sidebarTab: 'tracker',
    sidebarCursor: { x: '11%', y: '56%' }, // Sidebar: "Applications" tab
    activityCursor: { x: '50%', y: '28%' }, // Workspace: Scheduled interview card with Tanya Malhotra
    sidebarText: 'Reviewing applications & pipeline tracker',
    activityText: 'Discussion confirmed: Interview scheduled with Tanya Malhotra',
    sidebarQuery: 'Applications: Reviewing active opportunities, scheduled calls, and follow-up milestones...',
    activityQuery: 'Interview Stage: Discussion confirmed for Thursday 4:00 PM with Tanya Malhotra.',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const { scrollTo } = useScrollTo();
  const [activeTab, setActiveTab] = useState<SidebarTab>('signals');
  const [demoStep, setDemoStep] = useState<number>(0);
  const [cursorPhase, setCursorPhase] = useState<'sidebar' | 'activity'>('sidebar');
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [selectedContact, setSelectedContact] = useState<ProfessionalContact>(
    SAMPLE_PROFESSIONAL_CONTACTS[0]
  );
  const [isEvidenceExpanded, setIsEvidenceExpanded] = useState<boolean>(false);

  const currentStep = DEMO_STEPS[demoStep];
  const activeCursor =
    cursorPhase === 'sidebar' ? currentStep.sidebarCursor : currentStep.activityCursor;

  // Step & Two-Phase Cursor Animation:
  // Phase 1 (sidebar): Cursor glides to the sidebar tab, settles, then clicks it.
  // Phase 2 (activity): Cursor glides smoothly into the workspace card and interacts.
  useEffect(() => {
    setCursorPhase('sidebar');
    setIsClicking(false);
  }, [demoStep]);

  useEffect(() => {
    if (isPaused) {
      setIsClicking(false);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];

    if (cursorPhase === 'sidebar') {
      // Wait for the 1100ms glide to finish arriving at the sidebar tab before clicking
      timers.push(
        setTimeout(() => {
          setIsClicking(true);
          setActiveTab(DEMO_STEPS[demoStep].sidebarTab);
        }, 1150)
      );

      timers.push(
        setTimeout(() => {
          setIsClicking(false);
        }, 1480)
      );

      // Pause briefly to let the user absorb the view, then glide into workspace activity
      timers.push(
        setTimeout(() => {
          setCursorPhase('activity');
        }, 2350)
      );
    } else {
      // Wait for the 1100ms glide into the workspace card to arrive before clicking
      timers.push(
        setTimeout(() => {
          setIsClicking(true);
        }, 1150)
      );

      timers.push(
        setTimeout(() => {
          setIsClicking(false);
        }, 1480)
      );

      // Hold gently before transitioning to the next workflow step
      timers.push(
        setTimeout(() => {
          setDemoStep((prev) => (prev + 1) % DEMO_STEPS.length);
        }, 3200)
      );
    }

    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, [demoStep, cursorPhase, isPaused]);

  const handleStart = () => {
    if (onJoinClick) {
      onJoinClick();
    } else {
      scrollTo('#waitlist');
    }
  };

  const handleContactSelect = (contact: ProfessionalContact) => {
    setSelectedContact(contact);
    setActiveTab('outreach');
  };

  const handleExploreCompany = () => {
    setActiveTab('companies');
  };

  const handleFindContacts = () => {
    setActiveTab('contacts');
  };

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-36 pb-24 min-[510px]:pt-40 sm:pt-44 sm:pb-28 md:pt-48 lg:pt-56 lg:pb-32 overflow-hidden bg-black text-white text-center">
      {/* ============================================================
          1. Cosmic Violet & Electric Indigo Aura (Signature Aesthetic)
          - Upper 32% is 100% solid pitch black #000000
          - Left Plume: Electric Sapphire & Royal Blue
          - Center Depth: Deep Cosmic Ultraviolet Core
          - Right Plume: Neon Fuchsia & Orchid Glow
          - Organic flame silhouette blended with Screen & 258deg hue shift
          - Silky smooth feathered alpha mixing with micro noise texture
      ============================================================= */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
        {/* Base Pitch Black */}
        <div className="absolute inset-0 bg-black" />

        {/* Luminous Light Bloom 1 (Left Plume: Electric Sapphire Blue) */}
        <div
          className="absolute -left-28 bottom-8 sm:bottom-20 w-[480px] sm:w-[720px] h-[420px] sm:h-[600px] rounded-full opacity-75 blur-[95px] sm:blur-[140px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, #1D4ED8 55%, transparent 75%)',
          }}
        />

        {/* Luminous Light Bloom 2 (Right Plume: Neon Fuchsia & Orchid) */}
        <div
          className="absolute -right-28 bottom-12 sm:bottom-24 w-[520px] sm:w-[760px] h-[460px] sm:h-[640px] rounded-full opacity-70 blur-[100px] sm:blur-[145px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #D946EF 0%, #A855F7 50%, #7C3AED 75%, transparent 85%)',
          }}
        />

        {/* Luminous Light Bloom 3 (Center Deep Ultraviolet & Indigo Core) */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-4 w-[600px] sm:w-[960px] h-[360px] sm:h-[480px] rounded-full opacity-65 blur-[85px] sm:blur-[125px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, #7928CA 0%, #4F46E5 45%, transparent 75%)',
          }}
        />

        {/* Organic Thermal Flame Silhouette from WebP */}
        <div
          className="absolute inset-0 bg-cover bg-bottom-left sm:bg-bottom bg-no-repeat mix-blend-screen opacity-80"
          style={{
            backgroundImage: 'url(/hero-flame.webp)',
            filter: 'contrast(120%) saturate(135%) hue-rotate(258deg)',
          }}
        />

        {/* Top Pure Black Fade: Guarantees 100% solid pitch black behind navbar, headline, and CTA */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #000000 0%, #000000 32%, rgba(0,0,0,0.85) 45%, transparent 68%)',
          }}
        />

        {/* Bottom Base Horizon Line: Soft Violet Starlight Glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none opacity-50 blur-xl"
          style={{
            background: 'linear-gradient(to top, rgba(121, 40, 202, 0.45) 0%, rgba(59, 130, 246, 0.3) 50%, transparent 100%)',
          }}
        />

        {/* Tactile film grain overlay */}
        <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none bg-noise-grain" />
      </div>

      <div className="mx-auto w-full max-w-[1360px] relative z-10 text-center">
        {/* Minimal Centered Hero Header */}
        <div className="mx-auto max-w-5xl flex flex-col items-center">
          {/* Main Display Headline */}
          <h1 className="font-[510] tracking-[-0.03em] font-sans text-[28px] min-[375px]:text-[31px] min-[440px]:text-[36px] min-[510px]:text-[41px] sm:text-[46px] md:text-[50px] lg:text-[56px] xl:text-[62px] leading-[1.09] text-white max-w-[340px] min-[420px]:max-w-lg sm:max-w-none text-balance">
            Your next opportunity might <br className="hidden sm:block" />
            start before the job post.
          </h1>

          {/* Concise 2-Line Supporting Subtitle */}
          <p className="mt-4 sm:mt-5 max-w-sm min-[440px]:max-w-md sm:max-w-2xl mx-auto text-[13.5px] min-[400px]:text-[14.5px] sm:text-[17px] text-zinc-400 leading-[1.6] font-sans text-balance">
            Discover confirmed openings, spot early hiring signals, <br className="hidden sm:block" />
            and reach decision-makers with personalized outreach.
          </p>

          {/* Balanced Dual Pill CTAs */}
          <div className="mt-7 sm:mt-8 flex flex-col min-[440px]:flex-row items-stretch min-[440px]:items-center justify-center gap-2.5 sm:gap-3 w-full max-w-[300px] min-[440px]:max-w-none mx-auto">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex shrink-0 transform-gpu items-center justify-center text-sm font-[510] tracking-[-0.011em] whitespace-nowrap rounded-full bg-white text-black hover:bg-neutral-100 active:scale-97 h-11 min-[440px]:h-10 px-6 transition-all duration-150 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Join the First 50</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#features')}
              className="inline-flex shrink-0 transform-gpu items-center justify-center gap-1.5 text-sm font-[510] tracking-[-0.011em] whitespace-nowrap rounded-full border border-white/20 bg-black text-white hover:border-white/40 hover:bg-white/[0.04] active:scale-97 h-11 min-[440px]:h-10 px-5 transition-all duration-150 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
            >
              <span>See how it works</span>
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* ============================================================
            2. Interactive macOS Application Mockup Window (Tablet & Desktop Only)
            Showcases the Core Product Workflow:
            DISCOVER → IDENTIFY → RESEARCH → CONNECT → PURSUE → TRACK
        ============================================================= */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="hidden md:block relative mx-auto mt-14 sm:mt-16 w-full max-w-6xl xl:max-w-7xl rounded-2xl p-1.5 pt-0 text-left border border-white/10 bg-[#161616]/95 backdrop-blur-xl group/mockup shadow-2xl overflow-hidden"
          style={{
            boxShadow: '0 25px 70px -15px rgba(121, 40, 202, 0.35), 0 0 100px -20px rgba(59, 130, 246, 0.25)',
          }}
        >
          {/* Subtle top specular rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-20"
          />
          {/* macOS Titlebar & Traffic Lights */}
          <div className="flex h-10 shrink-0 items-center justify-between px-3.5 border-b border-border/80 bg-[#111111] rounded-t-xl select-none">
            {/* Window Controls */}
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full" style={{ background: '#ff5f57' }} />
              <span className="size-2.5 rounded-full" style={{ background: '#febc2e' }} />
              <span className="size-2.5 rounded-full" style={{ background: '#28c840' }} />
            </div>

            {/* Center Tab in Titlebar: Product Identity */}
            <div className="text-xs font-sans text-white/90 flex items-center gap-1.5 bg-[#1a1a1a] px-3.5 py-1 rounded-full border border-white/10 shadow-inner">
              <span className="size-2 rounded-full bg-site-blue-400" />
              <span className="font-medium tracking-tight">Earlynix — Career Intelligence</span>
              <ChevronDown className="size-3 text-muted-foreground ml-0.5 opacity-70" />
            </div>

            {/* Top Bar Navigation Controls */}
            <div className="flex items-center gap-1 bg-[#121212] p-1 rounded-full border border-white/5">
              {DEMO_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setDemoStep(idx);
                    setCursorPhase('sidebar');
                    setActiveTab(s.sidebarTab);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${demoStep === idx ? 'w-5 bg-site-blue-400' : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  title={s.title}
                />
              ))}
            </div>
          </div>

          {/* ============================================================
              Interactive Simulated macOS Cursor (Fluid macOS Glide)
          ============================================================= */}
          <div
            className="pointer-events-none absolute z-30 hidden md:block select-none will-change-[left,top] transition-[left,top] duration-[1100ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
            style={{
              left: activeCursor.x,
              top: activeCursor.y,
            }}
          >
            <div
              className={`transition-all duration-200 ease-out ${isPaused ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                }`}
            >
              {/* Smooth Expanding Click Ripple */}
              <span
                className={`absolute -left-3 -top-3 size-9 rounded-full border border-site-blue-400/70 bg-site-blue-400/20 transition-all duration-300 ease-out ${isClicking ? 'scale-125 opacity-100' : 'scale-50 opacity-0'
                  }`}
              />

              <div
                className={`relative transition-transform duration-150 ease-out ${isClicking ? 'scale-[0.82]' : 'scale-100'
                  }`}
              >
                {/* Electric Blue macOS Cursor Pointer with crisp white stroke */}
                <svg
                  className="w-5 h-5 -rotate-[12deg] drop-shadow-[0_4px_12px_rgba(0,122,255,0.55)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 3L10.07 20.97L13.58 13.58L20.97 10.07L3 3Z"
                    fill="#0A84FF"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Inner App Canvas (3-Column Layout with tablet-safe column spans) */}
          <div className="grid grid-cols-1 md:grid-cols-12 md:h-[580px] lg:h-[660px] lg:max-h-[660px] bg-[#0c0c0c] text-xs relative overflow-hidden">
            {/* Left Sidebar: Navigation (Col span 4 on tablet, 3 on desktop) */}
            <div className="hidden md:flex md:col-span-4 lg:col-span-3 flex-col border-r border-border/70 bg-[#0f0f0f] p-3 text-muted-foreground select-none shrink-0 h-full overflow-hidden">
              {/* Workspace Header */}
              <div className="flex items-center justify-between pb-3 border-b border-border/60">
                <div className="flex items-center gap-1.5 font-medium text-white px-2 py-1 rounded-lg border border-border bg-[#191919] shadow-xs">
                  <span className="size-2 rounded-full bg-site-blue-500" />
                  <span className="font-semibold tracking-tight">Earlynix</span>
                  <ChevronDown className="size-3 text-muted-foreground opacity-70" />
                </div>
                <div className="flex items-center gap-1">
                  <span className="p-1 rounded hover:bg-secondary relative cursor-pointer">
                    <Bell className="size-3 text-muted-foreground" />
                    <span className="absolute top-1 right-1 size-1.5 rounded-full bg-site-blue-400" />
                  </span>
                  <span className="p-1 rounded hover:bg-secondary cursor-pointer">
                    <PanelLeftClose className="size-3 text-muted-foreground" />
                  </span>
                </div>
              </div>

              {/* Navigation Categories with refined single-line spacing */}
              <div className="mt-3 space-y-3.5">
                {/* Opportunity Discovery */}
                <div>
                  <p className="px-2 pb-1.5 text-[9px] font-mono tracking-widest text-muted-foreground/80 uppercase">
                    Opportunity Discovery
                  </p>
                  <div className="space-y-1">
                    {/* Hiring Signals Tab */}
                    <button
                      type="button"
                      onClick={() => setActiveTab('signals')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-all cursor-pointer ${activeTab === 'signals'
                        ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40 shadow-xs'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 0 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Radio className="size-3.5 text-site-blue-400 shrink-0 animate-pulse" />
                        <span className="truncate">Hiring Signals</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded-full bg-site-blue-500/20 text-site-blue-300 font-semibold shrink-0">
                        8 signals
                      </span>
                    </button>

                    {/* Confirmed Jobs Tab */}
                    <button
                      type="button"
                      onClick={() => setActiveTab('vacancies')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'vacancies'
                        ? 'bg-[#222222] text-white font-medium border border-white/20'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 1 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Briefcase className="size-3.5 shrink-0" />
                        <span className="truncate">Confirmed Jobs</span>
                      </div>
                      <span className="text-[9px] font-mono text-muted-foreground shrink-0">6 active</span>
                    </button>

                    {/* Companies */}
                    <button
                      type="button"
                      onClick={() => setActiveTab('companies')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'companies'
                        ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40 shadow-xs'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 2 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Building2 className="size-3.5 text-site-blue-400 shrink-0" />
                        <span className="truncate">Companies</span>
                      </div>
                      <span className="text-[9px] font-mono text-muted-foreground shrink-0">Explore</span>
                    </button>
                  </div>
                </div>

                {/* People & Outreach */}
                <div>
                  <p className="px-2 pb-1.5 text-[9px] font-mono tracking-widest text-muted-foreground/80 uppercase">
                    People & Outreach
                  </p>
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('contacts')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'contacts'
                        ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40 shadow-xs'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 3 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Users className="size-3.5 text-site-blue-400 shrink-0" />
                        <span className="truncate">Contact Discovery</span>
                      </div>
                      <span className="text-[9px] font-mono text-site-blue-300 shrink-0">Founders & EMs</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('outreach')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'outreach'
                        ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40 shadow-xs'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 4 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Send className="size-3.5 text-site-blue-400 shrink-0" />
                        <span className="truncate">Outreach</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-site-blue-500/20 text-site-blue-300 shrink-0">
                        Draft
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('copilot')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'copilot'
                        ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40 shadow-xs'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 5 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Sparkles className="size-3.5 text-site-blue-400 shrink-0" />
                        <span className="truncate">Signal Copilot</span>
                      </div>
                      <span className="size-1.5 rounded-full bg-emerald-400 shrink-0" />
                    </button>
                  </div>
                </div>

                {/* My Career */}
                <div>
                  <p className="px-2 pb-1.5 text-[9px] font-mono tracking-widest text-muted-foreground/80 uppercase">
                    My Career
                  </p>
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setActiveTab('tracker')}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'tracker'
                        ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40 shadow-xs'
                        : 'hover:bg-[#1a1a1a] text-muted-foreground'
                        } ${demoStep === 6 && cursorPhase === 'sidebar' && isClicking ? 'scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <TrendingUp className="size-3.5 text-site-blue-400 shrink-0" />
                        <span className="truncate">Applications</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-semibold shrink-0">
                        1 interview
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('signals')}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-[#1a1a1a] cursor-pointer"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Bookmark className="size-3.5 shrink-0" />
                        <span className="truncate">Saved Opportunities</span>
                      </div>
                      <span className="text-[9px] font-mono text-muted-foreground shrink-0">5 saved</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Candidate Profile */}
              <div className="mt-auto pt-3 border-t border-border/60 flex items-center gap-2">
                <span className="size-6 rounded-full bg-[#252525] border border-border flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                  ST
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-white truncate">{SAMPLE_CANDIDATE.name}</p>
                  <p className="text-[9px] text-emerald-400 font-mono truncate">
                    {SAMPLE_CANDIDATE.location}
                  </p>
                </div>
                <span className="text-muted-foreground text-xs">›</span>
              </div>
            </div>

            {/* Center Main Work Canvas (Col span 8 on tablet, 6 on desktop) */}
            <div className="col-span-12 md:col-span-8 lg:col-span-6 flex flex-col bg-[#0c0c0c] p-3 sm:p-4 justify-between min-w-0 h-full overflow-hidden">
              {/* Mobile Navigation Strip (Visible on mobile screens) */}
              <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-2 mb-2 border-b border-white/5 scrollbar-none shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveTab('signals')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'signals' ? 'bg-[#222] text-white border border-site-blue-500/40' : 'text-muted-foreground'
                    }`}
                >
                  Signals
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('vacancies')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'vacancies' ? 'bg-[#222] text-white border border-white/20' : 'text-muted-foreground'
                    }`}
                >
                  Jobs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('companies')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'companies' ? 'bg-[#222] text-white border border-site-blue-500/40' : 'text-muted-foreground'
                    }`}
                >
                  Companies
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('contacts')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'contacts' ? 'bg-[#222] text-white border border-site-blue-500/40' : 'text-muted-foreground'
                    }`}
                >
                  Contacts
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('outreach')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'outreach' ? 'bg-[#222] text-white border border-site-blue-500/40' : 'text-muted-foreground'
                    }`}
                >
                  Outreach
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('copilot')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'copilot' ? 'bg-[#222] text-white border border-site-blue-500/40' : 'text-muted-foreground'
                    }`}
                >
                  Copilot
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('tracker')}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors ${activeTab === 'tracker' ? 'bg-[#222] text-white border border-site-blue-500/40' : 'text-muted-foreground'
                    }`}
                >
                  Applications
                </button>
              </div>

              {/* Dynamic View Component Container (Single Primary Scrolling Region) */}
              <div className="flex-1 min-h-0 overflow-y-auto pr-1">
                {(activeTab === 'signals' || activeTab === 'vacancies') && (
                  <DiscoveryFeedView
                    key={activeTab}
                    initialFilter={activeTab === 'vacancies' ? 'jobs' : 'signals'}
                    onExploreCompany={handleExploreCompany}
                    onFindContacts={handleFindContacts}
                  />
                )}

                {activeTab === 'companies' && (
                  <CompanyIntelligenceView
                    initialCompany={SAMPLE_COMPANY_INTELLIGENCE}
                    onFindContacts={handleFindContacts}
                    onStartOutreach={() => setActiveTab('outreach')}
                    onExploreOpportunities={() => setActiveTab('signals')}
                  />
                )}

                {activeTab === 'contacts' && (
                  <ContactDiscoveryView
                    onSelectContactForOutreach={handleContactSelect}
                    onExploreCompany={handleExploreCompany}
                  />
                )}

                {activeTab === 'outreach' && (
                  <OutreachEditorView
                    initialContact={selectedContact}
                    onNavigateToTracker={() => setActiveTab('tracker')}
                    onViewContacts={() => setActiveTab('contacts')}
                  />
                )}

                {activeTab === 'tracker' && (
                  <TrackerView
                    onOpenOutreach={() => setActiveTab('outreach')}
                    onExploreSignal={() => setActiveTab('signals')}
                  />
                )}

                {activeTab === 'copilot' && (
                  <SignalCopilotView
                    onStartOutreach={() => setActiveTab('outreach')}
                    onExploreEvidence={() => setActiveTab('signals')}
                  />
                )}
              </div>

              {/* Bottom Context Bar */}
              <div className="pt-2 mt-2 border-t border-white/5">
                <div className="rounded-xl border border-white/10 bg-[#131313] p-2 sm:p-2.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <div className="flex items-center gap-2 truncate">
                    <Sparkles className="size-3 text-site-blue-400 shrink-0" />
                    <span className="truncate text-gray-300 font-mono text-[10px]">
                      {cursorPhase === 'sidebar' ? currentStep.sidebarQuery : currentStep.activityQuery}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('copilot')}
                    className="shrink-0 px-2 py-1 rounded bg-[#202020] hover:bg-[#282828] text-white text-[10px] font-medium border border-white/10 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Copilot</span>
                    <ArrowRight className="size-2.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Panel: Contextual Intelligence (Col span 3 on desktop) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col border-l border-border/70 bg-[#0f0f0f] p-3 text-muted-foreground select-none overflow-y-auto h-full space-y-3 shrink-0">
              {/* Context Header */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 border-b border-border/60 shrink-0">
                <span className="font-semibold text-white text-xs whitespace-nowrap">Opportunity Context</span>
                <span className="text-[9px] font-mono text-site-blue-300 px-2 py-0.5 rounded bg-site-blue-950/40 border border-site-blue-500/30 whitespace-nowrap shrink-0">
                  {SAMPLE_COMPANY_INTELLIGENCE.name}
                </span>
              </div>

              {/* SECTION 1: Company Intelligence */}
              <div className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                    <Building2 className="size-3.5 text-site-blue-400 shrink-0" />
                    <span>Company Intelligence</span>
                  </span>
                  <span className="text-[9px] font-mono text-site-blue-300 bg-site-blue-500/10 px-1.5 py-0.5 rounded border border-site-blue-500/20 whitespace-nowrap shrink-0">
                    {SAMPLE_COMPANY_INTELLIGENCE.stage}
                  </span>
                </div>

                <div>
                  <h5 className="text-xs font-semibold text-white">
                    {SAMPLE_COMPANY_INTELLIGENCE.name}
                  </h5>
                  <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                    {SAMPLE_COMPANY_INTELLIGENCE.industry} • {SAMPLE_COMPANY_INTELLIGENCE.location}
                  </p>
                  <p className="text-[10px] text-gray-300 leading-normal mt-1">
                    {SAMPLE_COMPANY_INTELLIGENCE.description}
                  </p>
                </div>

                {/* Observable Technology Stack */}
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide block">
                    Observable Tech Stack:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {['TypeScript', 'React 18', 'Next.js 14', 'Go', 'Kubernetes', 'Docker'].map((tech) => (
                      <span
                        key={tech}
                        className="px-1.5 py-0.2 rounded bg-white/5 border border-white/5 text-[9px] font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recent Company Activity */}
                <div className="space-y-1 pt-1 border-t border-white/5">
                  <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide block">
                    Recent Company Activity:
                  </span>
                  <div className="space-y-1 text-[10px]">
                    <div className="p-1.5 rounded bg-[#181818] border border-white/5 space-y-0.5">
                      <div className="flex justify-between text-[9px] text-muted-foreground font-mono">
                        <span className="text-site-blue-300 font-sans font-medium">Monorepo Init</span>
                        <span>Nov 24, 2026</span>
                      </div>
                      <p className="text-[10px] text-gray-300 truncate">
                        New telemetry dashboard monorepo (+31 commits)
                      </p>
                    </div>
                    <div className="p-1.5 rounded bg-[#181818] border border-white/5 space-y-0.5">
                      <div className="flex justify-between text-[9px] text-muted-foreground font-mono">
                        <span className="text-site-blue-300 font-sans font-medium">Leadership Hire</span>
                        <span>Nov 08, 2026</span>
                      </div>
                      <p className="text-[10px] text-gray-300 truncate">
                        Appointed VP of Engineering to assemble console squad
                      </p>
                    </div>
                  </div>
                </div>

                {/* Related Opportunities */}
                <div className="space-y-1 pt-1 border-t border-white/5">
                  <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide block">
                    Related Opportunities:
                  </span>
                  <div className="space-y-1">
                    {SAMPLE_COMPANY_INTELLIGENCE.relatedOpportunities.map((op, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between text-[10px] text-gray-300 bg-[#181818] px-2 py-1 rounded border border-white/5"
                      >
                        <span className="truncate">{op.title}</span>
                        <span className="text-[8px] font-mono px-1 py-0.2 rounded bg-site-blue-500/20 text-site-blue-300 shrink-0 ml-1">
                          Signal
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action: Open Complete Company Profile */}
                <button
                  type="button"
                  onClick={() => setActiveTab('companies')}
                  className="w-full mt-1 py-1.5 px-2 rounded-lg bg-[#202020] hover:bg-[#282828] text-white text-[10px] font-medium border border-white/10 transition-colors cursor-pointer flex items-center justify-center gap-1.5 group"
                >
                  <span>Open complete company profile</span>
                  <ArrowRight className="size-3 text-site-blue-400 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* SECTION 2: Opportunity Evidence */}
              <div className="p-3 rounded-xl bg-gradient-to-b from-[#161616] to-[#111111] border border-site-blue-500/30 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                    <Zap className="size-3.5 text-site-blue-400 animate-pulse shrink-0" />
                    <span>Opportunity Evidence</span>
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-site-blue-500/20 text-site-blue-300 border border-site-blue-500/30 whitespace-nowrap shrink-0">
                    Pre-Vacancy Signal
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-gray-200 font-sans font-semibold block">
                    {SAMPLE_HIRING_SIGNALS[0].signalCategory}
                  </span>
                  <p className="text-[9px] font-mono text-muted-foreground mt-0.5 flex items-center gap-1">
                    <Clock className="size-2.5" /> {SAMPLE_HIRING_SIGNALS[0].observedDate}
                  </p>
                  <p className="text-[10px] text-gray-300 leading-relaxed mt-1">
                    {SAMPLE_HIRING_SIGNALS[0].description}
                  </p>
                </div>

                {/* Source & Source Link */}
                <div className="p-2 rounded-lg bg-[#0e0e0e] border border-white/5 space-y-1 text-[9px] font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Original Source:</span>
                    <a
                      href={SAMPLE_HIRING_SIGNALS[0].sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-site-blue-300 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <span>View Source</span>
                      <ExternalLink className="size-2.5" />
                    </a>
                  </div>
                  <p className="text-gray-300 truncate" title={SAMPLE_HIRING_SIGNALS[0].sourceName}>
                    {SAMPLE_HIRING_SIGNALS[0].sourceName}
                  </p>
                </div>

                {/* Why the Evidence Matters */}
                <div className="p-2 rounded-lg bg-site-blue-950/20 border border-site-blue-500/20 text-[10px] leading-relaxed">
                  <span className="font-semibold text-site-blue-300 block mb-0.5 text-[9px] font-mono uppercase">
                    Why this evidence matters:
                  </span>
                  <p className="text-gray-300 text-[10px]">
                    {SAMPLE_HIRING_SIGNALS[0].whyItMatters}
                  </p>
                </div>

                {/* Expandable Supporting Details Toggle */}
                <button
                  type="button"
                  onClick={() => setIsEvidenceExpanded(!isEvidenceExpanded)}
                  className="w-full flex items-center justify-between p-1.5 rounded-lg bg-[#181818] hover:bg-[#202020] text-gray-300 hover:text-white text-[10px] font-medium border border-white/5 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-1">
                    <FileText className="size-3 text-site-blue-400" />
                    <span>{isEvidenceExpanded ? 'Hide Evidence Points' : 'View 3 Evidence Points'}</span>
                  </span>
                  {isEvidenceExpanded ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
                </button>

                {isEvidenceExpanded && (
                  <div className="space-y-1.5 pt-1 text-[9px] font-mono animate-fadeIn">
                    {SAMPLE_HIRING_SIGNALS[0].evidencePoints.map((ev, idx) => (
                      <div key={idx} className="p-1.5 rounded bg-[#0e0e0e] border border-white/5">
                        <span className="text-site-blue-300 block font-medium">
                          {idx + 1}. {ev.title}
                        </span>
                        <span className="text-gray-300">{ev.detail}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SECTION 3: Profile Compatibility */}
              <div
                onClick={() => setActiveTab('signals')}
                className="p-3 rounded-xl bg-[#141414] border border-white/10 space-y-2 hover:border-site-blue-500/40 transition-colors cursor-pointer"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[11px] font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                    <ShieldCheck className="size-3.5 text-emerald-400 shrink-0" />
                    <span>Profile Compatibility</span>
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30 whitespace-nowrap shrink-0">
                    96% Estimated Match
                  </span>
                </div>
                <p className="text-[9px] text-muted-foreground leading-normal">
                  Estimated profile compatibility based on technical preferences. Not a hiring probability.
                </p>
                <div className="space-y-1 pt-1 border-t border-white/5 text-[9px] font-mono text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Technical Skills:</span>
                    <span className="text-white font-medium">94%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Experience Compatibility:</span>
                    <span className="text-white font-medium">95%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Role Relevance:</span>
                    <span className="text-white font-medium">90%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Location Preference (BLR):</span>
                    <span className="text-emerald-400 font-medium">100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Footer: Centered Demo Environment Notice */}
          <div className="flex items-center justify-center py-2 px-4 bg-[#0e0e0e] border-t border-white/5 text-[10px] text-muted-foreground select-none rounded-b-xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-muted-foreground/80">
              <span className="size-1.5 rounded-full bg-site-blue-400" />
              <span>Demo Environment · Sample Data</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
