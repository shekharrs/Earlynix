// Illustrative demonstration data for Earlynix Hero Product Dashboard.
// All companies, signals, job listings, contacts, and URLs in this file are
// clearly labelled illustrative demo data and are separated from UI components
// so the frontend can later consume live API responses.

export type OpportunityCategory = 'strong_evidence' | 'early_signal' | 'confirmed_job';

export type EvidenceQuality = 'multi_source' | 'emerging_indicator' | 'verified_listing';

export type WorkMode = 'On-site' | 'Hybrid' | 'Remote';

export type ExperienceLevel = 'Entry-Level' | 'Early Career' | 'Mid-Level' | 'Senior';

export const STANDARD_ROLE_OPTIONS: readonly string[] = [
  'Frontend Engineer',
  'Backend Engineer',
  'Full Stack Engineer',
  'Software Engineer',
  'DevOps Engineer',
  'Cloud Engineer',
  'Platform Engineer',
  'Data Engineer',
  'AI/ML Engineer',
  'Forward Deployed Engineer',
];

export const STANDARD_LOCATION_OPTIONS: readonly string[] = [
  'Bengaluru',
  'Pune',
  'Hyderabad',
  'Chennai',
  'Mumbai',
  'Remote',
];

export const STANDARD_SKILL_OPTIONS: readonly string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Python',
  'PostgreSQL',
  'AWS',
  'Docker',
  'Kubernetes',
  'Tailwind CSS',
  'WebSockets',
  'Go',
];

export interface UserCareerProfile {
  id: string;
  name: string;
  initials: string;
  headline: string;
  skills: {
    primary: string[];
    secondary: string[];
    tools: string[];
    developing: string[];
  };
  preferredRoles: string[];
  preferredLocations: string[];
  experience: {
    level: ExperienceLevel;
    years: number;
    careerStage: string;
  };
  preferences: {
    workModes: WorkMode[];
    companyStages: string[];
    industries: string[];
  };
}

export interface EvidencePoint {
  title: string;
  detail: string;
  source: string;
  date: string;
}

export interface OpportunityEvidence {
  classificationLabel: string;
  quality: EvidenceQuality;
  qualityLabel: string;
  summary: string;
  whyItMatters: string;
  sourceName: string;
  sourceUrlLabel: string;
  observedDate: string;
  observedIsoDate: string;
  freshnessLabel: string;
  evidencePoints: EvidencePoint[];
  isConfirmedVacancy: boolean;
  disclaimer?: string;
}

export interface ConfirmedJobListingDetails {
  jobTitle: string;
  publishedSource: string;
  directJobUrlLabel: string;
  postedDate: string;
  workMode: WorkMode;
}

export interface OpportunityRecommendedAction {
  label: string;
  description: string;
  primaryTarget: 'companies' | 'contacts' | 'outreach' | 'save' | 'job_listing';
}

export interface OpportunityItem {
  id: string;
  companyId: string;
  companyName: string;
  companyInitials: string;
  category: OpportunityCategory;
  title: string;
  earlySignalCategory?: string;
  relevantRoles: string[];
  relevantTechnologies: string[];
  locations: string[];
  workMode?: WorkMode;
  experienceTarget: {
    minYears: number;
    maxYears: number;
    label: string;
  };
  evidence: OpportunityEvidence;
  jobListing?: ConfirmedJobListingDetails;
  recommendedAction: OpportunityRecommendedAction;
  defaultSaved?: boolean;
}

export interface CompanyIntelligenceProfile {
  id: string;
  name: string;
  initials: string;
  websiteLabel: string;
  industry: string;
  location: string;
  stage: string;
  description: string;
  productsAndServices: string[];
  evidenceBackedStack: {
    languages: string[];
    frameworks: string[];
    infrastructure: string[];
    developerTools: string[];
  };
  companyActivity: Array<{
    date: string;
    category: string;
    headline: string;
    source: string;
  }>;
  hiringIntelligence: {
    confirmedVacanciesCount: number;
    potentialSignalsCount: number;
    summary: string;
  };
  relatedOpportunities: Array<{
    opportunityId?: string;
    title: string;
    category: OpportunityCategory;
  }>;
}

export interface ProfessionalContact {
  id: string;
  name: string;
  role: string;
  companyId: string;
  company: string;
  category: 'Founders' | 'CTOs' | 'Engineering Managers' | 'Hiring Managers' | 'Recruiters';
  publicProfileLabel: string;
  publicBusinessEmail: string;
  source: string;
  relevanceNote: string;
  avatarInitials: string;
  avatarColor: string;
}

