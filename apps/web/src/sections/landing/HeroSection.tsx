import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Bell,
  PanelLeftClose,
  Briefcase,
  Radar,
  Building2,
  Users,
  Bookmark,
  TrendingUp,
  Send,
  PanelRightOpen,
  X,
} from 'lucide-react';
import { useScrollTo } from '@/hooks/useScrollTo';
import { DiscoveryFeedView, CategoryFilter } from './hero-preview/DiscoveryFeedView';
import { CompanyIntelligenceView } from './hero-preview/CompanyIntelligenceView';
import { ContactDiscoveryView } from './hero-preview/ContactDiscoveryView';
import { OutreachEditorView } from './hero-preview/OutreachEditorView';
import { TrackerView, TrackerSubTab } from './hero-preview/TrackerView';
import { OpportunityContextPanel } from './hero-preview/OpportunityContextPanel';
import { ProfileSetupView } from './hero-preview/ProfileSetupView';
import { WalkthroughCursor } from './hero-preview/WalkthroughCursor';
import {
  useGuidedWalkthrough,
  PreviewStage,
  WalkthroughTab,
} from './hero-preview/useGuidedWalkthrough';
import { rankOpportunitiesForProfile } from './hero-preview/radarEngine';
import {
  DEFAULT_USER_PROFILE,
  SAMPLE_OPPORTUNITIES,
  SAMPLE_COMPANIES,
  SAMPLE_PROFESSIONAL_CONTACTS,
  UserCareerProfile,
  ProfessionalContact,
} from './hero-preview/heroPreviewData';

interface HeroSectionProps {
  onJoinClick?: (email?: string) => void;
}

