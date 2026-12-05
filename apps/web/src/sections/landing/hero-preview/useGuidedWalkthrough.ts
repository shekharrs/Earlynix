import { useEffect, useState, useCallback, useRef } from 'react';
import {
  DEFAULT_USER_PROFILE,
  EMPTY_WALKTHROUGH_PROFILE,
  UserCareerProfile,
} from './heroPreviewData';
import { CategoryFilter } from './DiscoveryFeedView';
import { TrackerSubTab } from './TrackerView';

export type WalkthroughScene =
  | 'profile_setup'
  | 'activating_radar'
  | 'opportunity_radar'
  | 'confirmed_jobs'
  | 'company'
  | 'contacts'
  | 'outreach'
  | 'track'
  | 'saved';

export type PreviewStage = 'setup' | 'dashboard';

export type WalkthroughTab =
  | 'radar'
  | 'confirmed_jobs'
  | 'companies'
  | 'contacts'
  | 'outreach'
  | 'tracker'
  | 'saved';

export interface ReconcileWorkspaceInput {
  stage: PreviewStage;
  tab?: WalkthroughTab;
  radarFilter?: CategoryFilter;
  trackerSubTab?: TrackerSubTab;
  actionHint?: 'view_details' | 'save';
}

interface UseGuidedWalkthroughOptions {
  containerRef: React.RefObject<HTMLElement | null>;
  onStageChange: (stage: PreviewStage) => void;
  onTabChange: (tab: WalkthroughTab) => void;
  onProfileUpdate: (profile: UserCareerProfile) => void;
  onSelectOpportunity: (opportunityId: string, openResponsiveContext?: boolean) => void;
  onSelectCompany: (companyId: string) => void;
  onFilterContactsByCompany: (companyId: string | null) => void;
  onRadarFilterChange: (filter: CategoryFilter) => void;
  onSaveOpportunityById: (opportunityId: string, saved: boolean) => void;
  onContactCategoryChange: (category: string) => void;
  onTrackerSubTabChange: (subTab: TrackerSubTab) => void;
}

export interface WalkthroughState {
  scene: WalkthroughScene;
  isPlaying: boolean;
  isPaused: boolean;
  isPointerInside: boolean;
  isTransitioning: boolean;
  prefersReducedMotion: boolean;
  cursorVisible: boolean;
  cursorTargetId: string | null;
  cursorAnchor: { x: number; y: number };
  isClicking: boolean;
  focusedSetupField: 'name' | 'skills' | 'role' | 'locations' | 'experience' | 'submit' | null;
  skillTypingDraft: string;
  experienceSelected: boolean;
  isActivatingRadar: boolean;
  companySaveTick: number;
  outreachEditTick: number;
  outreachSaveTick: number;
  outreachCopyTick: number;
  trackerAppStatusTick: number;
  highlightedTrackerRecordId: string | null;
  reconcileToWorkspace: (input: ReconcileWorkspaceInput) => void;
  notifyTouchInteraction: () => void;
  setHovered: (hovered: boolean) => void;
}

interface TimelineAction {
  atMs: number;
  run: () => void;
}

const SAMPLE_NAME = 'Shekhar Thakur';
const TOTAL_CYCLE_MS = 38300;
const TICK_INTERVAL_MS = 40;
const TOUCH_RESUME_DELAY_MS = 4500;
const DESKTOP_TABLET_QUERY = '(min-width: 768px)';