export type ApplicationStageStatus =
  | 'Saved'
  | 'Applied'
  | 'Assessment'
  | 'Interviewing'
  | 'Offer'
  | 'Rejected'
  | 'Withdrawn';

export type OutreachActivityStatus =
  | 'Not started'
  | 'Draft created'
  | 'Manually marked as sent'
  | 'Awaiting response'
  | 'Follow-up due'
  | 'Reply manually recorded';

export interface CareerTrackerRecord {
  id: string;
  companyId: string;
  company: string;
  role: string;
  activitySummary: string;
  applicationStatus: ApplicationStageStatus;
  outreachActivity: OutreachActivityStatus;
  nextAction: string;
  updatedDate: string;
  sourceLabel: string;
}

export interface ApplicationTrackerItem {
  id: string;
  company: string;
  jobTitle: string;
  applicationDate: string;
  source: string;
  status: ApplicationStageStatus;
  notes: string;
  nextFollowUpDate: string;
}

export interface OutreachTrackerItem {
  id: string;
  company: string;
  contactName: string;
  contactRole: string;
  subject: string;
  status: OutreachActivityStatus;
  dateSent: string;
  followUpDate: string;
}

export interface ActivityTimelineItem {
  id: string;
  timestamp: string;
  category: 'discovery' | 'save' | 'contact' | 'outreach' | 'application' | 'status';
  action: string;
  target: string;
}

// Default Sample User Career Profile for the Hero Preview
export const DEFAULT_USER_PROFILE: UserCareerProfile = {
  id: 'profile-sample-1',
  name: 'Shekhar Thakur',
  initials: 'ST',
  headline: 'Frontend & Full Stack Engineer',
  skills: {
    primary: ['React', 'TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker'],
    secondary: ['Tailwind CSS', 'WebSockets'],
    tools: ['Git', 'AWS'],
    developing: ['Kubernetes', 'Go'],
  },
  preferredRoles: ['Frontend Engineer', 'Full Stack Engineer'],
  preferredLocations: ['Bengaluru', 'Pune'],
  experience: {
    level: 'Early Career',
    years: 2,
    careerStage: 'Product & Web Engineering',
  },
  preferences: {
    workModes: ['Hybrid', 'Remote'],
    companyStages: ['Early-Stage Product', 'Growth-Stage Startup'],
    industries: ['Developer Tools', 'Cloud Infrastructure', 'Fintech'],
  },
};

export const EMPTY_WALKTHROUGH_PROFILE: UserCareerProfile = {
  ...DEFAULT_USER_PROFILE,
  name: '',
  initials: 'ST',
  skills: {
    primary: [],
    secondary: ['Node.js', 'PostgreSQL', 'Tailwind CSS'],
    tools: ['Docker', 'WebSockets'],
    developing: ['Kubernetes', 'Go'],
  },
  preferredRoles: [],
  preferredLocations: [],
  experience: {
    level: 'Early Career',
    years: 2,
    careerStage: 'Product & Web Engineering',
  },
};