type SidebarTab = WalkthroughTab;

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinClick }) => {
  const { scrollTo } = useScrollTo();
  const previewCanvasRef = useRef<HTMLDivElement | null>(null);

  const [previewStage, setPreviewStage] = useState<PreviewStage>('setup');
  const [activeTab, setActiveTab] = useState<SidebarTab>('radar');
  const [userProfile, setUserProfile] = useState<UserCareerProfile>(DEFAULT_USER_PROFILE);
  const [showProfileEditor, setShowProfileEditor] = useState<boolean>(false);

  const evaluatedOpportunities = useMemo(
    () => rankOpportunitiesForProfile(userProfile, SAMPLE_OPPORTUNITIES),
    [userProfile]
  );

  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string>(
    SAMPLE_OPPORTUNITIES[0].id
  );
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(
    SAMPLE_COMPANIES[0].id
  );
  const [contactCompanyFilterId, setContactCompanyFilterId] = useState<string | null>(null);
  const [contactCategory, setContactCategory] = useState<string>('all');
  const [radarFilter, setRadarFilter] = useState<CategoryFilter>('all');
  const [trackerSubTab, setTrackerSubTab] = useState<TrackerSubTab>('overview');
  const [selectedContact, setSelectedContact] = useState<ProfessionalContact>(
    SAMPLE_PROFESSIONAL_CONTACTS[0]
  );
  const [isResponsiveContextOpen, setIsResponsiveContextOpen] = useState<boolean>(false);

  const [savedIds, setSavedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const opp of SAMPLE_OPPORTUNITIES) {
      if (opp.defaultSaved) {
        initial[opp.id] = true;
      }
    }
    return initial;
  });

  // Stable callbacks for guided walkthrough timeline
  const handleWalkthroughSelectOpportunity = useCallback(
    (opportunityId: string, openResponsiveContext = false) => {
      setSelectedOpportunityId(opportunityId);
      const match = SAMPLE_OPPORTUNITIES.find((o) => o.id === opportunityId);
      if (match) {
        setSelectedCompanyId(match.companyId);
      }
      setIsResponsiveContextOpen(openResponsiveContext);
    },
    []
  );

  const handleSaveOpportunityById = useCallback(
    (opportunityId: string, saved: boolean) => {
      setSavedIds((prev) => ({ ...prev, [opportunityId]: saved }));
    },
    []
  );

  const walkthrough = useGuidedWalkthrough({
    containerRef: previewCanvasRef,
    onStageChange: setPreviewStage,
    onTabChange: setActiveTab,
    onProfileUpdate: setUserProfile,
    onSelectOpportunity: handleWalkthroughSelectOpportunity,
    onSelectCompany: setSelectedCompanyId,
    onFilterContactsByCompany: setContactCompanyFilterId,
    onRadarFilterChange: setRadarFilter,
    onSaveOpportunityById: handleSaveOpportunityById,
    onContactCategoryChange: setContactCategory,
    onTrackerSubTabChange: setTrackerSubTab,
  });

  // Ensure selectedOpportunityId remains valid if profile/data updates
  useEffect(() => {
    const exists = evaluatedOpportunities.some(
      (item) => item.opportunity.id === selectedOpportunityId
    );
    if (!exists && evaluatedOpportunities.length > 0) {
      setSelectedOpportunityId(evaluatedOpportunities[0].opportunity.id);
    }
  }, [evaluatedOpportunities, selectedOpportunityId]);

  const selectedEvaluated = useMemo(() => {
    return (
      evaluatedOpportunities.find(
        (item) => item.opportunity.id === selectedOpportunityId
      ) ?? evaluatedOpportunities[0]
    );
  }, [evaluatedOpportunities, selectedOpportunityId]);

  const selectedContextCompany = useMemo(() => {
    return (
      SAMPLE_COMPANIES.find(
        (c) => c.id === selectedEvaluated.opportunity.companyId
      ) ?? SAMPLE_COMPANIES[0]
    );
  }, [selectedEvaluated]);

  const activeCompanyProfile = useMemo(() => {
    return (
      SAMPLE_COMPANIES.find((c) => c.id === selectedCompanyId) ??
      selectedContextCompany
    );
  }, [selectedCompanyId, selectedContextCompany]);

  const savedCount = Object.values(savedIds).filter(Boolean).length;
  const confirmedJobsCount = evaluatedOpportunities.filter(
    (item) => item.opportunity.category === 'confirmed_job'
  ).length;

  const handleStart = () => {
    if (onJoinClick) {
      onJoinClick();
    } else {
      scrollTo('#waitlist');
    }
  };

  const ensureCompleteProfile = useCallback(() => {
    setUserProfile((prev) => {
      if (
        prev.name.trim().length > 0 &&
        prev.skills.primary.length > 0 &&
        prev.preferredRoles.length > 0 &&
        prev.preferredLocations.length > 0
      ) {
        return prev;
      }
      return {
        ...prev,
        name: prev.name.trim() || DEFAULT_USER_PROFILE.name,
        initials: prev.initials || DEFAULT_USER_PROFILE.initials,
        skills: {
          ...prev.skills,
          primary:
            prev.skills.primary.length > 0
              ? prev.skills.primary
              : DEFAULT_USER_PROFILE.skills.primary,
        },
        preferredRoles:
          prev.preferredRoles.length > 0
            ? prev.preferredRoles
            : DEFAULT_USER_PROFILE.preferredRoles,
        preferredLocations:
          prev.preferredLocations.length > 0
            ? prev.preferredLocations
            : DEFAULT_USER_PROFILE.preferredLocations,
      };
    });
  }, []);

  const handleUserActivateRadar = () => {
    ensureCompleteProfile();
    setPreviewStage('dashboard');
    setActiveTab('radar');
    walkthrough.reconcileToWorkspace({
      stage: 'dashboard',
      tab: 'radar',
      radarFilter,
    });
  };

  const handleJourneyPillClick = (stepId: 'setup' | SidebarTab) => {
    ensureCompleteProfile();
    if (stepId === 'setup') {
      setPreviewStage('setup');
      walkthrough.reconcileToWorkspace({ stage: 'setup' });
      return;
    }
    setPreviewStage('dashboard');
    if (stepId === 'contacts') {
      setContactCompanyFilterId(null);
    }
    setActiveTab(stepId);
    walkthrough.reconcileToWorkspace({
      stage: 'dashboard',
      tab: stepId,
      radarFilter,
      trackerSubTab,
    });
  };

  const handleSelectOpportunity = (opportunityId: string) => {
    handleWalkthroughSelectOpportunity(opportunityId, true);
    walkthrough.reconcileToWorkspace({
      stage: 'dashboard',
      tab: activeTab,
      radarFilter,
      actionHint: 'view_details',
    });
  };

  const handleToggleSave = (opportunityId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [opportunityId]: !prev[opportunityId] }));
    if (activeTab === 'radar') {
      walkthrough.reconcileToWorkspace({
        stage: 'dashboard',
        tab: 'radar',
        radarFilter,
        actionHint: 'save',
      });
    }
  };

  const handleExploreCompany = (companyId: string) => {
    ensureCompleteProfile();
    setSelectedCompanyId(companyId);
    setPreviewStage('dashboard');
    setActiveTab('companies');
    setIsResponsiveContextOpen(false);
    walkthrough.reconcileToWorkspace({ stage: 'dashboard', tab: 'companies' });
  };

  const handleFindContacts = (companyId?: string) => {
    ensureCompleteProfile();
    setContactCompanyFilterId(companyId ?? null);
    setPreviewStage('dashboard');
    setActiveTab('contacts');
    setIsResponsiveContextOpen(false);
    walkthrough.reconcileToWorkspace({ stage: 'dashboard', tab: 'contacts' });
  };

  const handleContactSelect = (contact: ProfessionalContact) => {
    ensureCompleteProfile();
    setSelectedContact(contact);
    setSelectedCompanyId(contact.companyId);
    setPreviewStage('dashboard');
    setActiveTab('outreach');
    walkthrough.reconcileToWorkspace({ stage: 'dashboard', tab: 'outreach' });
  };

  const handleOpenProfileEditor = () => {
    ensureCompleteProfile();
    setPreviewStage('dashboard');
    setActiveTab('radar');
    setShowProfileEditor((prev) => !prev);
    walkthrough.reconcileToWorkspace({
      stage: 'dashboard',
      tab: 'radar',
      radarFilter,
    });
  };

  const handleSelectSidebarTab = (tab: SidebarTab) => {
    ensureCompleteProfile();
    setPreviewStage('dashboard');
    if (tab === 'contacts') {
      setContactCompanyFilterId(null);
    }
    setActiveTab(tab);
    walkthrough.reconcileToWorkspace({
      stage: 'dashboard',
      tab,
      radarFilter,
      trackerSubTab,
    });
  };

  const contextStatusSummary = (() => {
    if (previewStage === 'setup') {
      return 'Step 1: Capturing skills, preferred role, locations & experience to personalise discovery';
    }
    if (activeTab === 'radar') {
      return `${selectedEvaluated.opportunity.companyName} · ${selectedEvaluated.opportunity.evidence.classificationLabel}`;
    }
    if (activeTab === 'confirmed_jobs') {
      return `Showing ${confirmedJobsCount} confirmed job openings matched to ${userProfile.name}`;
    }
    if (activeTab === 'companies') {
      return `Company Intelligence: ${activeCompanyProfile.name}`;
    }
    if (activeTab === 'contacts') {
      return `Contact Discovery: ${contactCompanyFilterId ? activeCompanyProfile.name : 'All sample engineering leaders'
        }`;
    }
    if (activeTab === 'outreach') {
      return `Outreach Editor: Reviewing personalised draft for ${selectedContact.name} (${selectedContact.company})`;
    }
    if (activeTab === 'saved') {
      return `Saved Opportunities: ${savedCount} bookmarked for monitoring or application`;
    }
    return 'My Career Tracker: Tracking opportunities, applications & outreach activity';
  })();

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-16 min-[420px]:pt-36 min-[420px]:pb-20 sm:pt-40 sm:pb-24 md:pt-48 md:pb-28 lg:pt-56 lg:pb-32 overflow-hidden bg-black text-white text-center">
      {/* ============================================================
          1. Cosmic Violet & Electric Indigo Aura (Signature Aesthetic)
      ============================================================= */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none">
        <div className="absolute inset-0 bg-black" />

        <div
          className="absolute -left-28 bottom-8 sm:bottom-20 w-[480px] sm:w-[720px] h-[420px] sm:h-[600px] rounded-full opacity-75 blur-[95px] sm:blur-[140px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #3B82F6 0%, #1D4ED8 55%, transparent 75%)',
          }}
        />

        <div
          className="absolute -right-28 bottom-12 sm:bottom-24 w-[520px] sm:w-[760px] h-[460px] sm:h-[640px] rounded-full opacity-70 blur-[100px] sm:blur-[145px] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #D946EF 0%, #A855F7 50%, #7C3AED 75%, transparent 85%)',
          }}
        />

        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-4 w-[600px] sm:w-[960px] h-[360px] sm:h-[480px] rounded-full opacity-65 blur-[85px] sm:blur-[125px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, #7928CA 0%, #4F46E5 45%, transparent 75%)',
          }}
        />

        <div
          className="absolute inset-0 bg-cover bg-bottom-left sm:bg-bottom bg-no-repeat mix-blend-screen opacity-80"
          style={{
            backgroundImage: 'url(/hero-flame.webp)',
            filter: 'contrast(120%) saturate(135%) hue-rotate(258deg)',
          }}
        />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #000000 0%, #000000 32%, rgba(0,0,0,0.85) 45%, transparent 68%)',
          }}
        />

        <div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none opacity-50 blur-xl"
          style={{
            background: 'linear-gradient(to top, rgba(121, 40, 202, 0.45) 0%, rgba(59, 130, 246, 0.3) 50%, transparent 100%)',
          }}
        />

        <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none bg-noise-grain" />
      </div>

      <div className="mx-auto w-full max-w-[1360px] relative z-10 text-center">
        {/* Minimal Centered Hero Header */}
        <div className="mx-auto w-full max-w-5xl flex flex-col items-center text-center">
          {/* Mobile Hero Announcement Pill */}
          <div className="md:hidden inline-flex items-center justify-center gap-1.5 min-[360px]:gap-2 rounded-full border border-white/[0.12] bg-[#0c0c10]/90 px-2.5 min-[360px]:px-3 py-1.5 mb-5 max-w-full">
            <span className="size-1.5 rounded-full bg-site-blue-400 shrink-0" />
            <span className="text-[9.5px] min-[360px]:text-[10.5px] font-mono tracking-[0.06em] min-[360px]:tracking-[0.12em] uppercase text-zinc-200 whitespace-nowrap">
              First 50 Founding Members · India-first
            </span>
          </div>

          <h1 className="font-[510] tracking-[-0.03em] font-sans text-[clamp(1.625rem,6.8vw,2.125rem)] sm:text-[46px] md:text-[50px] lg:text-[56px] xl:text-[62px] leading-[1.12] sm:leading-[1.09] text-white w-full max-w-[340px] min-[390px]:max-w-[380px] min-[430px]:max-w-[428px] min-[480px]:max-w-[520px] sm:max-w-none mx-auto text-center text-balance">
            Your next opportunity might <br className="hidden sm:block" />
            start before the job post.
          </h1>

          <p className="mt-4 sm:mt-5 w-full max-w-[320px] min-[390px]:max-w-[360px] min-[430px]:max-w-[410px] min-[480px]:max-w-[480px] sm:max-w-2xl mx-auto text-center text-[14px] min-[414px]:text-[15px] sm:text-[17px] font-[460] md:font-normal text-white md:text-zinc-400 leading-[1.6] font-sans text-balance [text-shadow:0_1px_4px_rgba(0,0,0,0.9),0_2px_14px_rgba(0,0,0,0.85)] md:[text-shadow:none]">
            Discover confirmed openings, spot early hiring signals, <br className="hidden sm:block" />
            and reach decision-makers with personalized outreach.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col min-[440px]:flex-row items-stretch min-[440px]:items-center justify-center gap-2.5 sm:gap-3 w-full max-w-[310px] min-[390px]:max-w-[330px] min-[440px]:max-w-none mx-auto">
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex shrink-0 transform-gpu items-center justify-center gap-1.5 text-sm font-[510] tracking-[-0.011em] whitespace-nowrap rounded-full bg-white text-black hover:bg-neutral-100 active:scale-97 h-11 min-[440px]:h-10 px-6 transition-all duration-150 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
            >
              <span>Get Early Access</span>
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#capabilities')}
              className="inline-flex shrink-0 transform-gpu items-center justify-center gap-1.5 text-sm font-[510] tracking-[-0.011em] whitespace-nowrap rounded-full border border-white/20 bg-black text-white hover:border-white/40 hover:bg-white/[0.04] active:scale-97 h-11 min-[440px]:h-10 px-5 transition-all duration-150 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black group"
            >
              <span>See How It Works</span>
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Mobile Complimentary Early-Access Note */}
            <p className="md:hidden mt-5 flex flex-col min-[640px]:flex-row items-center justify-center gap-y-0.5 gap-x-2 text-center text-[11.5px] font-mono font-medium text-white tracking-[-0.01em] max-w-[320px] min-[390px]:max-w-none mx-auto leading-relaxed [text-shadow:0_1px_3px_rgba(0,0,0,0.95),0_2px_12px_rgba(0,0,0,0.9)]">
              <span className="min-[390px]:whitespace-nowrap">Complimentary early access for the first 50 members</span>
              <span className="hidden min-[640px]:inline text-white/70" aria-hidden="true">·</span>
              <span className="min-[390px]:whitespace-nowrap">Open to all experience levels</span>
            </p>
        </div>

        {/* ============================================================
            2. Guided Interactive Product Preview Window (Tablet & Desktop only)
            Profile Setup → Discover → Company → Contacts → Outreach → Track
        ============================================================= */}
        <div
          ref={previewCanvasRef}
          onMouseEnter={() => walkthrough.setHovered(true)}
          onMouseLeave={() => walkthrough.setHovered(false)}
          onPointerDown={(e) => {
            if (e.pointerType !== 'mouse') {
              walkthrough.notifyTouchInteraction();
            }
          }}
          className="hidden md:block relative mx-auto mt-12 lg:mt-16 w-full max-w-6xl xl:max-w-7xl rounded-2xl p-1 sm:p-1.5 pt-0 text-left border border-white/10 bg-[#161616]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
          style={{
            boxShadow: '0 25px 70px -15px rgba(121, 40, 202, 0.3), 0 0 100px -20px rgba(59, 130, 246, 0.2)',
          }}
        >
          {/* Element-Measured Smooth Cursor Overlay */}
          <WalkthroughCursor
            containerRef={previewCanvasRef}
            targetId={walkthrough.cursorTargetId}
            visible={walkthrough.cursorVisible}
            isClicking={walkthrough.isClicking}
            anchor={walkthrough.cursorAnchor}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-20"
          />

          {/* Titlebar */}
          <div className="flex min-h-10 shrink-0 items-center justify-between gap-2 px-3 sm:px-3.5 py-1.5 border-b border-border/80 bg-[#111111] rounded-t-xl select-none">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="size-2.5 rounded-full" style={{ background: '#ff5f57' }} />
              <span className="size-2.5 rounded-full" style={{ background: '#febc2e' }} />
              <span className="size-2.5 rounded-full" style={{ background: '#28c840' }} />
            </div>

            {previewStage === 'dashboard' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsResponsiveContextOpen((prev) => !prev);
                }}
                className="lg:hidden inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#1d1d1d] border border-white/10 text-[10px] text-gray-200 cursor-pointer shrink-0"
              >
                <PanelRightOpen className="size-3 text-site-blue-400" />
                <span>Context</span>
              </button>
            )}
          </div>

          {/* Inner App Canvas */}
          <div className="relative bg-[#0c0c0c] text-xs overflow-hidden md:h-[600px] lg:h-[670px]">

            {previewStage === 'setup' ? (
              /* Scene 1 & Scene 2: Clean Career Profile Setup */
              <div className="w-full h-full overflow-y-auto">
                <ProfileSetupView
                  profile={userProfile}
                  onProfileChange={(updated) => {
                    setUserProfile(updated);
                  }}
                  onActivateRadar={handleUserActivateRadar}
                  skillTypingDraft={walkthrough.skillTypingDraft}
                  focusedField={walkthrough.focusedSetupField}
                  isActivating={walkthrough.isActivatingRadar}
                  experienceSelected={walkthrough.experienceSelected}
                />
              </div>
            ) : (
              /* Scene 3 – Scene 6: 3-Column Opportunity Radar Workspace */
              <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                {/* Left Sidebar: Navigation */}
                <aside className="hidden md:flex md:col-span-4 lg:col-span-3 flex-col border-r border-border/70 bg-[#0f0f0f] p-3 text-muted-foreground select-none shrink-0 h-full overflow-y-auto">
                  <div className="flex items-center justify-between pb-3 border-b border-border/60 shrink-0">
                    <div className="flex items-center gap-1.5 font-medium text-white px-2 py-1 rounded-lg border border-border bg-[#191919]">
                      <span className="size-2 rounded-full bg-site-blue-500" />
                      <span className="font-semibold tracking-tight">Earlynix</span>
                      <ChevronDown className="size-3 text-muted-foreground opacity-70" />
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="p-1 rounded hover:bg-secondary relative">
                        <Bell className="size-3 text-muted-foreground" />
                        <span className="absolute top-1 right-1 size-1.5 rounded-full bg-site-blue-400" />
                      </span>
                      <span className="p-1 rounded hover:bg-secondary">
                        <PanelLeftClose className="size-3 text-muted-foreground" />
                      </span>
                    </div>
                  </div>

                  {/* Sidebar Navigation Groups */}
                  <div className="mt-3 space-y-3.5">
                    <div>
                      <p className="px-2 pb-1.5 text-[9px] font-mono tracking-widest text-muted-foreground/80 uppercase">
                        Opportunity Discovery
                      </p>
                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={() => handleSelectSidebarTab('radar')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'radar'
                              ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Radar className="size-3.5 text-site-blue-400 shrink-0" />
                            <span className="truncate">Opportunity Radar</span>
                          </div>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-site-blue-500/15 text-site-blue-300 font-semibold shrink-0">
                            {evaluatedOpportunities.length}
                          </span>
                        </button>

                        <button
                          type="button"
                          data-walkthrough-target="sidebar-confirmed-jobs"
                          onClick={() => handleSelectSidebarTab('confirmed_jobs')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'confirmed_jobs'
                              ? 'bg-[#222222] text-white font-medium border border-emerald-500/35'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Briefcase className="size-3.5 text-emerald-400 shrink-0" />
                            <span className="truncate">Confirmed Jobs</span>
                          </div>
                          <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                            {confirmedJobsCount} open
                          </span>
                        </button>

                        <button
                          type="button"
                          data-walkthrough-target="sidebar-companies"
                          onClick={() => handleSelectSidebarTab('companies')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'companies'
                              ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Building2 className="size-3.5 text-site-blue-400 shrink-0" />
                            <span className="truncate">Companies</span>
                          </div>
                          <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                            {SAMPLE_COMPANIES.length}
                          </span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <p className="px-2 pb-1.5 text-[9px] font-mono tracking-widest text-muted-foreground/80 uppercase">
                        People &amp; Outreach
                      </p>
                      <div className="space-y-1">
                        <button
                          type="button"
                          data-walkthrough-target="sidebar-contacts"
                          onClick={() => handleSelectSidebarTab('contacts')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'contacts'
                              ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Users className="size-3.5 text-site-blue-400 shrink-0" />
                            <span className="truncate">Contact Discovery</span>
                          </div>
                          <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                            {SAMPLE_PROFESSIONAL_CONTACTS.length}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectSidebarTab('outreach')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'outreach'
                              ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Send className="size-3.5 text-site-blue-400 shrink-0" />
                            <span className="truncate">Outreach</span>
                          </div>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-site-blue-500/15 text-site-blue-300 shrink-0">
                            Draft
                          </span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <p className="px-2 pb-1.5 text-[9px] font-mono tracking-widest text-muted-foreground/80 uppercase">
                        My Career
                      </p>
                      <div className="space-y-1">
                        <button
                          type="button"
                          data-walkthrough-target="sidebar-tracker"
                          onClick={() => handleSelectSidebarTab('tracker')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'tracker'
                              ? 'bg-[#222222] text-white font-medium border border-site-blue-500/40'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <TrendingUp className="size-3.5 text-site-blue-400 shrink-0" />
                            <span className="truncate">Applications</span>
                          </div>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-semibold shrink-0">
                            2 active
                          </span>
                        </button>

                        <button
                          type="button"
                          data-walkthrough-target="sidebar-saved"
                          onClick={() => handleSelectSidebarTab('saved')}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${activeTab === 'saved'
                              ? 'bg-[#222222] text-white font-medium border border-amber-500/35'
                              : 'hover:bg-[#1a1a1a] text-muted-foreground'
                            }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <Bookmark className="size-3.5 text-amber-300 shrink-0" />
                            <span className="truncate">Saved Opportunities</span>
                          </div>
                          <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                            {savedCount} saved
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Candidate Profile Section */}
                  <button
                    type="button"
                    data-walkthrough-target="nav-profile-target"
                    onClick={handleOpenProfileEditor}
                    className="mt-auto pt-3 border-t border-border/60 flex items-center gap-2 text-left hover:opacity-90 transition-opacity cursor-pointer"
                    title="View or customize career profile"
                  >
                    <span className="size-7 rounded-full bg-[#222222] border border-white/10 flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
                      {userProfile.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-white truncate">{userProfile.name}</p>
                      <p className="text-[9px] text-emerald-400 font-mono truncate">
                        {userProfile.preferredLocations.slice(0, 2).join(', ')} ·{' '}
                        {userProfile.experience.years}y exp
                      </p>
                    </div>
                    <span className="text-muted-foreground text-xs">›</span>
                  </button>
                </aside>

                {/* Center Main Work Canvas */}
                <div className="col-span-12 md:col-span-8 lg:col-span-6 flex flex-col bg-[#0c0c0c] p-3 sm:p-4 justify-between min-w-0 md:h-full md:overflow-hidden">
                  {/* Mobile Navigation Strip */}
                  <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-2 mb-2 border-b border-white/5 scrollbar-none shrink-0">
                    <button
                      type="button"
                      data-walkthrough-target="nav-profile-target"
                      onClick={() => handleJourneyPillClick('setup')}
                      className="px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors cursor-pointer text-muted-foreground bg-[#141414]"
                    >
                      Profile
                    </button>
                    {(
                      [
                        { id: 'radar', label: 'Radar' },
                        { id: 'confirmed_jobs', label: 'Jobs', target: 'sidebar-confirmed-jobs' },
                        { id: 'companies', label: 'Companies', target: 'sidebar-companies' },
                        { id: 'contacts', label: 'Contacts', target: 'sidebar-contacts' },
                        { id: 'outreach', label: 'Outreach' },
                        { id: 'tracker', label: 'Applications', target: 'sidebar-tracker' },
                        { id: 'saved', label: `Saved (${savedCount})`, target: 'sidebar-saved' },
                      ] as Array<{ id: SidebarTab; label: string; target?: string }>
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        data-walkthrough-target={tab.target}
                        onClick={() => handleSelectSidebarTab(tab.id)}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-medium whitespace-nowrap transition-colors cursor-pointer ${activeTab === tab.id
                            ? 'bg-[#222] text-white border border-site-blue-500/40'
                            : 'text-muted-foreground bg-[#141414]'
                          }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Dynamic View Container */}
                  <div className="flex-1 min-h-0 md:overflow-y-auto md:pr-1">
                    {(activeTab === 'radar' ||
                      activeTab === 'confirmed_jobs' ||
                      activeTab === 'saved') && (
                        <DiscoveryFeedView
                          profile={userProfile}
                          onProfileChange={(updated) => {
                            setUserProfile(updated);
                          }}
                          evaluatedOpportunities={evaluatedOpportunities}
                          selectedOpportunityId={selectedEvaluated.opportunity.id}
                          onSelectOpportunity={handleSelectOpportunity}
                          savedIds={savedIds}
                          onToggleSave={handleToggleSave}
                          mode={
                            activeTab === 'confirmed_jobs'
                              ? 'confirmed_jobs'
                              : activeTab === 'saved'
                                ? 'saved'
                                : 'radar'
                          }
                          categoryFilter={
                            activeTab === 'confirmed_jobs'
                              ? 'confirmed_job'
                              : activeTab === 'saved'
                                ? 'all'
                                : radarFilter
                          }
                          onCategoryFilterChange={(next) => {
                            setRadarFilter(next);
                            if (activeTab === 'radar') {
                              walkthrough.reconcileToWorkspace({
                                stage: 'dashboard',
                                tab: 'radar',
                                radarFilter: next,
                              });
                            }
                          }}
                          showProfileEditor={showProfileEditor}
                          onToggleProfileEditor={() => {
                            setShowProfileEditor((prev) => !prev);
                          }}
                        />
                      )}

                    {activeTab === 'companies' && (
                      <CompanyIntelligenceView
                        selectedCompany={activeCompanyProfile}
                        onSelectCompany={(id) => {
                          setSelectedCompanyId(id);
                        }}
                        onSelectOpportunity={handleSelectOpportunity}
                        onFindContacts={handleFindContacts}
                        onStartOutreach={() => handleSelectSidebarTab('outreach')}
                        onExploreOpportunities={() => handleSelectSidebarTab('radar')}
                        externalSaveCompanyTick={walkthrough.companySaveTick}
                      />
                    )}

                    {activeTab === 'contacts' && (
                      <ContactDiscoveryView
                        companyFilterId={contactCompanyFilterId}
                        onClearCompanyFilter={() => {
                          setContactCompanyFilterId(null);
                        }}
                        activeCategory={contactCategory}
                        onCategoryChange={(cat) => {
                          setContactCategory(cat);
                        }}
                        onSelectContactForOutreach={handleContactSelect}
                        onExploreCompany={handleExploreCompany}
                      />
                    )}

                    {activeTab === 'outreach' && (
                      <OutreachEditorView
                        initialContact={selectedContact}
                        profile={userProfile}
                        externalSaveTick={walkthrough.outreachSaveTick}
                        externalEditTick={walkthrough.outreachEditTick}
                        externalCopyTick={walkthrough.outreachCopyTick}
                        onNavigateToTracker={() => handleSelectSidebarTab('tracker')}
                        onViewContacts={() => handleSelectSidebarTab('contacts')}
                      />
                    )}

                    {activeTab === 'tracker' && (
                      <TrackerView
                        onOpenOutreach={() => handleSelectSidebarTab('outreach')}
                        onExploreRadar={() => handleSelectSidebarTab('radar')}
                        savedOpportunitiesCount={savedCount}
                        highlightedRecordId={walkthrough.highlightedTrackerRecordId}
                        activeSubTab={trackerSubTab}
                        onSubTabChange={(sub) => {
                          setTrackerSubTab(sub);
                          walkthrough.reconcileToWorkspace({
                            stage: 'dashboard',
                            tab: 'tracker',
                            trackerSubTab: sub,
                          });
                        }}
                        externalAppStatusTick={walkthrough.trackerAppStatusTick}
                      />
                    )}
                  </div>

                  {/* Mobile / Tablet Inline Opportunity Context Section */}
                  {isResponsiveContextOpen && (
                    <div className="lg:hidden mt-3 pt-3 border-t border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-site-blue-300">
                          Selected Opportunity Details
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setIsResponsiveContextOpen(false);
                          }}
                          className="p-1 rounded bg-[#1a1a1a] border border-white/10 text-muted-foreground hover:text-white cursor-pointer"
                          aria-label="Close context details"
                        >
                          <X className="size-3" />
                        </button>
                      </div>
                      <div className="max-h-[260px] lg:max-h-[420px] overflow-y-auto pr-1">
                        <OpportunityContextPanel
                          evaluated={selectedEvaluated}
                          company={selectedContextCompany}
                          isSaved={!!savedIds[selectedEvaluated.opportunity.id]}
                          onToggleSave={(id) => handleToggleSave(id)}
                          onExploreCompany={handleExploreCompany}
                          onFindContacts={handleFindContacts}
                          onSelectOpportunity={handleSelectOpportunity}
                          allOpportunities={SAMPLE_OPPORTUNITIES}
                        />
                      </div>
                    </div>
                  )}

                  {/* Bottom Context Status Bar */}
                  <div className="pt-2 mt-2 border-t border-white/5 shrink-0">
                    <div className="rounded-xl border border-white/10 bg-[#131313] p-2 sm:p-2.5 flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                      <div className="flex items-center gap-2 truncate">
                        <Radar className="size-3 text-site-blue-400 shrink-0" />
                        <span className="truncate text-gray-300 font-mono text-[10px]">
                          {contextStatusSummary}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectSidebarTab(activeTab === 'tracker' ? 'radar' : 'tracker')
                        }
                        className="shrink-0 px-2 py-1 rounded bg-[#202020] hover:bg-[#282828] text-white text-[10px] font-medium border border-white/10 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <span>{activeTab === 'tracker' ? 'Radar' : 'Applications'}</span>
                        <ArrowRight className="size-2.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Panel: Opportunity Context (Desktop) */}
                <aside className="hidden lg:flex lg:col-span-3 flex-col border-l border-border/70 bg-[#0f0f0f] p-3 text-muted-foreground overflow-y-auto h-full shrink-0">
                  <OpportunityContextPanel
                    evaluated={selectedEvaluated}
                    company={selectedContextCompany}
                    isSaved={!!savedIds[selectedEvaluated.opportunity.id]}
                    onToggleSave={(id) => handleToggleSave(id)}
                    onExploreCompany={handleExploreCompany}
                    onFindContacts={handleFindContacts}
                    onSelectOpportunity={handleSelectOpportunity}
                    allOpportunities={SAMPLE_OPPORTUNITIES}
                  />
                </aside>
              </div>
            )}
          </div>

          {/* Dashboard Footer */}
          <div className="flex items-center justify-center py-2 px-4 bg-[#0e0e0e] border-t border-white/5 text-[10px] text-muted-foreground select-none rounded-b-xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-muted-foreground/80">
              <span className="size-1.5 rounded-full bg-site-blue-400" />
              <span>Sample Data</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