export function useGuidedWalkthrough(
  options: UseGuidedWalkthroughOptions
): WalkthroughState {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const { containerRef } = options;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Preview is hidden below md (768px); suspend all walkthrough timers & cursor updates on mobile
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return true;
    return window.matchMedia(DESKTOP_TABLET_QUERY).matches;
  });

  // Independent interaction & visibility states
  const [isInView, setIsInView] = useState<boolean>(true);
  const [isPointerInside, setIsPointerInside] = useState<boolean>(false);
  const [isTouchIdlePaused, setIsTouchIdlePaused] = useState<boolean>(false);

  // Walkthrough stage & cursor state (separate from active workspace state)
  const [scene, setScene] = useState<WalkthroughScene>(() =>
    prefersReducedMotion ? 'opportunity_radar' : 'profile_setup'
  );
  const [cursorTargetId, setCursorTargetId] = useState<string | null>(null);
  const [cursorAnchor, setCursorAnchor] = useState<{ x: number; y: number }>({
    x: 0.55,
    y: 0.58,
  });
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [focusedSetupField, setFocusedSetupField] = useState<
    'name' | 'skills' | 'role' | 'locations' | 'experience' | 'submit' | null
  >(null);
  const [skillTypingDraft, setSkillTypingDraft] = useState<string>('');
  const [experienceSelected, setExperienceSelected] = useState<boolean>(
    prefersReducedMotion
  );
  const [isActivatingRadar, setIsActivatingRadar] = useState<boolean>(false);
  const [companySaveTick, setCompanySaveTick] = useState<number>(0);
  const [outreachEditTick, setOutreachEditTick] = useState<number>(0);
  const [outreachSaveTick, setOutreachSaveTick] = useState<number>(0);
  const [outreachCopyTick, setOutreachCopyTick] = useState<number>(0);
  const [trackerAppStatusTick, setTrackerAppStatusTick] = useState<number>(0);
  const [highlightedTrackerRecordId, setHighlightedTrackerRecordId] = useState<
    string | null
  >(null);

  const elapsedMsRef = useRef<number>(-1);
  const lastFrameTimeRef = useRef<number>(0);
  const touchIdleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const actionsRef = useRef<TimelineAction[] | null>(null);
  const draftProfileRef = useRef<UserCareerProfile>({ ...EMPTY_WALKTHROUGH_PROFILE });

  // Build single declarative timeline table once
  if (!actionsRef.current) {
    const list: TimelineAction[] = [];
    const at = (atMs: number, run: () => void) => list.push({ atMs, run });
    const clickAt = (atMs: number) => {
      at(atMs, () => setIsClicking(true));
      at(atMs + 220, () => setIsClicking(false));
    };

    // ---- STAGE 1: PROFILE SETUP (0ms – 7900ms) ----
    at(0, () => {
      const opts = optionsRef.current;
      draftProfileRef.current = {
        ...EMPTY_WALKTHROUGH_PROFILE,
        skills: { ...EMPTY_WALKTHROUGH_PROFILE.skills, primary: [] },
        preferredRoles: [],
        preferredLocations: [],
      };
      setScene('profile_setup');
      opts.onStageChange('setup');
      opts.onTabChange('radar');
      opts.onRadarFilterChange('all');
      opts.onFilterContactsByCompany(null);
      opts.onContactCategoryChange('all');
      opts.onTrackerSubTabChange('overview');
      opts.onSaveOpportunityById('opp-kubescale-console', false);
      setIsActivatingRadar(false);
      setExperienceSelected(false);
      setHighlightedTrackerRecordId(null);
      setSkillTypingDraft('');
      setFocusedSetupField(null);
      opts.onProfileUpdate(draftProfileRef.current);
    });

    at(200, () => {
      setCursorAnchor({ x: 0.35, y: 0.55 });
      setCursorTargetId('profile-name-input');
    });
    clickAt(640);
    at(700, () => setFocusedSetupField('name'));

    for (let i = 1; i <= SAMPLE_NAME.length; i++) {
      const slice = SAMPLE_NAME.slice(0, i);
      at(740 + i * 50, () => {
        draftProfileRef.current = { ...draftProfileRef.current, name: slice };
        optionsRef.current.onProfileUpdate(draftProfileRef.current);
      });
    }

    // Skills: React, TypeScript, Next.js typed + Node.js, PostgreSQL, Docker chips
    at(1580, () => {
      setFocusedSetupField(null);
      setCursorAnchor({ x: 0.38, y: 0.55 });
      setCursorTargetId('profile-skill-input');
    });
    clickAt(1950);
    at(2020, () => setFocusedSetupField('skills'));

    at(2120, () => setSkillTypingDraft('Rea'));
    at(2260, () => setSkillTypingDraft('React'));
    at(2400, () => {
      setSkillTypingDraft('');
      draftProfileRef.current = {
        ...draftProfileRef.current,
        skills: { ...draftProfileRef.current.skills, primary: ['React'] },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(2540, () => setSkillTypingDraft('Type'));
    at(2680, () => setSkillTypingDraft('TypeScript'));
    at(2820, () => {
      setSkillTypingDraft('');
      draftProfileRef.current = {
        ...draftProfileRef.current,
        skills: {
          ...draftProfileRef.current.skills,
          primary: ['React', 'TypeScript'],
        },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(2960, () => setSkillTypingDraft('Next'));
    at(3100, () => setSkillTypingDraft('Next.js'));
    at(3240, () => {
      setSkillTypingDraft('');
      draftProfileRef.current = {
        ...draftProfileRef.current,
        skills: {
          ...draftProfileRef.current.skills,
          primary: ['React', 'TypeScript', 'Next.js'],
        },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(3380, () => {
      setCursorAnchor({ x: 0.52, y: 0.55 });
      setCursorTargetId('profile-skill-chip-Node.js');
    });
    clickAt(3620);
    at(3680, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        skills: {
          ...draftProfileRef.current.skills,
          primary: ['React', 'TypeScript', 'Next.js', 'Node.js'],
        },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(3780, () => setCursorTargetId('profile-skill-chip-PostgreSQL'));
    clickAt(4000);
    at(4060, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        skills: {
          ...draftProfileRef.current.skills,
          primary: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL'],
        },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(4160, () => setCursorTargetId('profile-skill-chip-Docker'));
    clickAt(4380);
    at(4440, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        skills: {
          ...draftProfileRef.current.skills,
          primary: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
        },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    // Preferred Roles: Frontend Engineer, Full Stack Engineer
    at(4580, () => {
      setFocusedSetupField('role');
      setCursorTargetId('profile-role-Frontend Engineer');
    });
    clickAt(4840);
    at(4900, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        preferredRoles: ['Frontend Engineer'],
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(5000, () => setCursorTargetId('profile-role-Full Stack Engineer'));
    clickAt(5240);
    at(5300, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        preferredRoles: ['Frontend Engineer', 'Full Stack Engineer'],
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    // Preferred Locations: Bengaluru, Pune
    at(5440, () => {
      setFocusedSetupField('locations');
      setCursorTargetId('profile-loc-Bengaluru');
    });
    clickAt(5700);
    at(5760, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        preferredLocations: ['Bengaluru'],
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    at(5860, () => setCursorTargetId('profile-loc-Pune'));
    clickAt(6080);
    at(6140, () => {
      draftProfileRef.current = {
        ...draftProfileRef.current,
        preferredLocations: ['Bengaluru', 'Pune'],
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    // Experience: 2 years
    at(6240, () => {
      setFocusedSetupField('experience');
      setCursorTargetId('profile-exp-2');
    });
    clickAt(6480);
    at(6540, () => {
      setExperienceSelected(true);
      draftProfileRef.current = {
        ...draftProfileRef.current,
        experience: { ...draftProfileRef.current.experience, years: 2, level: 'Early Career' },
      };
      optionsRef.current.onProfileUpdate(draftProfileRef.current);
    });

    // Save profile & activate Radar
    at(6680, () => {
      setScene('activating_radar');
      setFocusedSetupField('submit');
      setCursorAnchor({ x: 0.5, y: 0.55 });
      setCursorTargetId('profile-submit-btn');
    });
    clickAt(7040);
    at(7100, () => {
      setIsActivatingRadar(true);
      optionsRef.current.onProfileUpdate(DEFAULT_USER_PROFILE);
    });

    // ---- STAGE 2: OPPORTUNITY RADAR + FILTERS + SAVE + CONTEXT + CONFIRMED JOBS (7900ms – 17900ms) ----
    at(7900, () => {
      setIsActivatingRadar(false);
      setFocusedSetupField(null);
      setScene('opportunity_radar');
      optionsRef.current.onStageChange('dashboard');
      optionsRef.current.onTabChange('radar');
      optionsRef.current.onRadarFilterChange('all');
      optionsRef.current.onSelectOpportunity('opp-paymesh-frontend', false);
      setCursorAnchor({ x: 0.35, y: 0.55 });
      setCursorTargetId('radar-profile-summary');
    });

    at(8900, () => {
      setCursorAnchor({ x: 0.5, y: 0.55 });
      setCursorTargetId('radar-filter-strong_evidence');
    });
    clickAt(9400);
    at(9460, () => optionsRef.current.onRadarFilterChange('strong_evidence'));

    at(10100, () => setCursorTargetId('radar-filter-early_signal'));
    clickAt(10600);
    at(10660, () => optionsRef.current.onRadarFilterChange('early_signal'));

    at(11300, () => setCursorTargetId('radar-filter-confirmed_job'));
    clickAt(11800);
    at(11860, () => optionsRef.current.onRadarFilterChange('confirmed_job'));

    at(12500, () => setCursorTargetId('radar-filter-all'));
    clickAt(13000);
    at(13060, () => optionsRef.current.onRadarFilterChange('all'));

    at(13600, () => setCursorTargetId('radar-save-opp-kubescale-console'));
    clickAt(14140);
    at(14200, () => optionsRef.current.onSaveOpportunityById('opp-kubescale-console', true));

    at(14650, () => setCursorTargetId('radar-view-details-opp-kubescale-console'));
    clickAt(15200);
    at(15260, () => optionsRef.current.onSelectOpportunity('opp-kubescale-console', true));

    at(16100, () => setCursorTargetId('sidebar-confirmed-jobs'));
    clickAt(16650);
    at(16720, () => {
      setScene('confirmed_jobs');
      optionsRef.current.onSelectOpportunity('opp-paymesh-frontend', false);
      optionsRef.current.onTabChange('confirmed_jobs');
    });

    // ---- STAGE 3: COMPANIES & COMPANY INTELLIGENCE (17900ms – 21200ms) ----
    at(17900, () => setCursorTargetId('sidebar-companies'));
    clickAt(18500);
    at(18580, () => {
      setScene('company');
      optionsRef.current.onSelectCompany('comp-kubescale');
      optionsRef.current.onTabChange('companies');
    });

    at(19450, () => setCursorTargetId('company-save-btn'));
    clickAt(20050);
    at(20120, () => setCompanySaveTick((t) => t + 1));

    // ---- STAGE 4: CONTACT DISCOVERY (21200ms – 24500ms) ----
    at(21200, () => setCursorTargetId('sidebar-contacts'));
    clickAt(21800);
    at(21880, () => {
      setScene('contacts');
      optionsRef.current.onFilterContactsByCompany('comp-kubescale');
      optionsRef.current.onTabChange('contacts');
    });

    at(22450, () => setCursorTargetId('contacts-filter-Engineering Managers'));
    clickAt(23000);
    at(23060, () => optionsRef.current.onContactCategoryChange('Engineering Managers'));

    at(23550, () => setCursorTargetId('contact-outreach-btn-contact-1'));
    clickAt(24100);
    at(24180, () => {
      setScene('outreach');
      optionsRef.current.onTabChange('outreach');
    });

    // ---- STAGE 5: OUTREACH EDITOR (24500ms – 28600ms) ----
    at(24950, () => {
      setCursorAnchor({ x: 0.45, y: 0.65 });
      setCursorTargetId('outreach-body-input');
    });
    clickAt(25500);
    at(25560, () => setOutreachEditTick((t) => t + 1));

    at(26250, () => {
      setCursorAnchor({ x: 0.55, y: 0.55 });
      setCursorTargetId('outreach-save-btn');
    });
    clickAt(26800);
    at(26860, () => setOutreachSaveTick((t) => t + 1));

    at(27400, () => setCursorTargetId('outreach-copy-btn'));
    clickAt(27950);
    at(28010, () => setOutreachCopyTick((t) => t + 1));

    // ---- STAGE 6: TRACK (ALL 4 TABS) + SAVED OPPORTUNITIES -> LOOP TO PROFILE ----
    at(28600, () => setCursorTargetId('sidebar-tracker'));
    clickAt(29200);
    at(29280, () => {
      setScene('track');
      optionsRef.current.onTrackerSubTabChange('overview');
      optionsRef.current.onTabChange('tracker');
    });

    at(29850, () => {
      setCursorAnchor({ x: 0.72, y: 0.52 });
      setCursorTargetId('tracker-highlight-record');
    });
    clickAt(30400);
    at(30460, () => setHighlightedTrackerRecordId('track-kubescale'));

    at(31100, () => {
      setCursorAnchor({ x: 0.5, y: 0.55 });
      setCursorTargetId('tracker-tab-applications');
    });
    clickAt(31650);
    at(31720, () => optionsRef.current.onTrackerSubTabChange('applications'));

    at(32250, () => setCursorTargetId('tracker-app-status-app-2'));
    clickAt(32800);
    at(32860, () => setTrackerAppStatusTick((t) => t + 1));

    at(33450, () => setCursorTargetId('tracker-tab-outreach'));
    clickAt(34000);
    at(34060, () => optionsRef.current.onTrackerSubTabChange('outreach'));

    at(34700, () => setCursorTargetId('tracker-tab-timeline'));
    clickAt(35250);
    at(35320, () => optionsRef.current.onTrackerSubTabChange('timeline'));

    at(35950, () => setCursorTargetId('sidebar-saved'));
    clickAt(36500);
    at(36580, () => {
      setScene('saved');
      optionsRef.current.onTabChange('saved');
    });

    at(37350, () => setCursorTargetId('nav-profile-target'));
    clickAt(37950);

    list.sort((a, b) => a.atMs - b.atMs);
    actionsRef.current = list;
  }

  // Listen to prefers-reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Listen to md (768px) viewport changes to suspend animation completely on mobile
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia(DESKTOP_TABLET_QUERY);
    setIsDesktopOrTablet(mq.matches);
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDesktopOrTablet(e.matches);
      if (!e.matches) {
        setIsClicking(false);
        setIsPointerInside(false);
        setIsTouchIdlePaused(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Observe whether preview container is in viewport (tablet & desktop only)
  useEffect(() => {
    if (!isDesktopOrTablet) {
      setIsInView(false);
      return;
    }
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }
    setIsInView(true);
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsInView(entries[0].isIntersecting);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [containerRef, isDesktopOrTablet]);

  // If reduced motion is active, keep a static complete dashboard state
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsClicking(false);
      setIsActivatingRadar(false);
      setCursorTargetId(null);
      setFocusedSetupField(null);
      setSkillTypingDraft('');
      setExperienceSelected(true);
      optionsRef.current.onProfileUpdate(DEFAULT_USER_PROFILE);
      optionsRef.current.onStageChange('dashboard');
      optionsRef.current.onTabChange('radar');
      optionsRef.current.onSelectOpportunity('opp-kubescale-console', false);
      setScene('opportunity_radar');
    }
  }, [prefersReducedMotion]);

  // Clean up touch idle timer on unmount only
  useEffect(() => {
    return () => {
      if (touchIdleTimerRef.current) {
        clearTimeout(touchIdleTimerRef.current);
      }
    };
  }, []);

  // Reconcile walkthrough state & timeline position to the visitor's active workspace
  // without restarting, destroying the dashboard, or overriding their selection.
  const reconcileToWorkspace = useCallback((input: ReconcileWorkspaceInput) => {
    setIsClicking(false);
    setIsActivatingRadar(false);
    setFocusedSetupField(null);
    setSkillTypingDraft('');
    setExperienceSelected(true);
    setHighlightedTrackerRecordId(null);

    if (input.stage === 'setup') {
      elapsedMsRef.current = 6650;
      setScene('profile_setup');
      setCursorAnchor({ x: 0.5, y: 0.55 });
      setCursorTargetId('profile-submit-btn');
      return;
    }

    const tab = input.tab ?? 'radar';

    if (tab === 'radar') {
      setScene('opportunity_radar');
      setCursorAnchor({ x: 0.5, y: 0.55 });
      if (input.actionHint === 'view_details') {
        elapsedMsRef.current = 16050;
        setCursorTargetId('sidebar-confirmed-jobs');
      } else if (input.actionHint === 'save') {
        elapsedMsRef.current = 14600;
        setCursorTargetId('radar-view-details-opp-kubescale-console');
      } else if (input.radarFilter === 'strong_evidence') {
        elapsedMsRef.current = 10050;
        setCursorTargetId('radar-filter-early_signal');
      } else if (input.radarFilter === 'early_signal') {
        elapsedMsRef.current = 11250;
        setCursorTargetId('radar-filter-confirmed_job');
      } else if (input.radarFilter === 'confirmed_job') {
        elapsedMsRef.current = 12450;
        setCursorTargetId('radar-filter-all');
      } else {
        elapsedMsRef.current = 8850;
        setCursorTargetId('radar-filter-strong_evidence');
      }
      return;
    }

    if (tab === 'confirmed_jobs') {
      elapsedMsRef.current = 17850;
      setScene('confirmed_jobs');
      setCursorAnchor({ x: 0.5, y: 0.55 });
      setCursorTargetId('sidebar-companies');
      return;
    }

    if (tab === 'companies') {
      elapsedMsRef.current = 19400;
      setScene('company');
      setCursorAnchor({ x: 0.55, y: 0.55 });
      setCursorTargetId('company-save-btn');
      return;
    }

    if (tab === 'contacts') {
      elapsedMsRef.current = 22400;
      setScene('contacts');
      setCursorAnchor({ x: 0.55, y: 0.55 });
      setCursorTargetId('contacts-filter-Engineering Managers');
      return;
    }

    if (tab === 'outreach') {
      elapsedMsRef.current = 24900;
      setScene('outreach');
      setCursorAnchor({ x: 0.45, y: 0.65 });
      setCursorTargetId('outreach-body-input');
      return;
    }

    if (tab === 'tracker') {
      setScene('track');
      const subTab = input.trackerSubTab ?? 'overview';
      if (subTab === 'applications') {
        elapsedMsRef.current = 32200;
        setCursorAnchor({ x: 0.5, y: 0.55 });
        setCursorTargetId('tracker-app-status-app-2');
      } else if (subTab === 'outreach') {
        elapsedMsRef.current = 34650;
        setCursorAnchor({ x: 0.5, y: 0.55 });
        setCursorTargetId('tracker-tab-timeline');
      } else if (subTab === 'timeline') {
        elapsedMsRef.current = 35900;
        setCursorAnchor({ x: 0.5, y: 0.55 });
        setCursorTargetId('sidebar-saved');
      } else {
        elapsedMsRef.current = 29800;
        setCursorAnchor({ x: 0.72, y: 0.52 });
        setCursorTargetId('tracker-highlight-record');
      }
      return;
    }

    if (tab === 'saved') {
      elapsedMsRef.current = 37300;
      setScene('saved');
      setCursorAnchor({ x: 0.5, y: 0.55 });
      setCursorTargetId('nav-profile-target');
    }
  }, []);

  // Touch-only temporary pause so mobile users can read/interact and resume after idle
  const notifyTouchInteraction = useCallback(() => {
    setIsTouchIdlePaused(true);
    setIsClicking(false);
    if (touchIdleTimerRef.current) {
      clearTimeout(touchIdleTimerRef.current);
    }
    touchIdleTimerRef.current = setTimeout(() => {
      setIsTouchIdlePaused(false);
    }, TOUCH_RESUME_DELAY_MS);
  }, []);

  const isPaused =
    prefersReducedMotion ||
    !isDesktopOrTablet ||
    !isInView ||
    isPointerInside ||
    isTouchIdlePaused;
  const isPlaying = !isPaused;
  const isTransitioning = isActivatingRadar || isClicking;

  // Single continuous delta-time clock (freezes cleanly while paused, resumes from reconciled position)
  useEffect(() => {
    if (!isPlaying) {
      setIsClicking(false);
      return;
    }

    lastFrameTimeRef.current = performance.now();

    const stepClock = () => {
      const now = performance.now();
      const rawDelta = now - lastFrameTimeRef.current;
      lastFrameTimeRef.current = now;

      const delta = Math.max(0, Math.min(rawDelta, 120));
      const prevElapsed = elapsedMsRef.current;
      let nextElapsed = prevElapsed < 0 ? 0 : prevElapsed + delta;

      const actions = actionsRef.current ?? [];
      for (const action of actions) {
        if (action.atMs > prevElapsed && action.atMs <= nextElapsed) {
          action.run();
        }
      }

      if (nextElapsed >= TOTAL_CYCLE_MS) {
        nextElapsed = -1;
      }
      elapsedMsRef.current = nextElapsed;
    };

    if (elapsedMsRef.current < 0) {
      stepClock();
    }

    const intervalId = setInterval(stepClock, TICK_INTERVAL_MS);
    return () => {
      clearInterval(intervalId);
    };
  }, [isPlaying]);

  return {
    scene,
    isPlaying,
    isPaused,
    isPointerInside,
    isTransitioning,
    prefersReducedMotion,
    cursorVisible: isPlaying && cursorTargetId !== null,
    cursorTargetId,
    cursorAnchor,
    isClicking,
    focusedSetupField,
    skillTypingDraft,
    experienceSelected,
    isActivatingRadar,
    companySaveTick,
    outreachEditTick,
    outreachSaveTick,
    outreachCopyTick,
    trackerAppStatusTick,
    highlightedTrackerRecordId,
    reconcileToWorkspace,
    notifyTouchInteraction,
    setHovered: setIsPointerInside,
  };
}