// Illustrative Opportunity Radar Dataset (2 per category = 6 total)
export const SAMPLE_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-kubescale-console',
    companyId: 'comp-kubescale',
    companyName: 'KubeScale Infrastructure',
    companyInitials: 'KS',
    category: 'strong_evidence',
    title: 'Frontend & Console Engineering',
    relevantRoles: ['Frontend Engineer', 'Full Stack Engineer'],
    relevantTechnologies: ['React', 'TypeScript', 'Next.js', 'WebSockets', 'Docker', 'Go'],
    locations: ['Bengaluru', 'Pune', 'Remote'],
    workMode: 'Hybrid',
    experienceTarget: {
      minYears: 1,
      maxYears: 4,
      label: '1–4 yrs experience',
    },
    evidence: {
      classificationLabel: 'Multi-Source Expansion Evidence',
      quality: 'multi_source',
      qualityLabel: 'Multi-source corroborated',
      summary:
        'Potential engineering team expansion supported by recent telemetry console repository activity and engineering leadership updates.',
      whyItMatters:
        'Concurrent leadership updates and active frontend repository commits often precede formal console engineering hiring, though no open vacancy is confirmed yet.',
      sourceName: 'Public repository changelog & company engineering update (Illustrative)',
      sourceUrlLabel: 'example.com/kubescale-telemetry-changelog (demo)',
      observedDate: 'Nov 26, 2026',
      observedIsoDate: '2026-11-26',
      freshnessLabel: 'Observed 4 days ago',
      isConfirmedVacancy: false,
      disclaimer:
        'Illustrative signal only. Strong evidence reflects observable engineering momentum, not an active job posting.',
      evidencePoints: [
        {
          title: 'Telemetry Console Repository Activity',
          detail:
            'New TypeScript & React telemetry console package initialized with sustained weekly commits.',
          source: 'Public Repository Activity Log (Illustrative)',
          date: 'Nov 24, 2026',
        },
        {
          title: 'Engineering Leadership Update',
          detail:
            'Appointed a dedicated Head of Engineering to lead the developer console and observability roadmap.',
          source: 'Company Engineering Update (Illustrative)',
          date: 'Nov 14, 2026',
        },
      ],
    },
    recommendedAction: {
      label: 'Research Company & Contacts',
      description: 'Research the company and explore relevant engineering contacts.',
      primaryTarget: 'companies',
    },
    defaultSaved: false,
  },
  {
    id: 'opp-cloudnova-platform',
    companyId: 'comp-cloudnova',
    companyName: 'CloudNova Systems',
    companyInitials: 'CN',
    category: 'early_signal',
    title: 'Cloud Console & Platform Engineering',
    earlySignalCategory: 'Product & Technical Expansion',
    relevantRoles: ['Frontend Engineer', 'Platform Engineer', 'Software Engineer'],
    relevantTechnologies: ['React', 'TypeScript', 'Kubernetes', 'Docker'],
    locations: ['Bengaluru', 'Remote'],
    workMode: 'Hybrid',
    experienceTarget: {
      minYears: 1,
      maxYears: 4,
      label: '1–4 yrs experience',
    },
    evidence: {
      classificationLabel: 'Early Signal · Not a Confirmed Vacancy',
      quality: 'emerging_indicator',
      qualityLabel: 'Single public indicator',
      summary:
        'Recent technical expansion and product activity suggest the company may be worth monitoring.',
      whyItMatters:
        'Launching an interactive cloud workspace often creates future frontend and platform tooling needs, though it does not confirm immediate hiring.',
      sourceName: 'Product architecture release notes (Illustrative)',
      sourceUrlLabel: 'example.com/cloudnova-release-notes (demo)',
      observedDate: 'Nov 24, 2026',
      observedIsoDate: '2026-11-24',
      freshnessLabel: 'Observed 6 days ago',
      isConfirmedVacancy: false,
      disclaimer:
        'Not a confirmed vacancy. Early signals highlight companies worth monitoring for future team growth.',
      evidencePoints: [
        {
          title: 'Developer Console Preview Launch',
          detail:
            'Published technical architecture notes detailing a new TypeScript/React cluster management UI.',
          source: 'Product Release Notes (Illustrative)',
          date: 'Nov 24, 2026',
        },
      ],
    },
    recommendedAction: {
      label: 'Save & Monitor Company',
      description: 'Save the company and monitor future activity.',
      primaryTarget: 'save',
    },
    defaultSaved: false,
  },
  {
    id: 'opp-paymesh-frontend',
    companyId: 'comp-paymesh',
    companyName: 'PayMesh Technologies',
    companyInitials: 'PM',
    category: 'confirmed_job',
    title: 'Frontend Engineer — React',
    relevantRoles: ['Frontend Engineer', 'Software Engineer'],
    relevantTechnologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    locations: ['Bengaluru'],
    workMode: 'Hybrid',
    experienceTarget: {
      minYears: 1,
      maxYears: 3,
      label: '1–3 yrs experience',
    },
    evidence: {
      classificationLabel: 'Confirmed Job Opening',
      quality: 'verified_listing',
      qualityLabel: 'Published job listing',
      summary:
        'Publicly advertised Frontend Engineer — React opening for merchant checkout and dashboard workflows.',
      whyItMatters:
        'Directly matches your core frontend skills, preferred role, and Bengaluru Hybrid preference with an active listing.',
      sourceName: 'Greenhouse Careers Board (Illustrative)',
      sourceUrlLabel: 'careers.example.com/paymesh/frontend-react (demo)',
      observedDate: 'Dec 02, 2026',
      observedIsoDate: '2026-12-02',
      freshnessLabel: 'Posted 3 days ago',
      isConfirmedVacancy: true,
      evidencePoints: [
        {
          title: 'Published ATS Vacancy',
          detail:
            'Listed for Bengaluru (Hybrid) requiring React, TypeScript, and modern component architecture.',
          source: 'Greenhouse Careers Board (Illustrative)',
          date: 'Dec 02, 2026',
        },
      ],
    },
    jobListing: {
      jobTitle: 'Frontend Engineer — React',
      publishedSource: 'Greenhouse Careers Board (Illustrative Demo)',
      directJobUrlLabel: 'careers.example.com/paymesh/frontend-react',
      postedDate: 'Dec 02, 2026',
      workMode: 'Hybrid',
    },
    recommendedAction: {
      label: 'Review Job Listing',
      description: 'Review the vacancy and apply through the original job listing.',
      primaryTarget: 'job_listing',
    },
    defaultSaved: true,
  },
  {
    id: 'opp-whisperflow-sdk',
    companyId: 'comp-whisperflow',
    companyName: 'Whisperflow AI',
    companyInitials: 'WF',
    category: 'strong_evidence',
    title: 'Client SDK & Real-time Web Engineering',
    relevantRoles: ['Frontend Engineer', 'Full Stack Engineer'],
    relevantTechnologies: ['React', 'TypeScript', 'WebSockets'],
    locations: ['Remote'],
    workMode: 'Remote',
    experienceTarget: {
      minYears: 3,
      maxYears: 5,
      label: '3–5 yrs experience',
    },
    evidence: {
      classificationLabel: 'Multi-Source Expansion Evidence',
      quality: 'multi_source',
      qualityLabel: 'Multi-source corroborated',
      summary:
        'Active client SDK releases paired with real-time WebSocket developer documentation updates indicate growing web engineering scope.',
      whyItMatters:
        'Expanding public developer SDKs usually requires dedicated TypeScript and real-time UI engineers to maintain integrations.',
      sourceName: 'Package registry & engineering blog (Illustrative)',
      sourceUrlLabel: 'example.com/whisperflow-realtime-sdk (demo)',
      observedDate: 'Nov 22, 2026',
      observedIsoDate: '2026-11-22',
      freshnessLabel: 'Observed 8 days ago',
      isConfirmedVacancy: false,
      disclaimer:
        'Illustrative signal only. Indicates technical momentum rather than a confirmed open role.',
      evidencePoints: [
        {
          title: 'Real-Time TypeScript SDK Update',
          detail:
            'Published client streaming SDK update with typed WebSocket hooks and browser diagnostics.',
          source: 'Package Registry Log (Illustrative)',
          date: 'Nov 22, 2026',
        },
        {
          title: 'Developer Portal Expansion',
          detail:
            'Added interactive web playground guides built on React and real-time audio telemetry.',
          source: 'Engineering Blog (Illustrative)',
          date: 'Nov 18, 2026',
        },
      ],
    },
    recommendedAction: {
      label: 'Research Company & Contacts',
      description: 'Research the company and explore relevant engineering contacts.',
      primaryTarget: 'companies',
    },
    defaultSaved: false,
  },
  {
    id: 'opp-cardboard-design-eng',
    companyId: 'comp-cardboard',
    companyName: 'Cardboard Systems',
    companyInitials: 'CS',
    category: 'confirmed_job',
    title: 'Full Stack Product Engineer',
    relevantRoles: ['Full Stack Engineer', 'Frontend Engineer'],
    relevantTechnologies: ['React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    locations: ['Pune'],
    workMode: 'On-site',
    experienceTarget: {
      minYears: 3,
      maxYears: 5,
      label: '3–5 yrs experience',
    },
    evidence: {
      classificationLabel: 'Confirmed Job Opening',
      quality: 'verified_listing',
      qualityLabel: 'Published job listing',
      summary:
        'Publicly advertised Full Stack Product Engineer role building collaborative design-to-code workflows.',
      whyItMatters:
        'Strong overlap with your React, TypeScript, Node.js, and PostgreSQL stack in a Remote/Pune arrangement.',
      sourceName: 'Ashby Careers Board (Illustrative)',
      sourceUrlLabel: 'jobs.example.com/cardboard/full-stack-engineer (demo)',
      observedDate: 'Dec 01, 2026',
      observedIsoDate: '2026-12-01',
      freshnessLabel: 'Posted 4 days ago',
      isConfirmedVacancy: true,
      evidencePoints: [
        {
          title: 'Published ATS Vacancy',
          detail:
            'Open Pune (On-site) role focused on TypeScript, React, and PostgreSQL.',
          source: 'Ashby Careers Board (Illustrative)',
          date: 'Dec 01, 2026',
        },
      ],
    },
    jobListing: {
      jobTitle: 'Full Stack Product Engineer',
      publishedSource: 'Ashby Careers Board (Illustrative Demo)',
      directJobUrlLabel: 'jobs.example.com/cardboard/full-stack-engineer',
      postedDate: 'Dec 01, 2026',
      workMode: 'On-site',
    },
    recommendedAction: {
      label: 'Review Job Listing',
      description: 'Review the vacancy and apply through the original job listing.',
      primaryTarget: 'job_listing',
    },
    defaultSaved: false,
  },
  {
    id: 'opp-stackpulse-dx',
    companyId: 'comp-stackpulse',
    companyName: 'StackPulse Data',
    companyInitials: 'SP',
    category: 'early_signal',
    title: 'Developer Query & Data Console',
    earlySignalCategory: 'Developer Tooling Rollout',
    relevantRoles: ['Full Stack Engineer', 'Data Engineer', 'Software Engineer'],
    relevantTechnologies: ['TypeScript', 'Python', 'PostgreSQL', 'Docker'],
    locations: ['Hyderabad', 'Remote'],
    workMode: 'Remote',
    experienceTarget: {
      minYears: 2,
      maxYears: 5,
      label: '2–5 yrs experience',
    },
    evidence: {
      classificationLabel: 'Early Signal · Not a Confirmed Vacancy',
      quality: 'emerging_indicator',
      qualityLabel: 'Single public indicator',
      summary:
        'New public query inspector repository commits point to early investment in web-based developer tooling.',
      whyItMatters:
        'Early-stage tooling rollouts are worth saving and tracking before formal team expansion begins.',
      sourceName: 'Public repository activity (Illustrative)',
      sourceUrlLabel: 'example.com/stackpulse-query-ui (demo)',
      observedDate: 'Nov 19, 2026',
      observedIsoDate: '2026-11-19',
      freshnessLabel: 'Observed 2 weeks ago',
      isConfirmedVacancy: false,
      disclaimer:
        'Not a confirmed vacancy. Early signals identify emerging technical activity to watch over time.',
      evidencePoints: [
        {
          title: 'Query Inspector Repository Commits',
          detail:
            'Public TypeScript & PostgreSQL query inspector prototype updated with schema browser utilities.',
          source: 'Public Repository Activity (Illustrative)',
          date: 'Nov 19, 2026',
        },
      ],
    },
    recommendedAction: {
      label: 'Save & Monitor Company',
      description: 'Save the company and monitor future activity.',
      primaryTarget: 'save',
    },
    defaultSaved: false,
  },
];

// Consistent Company Intelligence Profiles (no fabricated funding amounts or employee counts)
export const SAMPLE_COMPANIES: CompanyIntelligenceProfile[] = [
  {
    id: 'comp-kubescale',
    name: 'KubeScale Infrastructure',
    initials: 'KS',
    websiteLabel: 'kubescale.example (demo)',
    industry: 'Cloud Infrastructure & Developer Tools',
    location: 'Bengaluru / Pune (Hybrid / Remote)',
    stage: 'Early-Stage Product (Illustrative)',
    description:
      'Cloud telemetry and observability platform helping engineering teams inspect Kubernetes workloads and live service health.',
    productsAndServices: [
      'Telemetry Collector Agent',
      'Developer Console UI',
      'Distributed Tracing Pipeline',
    ],
    evidenceBackedStack: {
      languages: ['TypeScript', 'Go'],
      frameworks: ['React', 'Next.js'],
      infrastructure: ['Kubernetes', 'Docker'],
      developerTools: ['WebSockets', 'GitHub Actions'],
    },
    companyActivity: [
      {
        date: 'Nov 24, 2026',
        category: 'Repository Activity',
        headline: 'Initialized telemetry web console package in TypeScript and React.',
        source: 'Public Repository Log (Illustrative)',
      },
      {
        date: 'Nov 14, 2026',
        category: 'Engineering Update',
        headline: 'Appointed dedicated Head of Engineering to oversee console architecture.',
        source: 'Company Update (Illustrative)',
      },
    ],
    hiringIntelligence: {
      confirmedVacanciesCount: 0,
      potentialSignalsCount: 1,
      summary:
        'No confirmed public vacancies at this time. Multiple recent engineering indicators point to active investment in the web console.',
    },
    relatedOpportunities: [
      {
        opportunityId: 'opp-kubescale-console',
        title: 'Frontend & Console Engineering',
        category: 'strong_evidence',
      },
    ],
  },
  {
    id: 'comp-cloudnova',
    name: 'CloudNova Systems',
    initials: 'CN',
    websiteLabel: 'cloudnova.example (demo)',
    industry: 'Cloud Automation & Infrastructure',
    location: 'Bengaluru / Remote',
    stage: 'Growth-Stage Startup (Illustrative)',
    description:
      'Developer-focused cluster automation workspace simplifying multi-environment deployments and service previews.',
    productsAndServices: [
      'Cluster Preview Environments',
      'Workspace Control Plane',
    ],
    evidenceBackedStack: {
      languages: ['TypeScript'],
      frameworks: ['React'],
      infrastructure: ['Kubernetes', 'Docker'],
      developerTools: ['CLI Tooling'],
    },
    companyActivity: [
      {
        date: 'Nov 24, 2026',
        category: 'Product Release',
        headline: 'Published architecture notes for a new web cluster management console.',
        source: 'Product Release Notes (Illustrative)',
      },
    ],
    hiringIntelligence: {
      confirmedVacanciesCount: 0,
      potentialSignalsCount: 1,
      summary:
        'Early product activity observed; no confirmed job openings yet. Recommended to save and monitor.',
    },
    relatedOpportunities: [
      {
        opportunityId: 'opp-cloudnova-platform',
        title: 'Cloud Console & Platform Engineering',
        category: 'early_signal',
      },
    ],
  },
  {
    id: 'comp-paymesh',
    name: 'PayMesh Technologies',
    initials: 'PM',
    websiteLabel: 'paymesh.example (demo)',
    industry: 'Fintech & Payment Infrastructure',
    location: 'Bengaluru (Hybrid)',
    stage: 'Series B Product (Illustrative)',
    description:
      'Payment orchestration and merchant checkout infrastructure powering high-volume web and mobile commerce flows.',
    productsAndServices: [
      'Merchant Checkout SDK',
      'Settlement Analytics Portal',
    ],
    evidenceBackedStack: {
      languages: ['TypeScript'],
      frameworks: ['React', 'Next.js', 'Tailwind CSS'],
      infrastructure: ['Node.js', 'PostgreSQL'],
      developerTools: ['Design System Components'],
    },
    companyActivity: [
      {
        date: 'Dec 02, 2026',
        category: 'Confirmed Job Listing',
        headline: 'Published Frontend Engineer — React opening for Bengaluru (Hybrid).',
        source: 'Greenhouse Careers Board (Illustrative)',
      },
    ],
    hiringIntelligence: {
      confirmedVacanciesCount: 1,
      potentialSignalsCount: 0,
      summary:
        '1 active confirmed vacancy matching React and TypeScript frontend profiles in Bengaluru.',
    },
    relatedOpportunities: [
      {
        opportunityId: 'opp-paymesh-frontend',
        title: 'Frontend Engineer — React',
        category: 'confirmed_job',
      },
    ],
  },
  {
    id: 'comp-whisperflow',
    name: 'Whisperflow AI',
    initials: 'WF',
    websiteLabel: 'whisperflow.example (demo)',
    industry: 'Real-Time Audio & Developer SDKs',
    location: 'Bengaluru / Remote',
    stage: 'Early-Stage Product (Illustrative)',
    description:
      'Low-latency voice and client audio streaming SDKs enabling responsive browser-based developer tools.',
    productsAndServices: [
      'Real-Time Client Audio SDK',
      'Interactive Developer Playground',
    ],
    evidenceBackedStack: {
      languages: ['TypeScript'],
      frameworks: ['React'],
      infrastructure: ['Node.js'],
      developerTools: ['WebSockets', 'npm SDK'],
    },
    companyActivity: [
      {
        date: 'Nov 22, 2026',
        category: 'SDK Release',
        headline: 'Shipped TypeScript streaming SDK with WebSocket browser diagnostics.',
        source: 'Package Registry Log (Illustrative)',
      },
    ],
    hiringIntelligence: {
      confirmedVacanciesCount: 0,
      potentialSignalsCount: 1,
      summary:
        'Public SDK and developer portal expansion observed; no confirmed ATS vacancies listed yet.',
    },
    relatedOpportunities: [
      {
        opportunityId: 'opp-whisperflow-sdk',
        title: 'Client SDK & Real-time Web Engineering',
        category: 'strong_evidence',
      },
    ],
  },
  {
    id: 'comp-cardboard',
    name: 'Cardboard Systems',
    initials: 'CS',
    websiteLabel: 'cardboard.example (demo)',
    industry: 'Design Engineering & Collaboration Tools',
    location: 'Pune (On-site)',
    stage: 'Early-Stage Product (Illustrative)',
    description:
      'Collaborative interface tooling helping frontend teams inspect component tokens and ship production React UI.',
    productsAndServices: [
      'Component Inspector Workspace',
      'Token Sync Pipeline',
    ],
    evidenceBackedStack: {
      languages: ['TypeScript'],
      frameworks: ['React', 'Tailwind CSS'],
      infrastructure: ['PostgreSQL'],
      developerTools: ['Component Registry'],
    },
    companyActivity: [
      {
        date: 'Dec 01, 2026',
        category: 'Confirmed Job Listing',
        headline: 'Published Full Stack Product Engineer role (Pune / On-site).',
        source: 'Ashby Careers Board (Illustrative)',
      },
    ],
    hiringIntelligence: {
      confirmedVacanciesCount: 1,
      potentialSignalsCount: 0,
      summary:
        '1 active confirmed vacancy for Full Stack Product Engineer with React, TypeScript, and PostgreSQL.',
    },
    relatedOpportunities: [
      {
        opportunityId: 'opp-cardboard-design-eng',
        title: 'Full Stack Product Engineer',
        category: 'confirmed_job',
      },
    ],
  },
  {
    id: 'comp-stackpulse',
    name: 'StackPulse Data',
    initials: 'SP',
    websiteLabel: 'stackpulse.example (demo)',
    industry: 'Data Tooling & Developer Analytics',
    location: 'Hyderabad / Remote',
    stage: 'Early-Stage Product (Illustrative)',
    description:
      'Query diagnostics and schema observability workspace for teams operating PostgreSQL and analytical pipelines.',
    productsAndServices: [
      'Query Inspector UI',
      'Schema Diagnostics CLI',
    ],
    evidenceBackedStack: {
      languages: ['TypeScript', 'Python'],
      frameworks: [],
      infrastructure: ['PostgreSQL', 'Docker'],
      developerTools: ['Query CLI'],
    },
    companyActivity: [
      {
        date: 'Nov 19, 2026',
        category: 'Repository Activity',
        headline: 'Updated public query inspector prototype with schema browsing tools.',
        source: 'Public Repository Activity (Illustrative)',
      },
    ],
    hiringIntelligence: {
      confirmedVacanciesCount: 0,
      potentialSignalsCount: 1,
      summary:
        'Early repository indicator only; not a confirmed vacancy.',
    },
    relatedOpportunities: [
      {
        opportunityId: 'opp-stackpulse-dx',
        title: 'Developer Query & Data Console',
        category: 'early_signal',
      },
    ],
  },
];

export const SAMPLE_COMPANY_INTELLIGENCE: CompanyIntelligenceProfile = SAMPLE_COMPANIES[0];

// Illustrative Professional Contacts aligned with the sample companies
export const SAMPLE_PROFESSIONAL_CONTACTS: ProfessionalContact[] = [
  {
    id: 'contact-1',
    name: 'Tanya Malhotra',
    role: 'Head of Engineering',
    companyId: 'comp-kubescale',
    company: 'KubeScale Infrastructure',
    category: 'Engineering Managers',
    publicProfileLabel: 'linkedin.example/in/tanya-malhotra (demo)',
    publicBusinessEmail: 'tanya@kubescale.example',
    source: 'Company Engineering Update (Illustrative)',
    relevanceNote:
      'Oversees the developer console and observability roadmap where recent TypeScript repository activity is concentrated.',
    avatarInitials: 'TM',
    avatarColor: 'bg-indigo-600',
  },
  {
    id: 'contact-2',
    name: 'Rahul Sengupta',
    role: 'VP of Engineering',
    companyId: 'comp-paymesh',
    company: 'PayMesh Technologies',
    category: 'Engineering Managers',
    publicProfileLabel: 'linkedin.example/in/rahul-sengupta (demo)',
    publicBusinessEmail: 'rahul.s@paymesh.example',
    source: 'Careers Page & Engineering Blog (Illustrative)',
    relevanceNote:
      'Leads merchant checkout and frontend web teams for the active Frontend Engineer — React listing.',
    avatarInitials: 'RS',
    avatarColor: 'bg-emerald-600',
  },
  {
    id: 'contact-3',
    name: 'Arjun Mehta',
    role: 'Co-Founder & CTO',
    companyId: 'comp-whisperflow',
    company: 'Whisperflow AI',
    category: 'Founders',
    publicProfileLabel: 'linkedin.example/in/arjun-mehta (demo)',
    publicBusinessEmail: 'arjun@whisperflow.example',
    source: 'Company About Page & SDK Release Notes (Illustrative)',
    relevanceNote:
      'Leads client SDK architecture and real-time browser streaming integrations.',
    avatarInitials: 'AM',
    avatarColor: 'bg-sky-600',
  },
  {
    id: 'contact-4',
    name: 'Neha Kulkarni',
    role: 'Platform Engineering Lead',
    companyId: 'comp-cloudnova',
    company: 'CloudNova Systems',
    category: 'Engineering Managers',
    publicProfileLabel: 'linkedin.example/in/neha-kulkarni (demo)',
    publicBusinessEmail: 'neha@cloudnova.example',
    source: 'Product Architecture Notes (Illustrative)',
    relevanceNote:
      'Authored the recent architecture update on CloudNova’s web cluster management console.',
    avatarInitials: 'NK',
    avatarColor: 'bg-slate-600',
  },
];

// Illustrative Unified Career Tracker Overview Records (Application Status and Outreach Activity kept separate)
export const INITIAL_CAREER_TRACKER_RECORDS: CareerTrackerRecord[] = [
  {
    id: 'track-kubescale',
    companyId: 'comp-kubescale',
    company: 'KubeScale Infrastructure',
    role: 'Frontend Engineer',
    activitySummary: 'Outreach manually marked as sent',
    applicationStatus: 'Saved',
    outreachActivity: 'Awaiting response',
    nextAction: 'Follow up when appropriate',
    updatedDate: 'Nov 28, 2026',
    sourceLabel: 'Opportunity Radar (Strong Evidence)',
  },
  {
    id: 'track-paymesh',
    companyId: 'comp-paymesh',
    company: 'PayMesh Technologies',
    role: 'Frontend Engineer',
    activitySummary: 'Application submitted',
    applicationStatus: 'Applied',
    outreachActivity: 'Draft created',
    nextAction: 'Track application progress',
    updatedDate: 'Dec 03, 2026',
    sourceLabel: 'Confirmed Job (Illustrative)',
  },
  {
    id: 'track-cloudnova',
    companyId: 'comp-cloudnova',
    company: 'CloudNova Systems',
    role: 'Backend Engineer',
    activitySummary: 'Saved opportunity',
    applicationStatus: 'Saved',
    outreachActivity: 'Follow-up due',
    nextAction: 'Review updates & follow up',
    updatedDate: 'Nov 25, 2026',
    sourceLabel: 'Opportunity Radar (Early Signal)',
  },
];

// Illustrative Application Tracker Items
export const INITIAL_APPLICATION_TRACKER: ApplicationTrackerItem[] = [
  {
    id: 'app-1',
    company: 'PayMesh Technologies',
    jobTitle: 'Frontend Engineer — React',
    applicationDate: 'Dec 03, 2026',
    source: 'Confirmed Job (Illustrative)',
    status: 'Applied',
    notes: 'Application logged after reviewing published careers listing.',
    nextFollowUpDate: 'Dec 10, 2026',
  },
  {
    id: 'app-2',
    company: 'Cardboard Systems',
    jobTitle: 'Full Stack Product Engineer',
    applicationDate: 'Dec 01, 2026',
    source: 'Confirmed Job (Illustrative)',
    status: 'Saved',
    notes: 'Saved to review engineering requirements before applying.',
    nextFollowUpDate: 'Dec 08, 2026',
  },
];

// Illustrative Outreach Tracker Items
export const INITIAL_OUTREACH_TRACKER: OutreachTrackerItem[] = [
  {
    id: 'outreach-1',
    company: 'KubeScale Infrastructure',
    contactName: 'Tanya Malhotra',
    contactRole: 'Head of Engineering',
    subject: "Following KubeScale's telemetry console work",
    status: 'Manually marked as sent',
    dateSent: 'Nov 28, 2026',
    followUpDate: 'Dec 06, 2026',
  },
  {
    id: 'outreach-2',
    company: 'CloudNova Systems',
    contactName: 'Neha Kulkarni',
    contactRole: 'Platform Engineering Lead',
    subject: 'Following CloudNova cluster workspace architecture',
    status: 'Follow-up due',
    dateSent: 'Nov 25, 2026',
    followUpDate: 'Dec 05, 2026',
  },
];

// Illustrative Activity Timeline Items (only events grounded in sample data)
export const INITIAL_ACTIVITY_TIMELINE: ActivityTimelineItem[] = [
  {
    id: 'act-1',
    timestamp: 'Nov 24',
    category: 'discovery',
    action: 'Opportunity discovered',
    target: 'KubeScale Infrastructure — Frontend Engineer',
  },
  {
    id: 'act-2',
    timestamp: 'Nov 25',
    category: 'save',
    action: 'Company saved',
    target: 'CloudNova Systems — Backend Engineer',
  },
  {
    id: 'act-3',
    timestamp: 'Nov 26',
    category: 'contact',
    action: 'Contact identified',
    target: 'Tanya Malhotra (Head of Engineering, KubeScale Infrastructure)',
  },
  {
    id: 'act-4',
    timestamp: 'Nov 27',
    category: 'outreach',
    action: 'Outreach draft created',
    target: 'Draft for Tanya Malhotra (KubeScale Infrastructure)',
  },
  {
    id: 'act-5',
    timestamp: 'Nov 28',
    category: 'outreach',
    action: 'Outreach manually marked as sent',
    target: 'KubeScale Infrastructure — Awaiting response',
  },
  {
    id: 'act-6',
    timestamp: 'Dec 03',
    category: 'application',
    action: 'Application submitted',
    target: 'PayMesh Technologies — Frontend Engineer',
  },
  {
    id: 'act-7',
    timestamp: 'Dec 03',
    category: 'status',
    action: 'Status manually updated',
    target: 'PayMesh Technologies → Applied',
  },
];
