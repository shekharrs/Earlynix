// Illustrative demonstration data for Earlynix Hero Product Dashboard

export interface CandidateProfile {
  name: string;
  role: string;
  location: string;
  extractedSkills: string[];
  resumeFileName: string;
  resumeSize: string;
  verifiedCodeProof: string;
  profileCompletion: number;
}

export interface CompatibilityBreakdown {
  overallScore: number;
  technicalSkills: number;
  experienceCompatibility: number;
  roleRelevance: number;
  locationPreference: number;
  relevanceReason: string;
}

export interface HiringSignalItem {
  id: string;
  companyName: string;
  companyWebsite: string;
  signalCategory: string;
  headline: string;
  description: string;
  observedDate: string;
  recencyStatus: 'recent' | 'active';
  sourceName: string;
  sourceUrl: string;
  evidencePoints: Array<{
    title: string;
    detail: string;
    source: string;
    date: string;
  }>;
  whyItMatters: string;
  disclaimer: string;
  relatedTechnologies: string[];
  suggestedRoles: string[];
  compatibility: CompatibilityBreakdown;
  isSaved?: boolean;
}

export interface ConfirmedJobItem {
  id: string;
  companyName: string;
  jobTitle: string;
  location: string;
  experienceRequirement: string;
  salaryRange: string;
  postedAgo: string;
  sourceATS: string;
  applicationUrl: string;
  requiredSkills: string[];
  compatibility: CompatibilityBreakdown;
  isSaved?: boolean;
}

export interface CompanyIntelligenceProfile {
  id: string;
  name: string;
  website: string;
  industry: string;
  location: string;
  stage: string;
  description: string;
  productsAndServices: string[];
  technologyStack: {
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
    title: string;
    type: 'signal' | 'vacancy';
  }>;
  isSaved?: boolean;
  notes?: string;
}

export interface ProfessionalContact {
  id: string;
  name: string;
  role: string;
  company: string;
  category: 'Founders' | 'CTOs' | 'Engineering Managers' | 'Hiring Managers' | 'Recruiters';
  publicProfileUrl: string;
  publicBusinessEmail: string;
  source: string;
  relevanceNote: string;
  avatarInitials: string;
  avatarColor: string;
}

export interface ApplicationTrackerItem {
  id: string;
  company: string;
  jobTitle: string;
  applicationDate: string;
  source: string;
  status: 'Interested' | 'Applied' | 'Assessment' | 'Interview' | 'Offer' | 'Rejected' | 'Withdrawn';
  notes: string;
  nextFollowUpDate: string;
}

export interface OutreachTrackerItem {
  id: string;
  company: string;
  contactName: string;
  contactRole: string;
  subject: string;
  status: 'Draft' | 'Ready to Send' | 'Sent' | 'Replied' | 'Follow-up Required' | 'Closed';
  dateSent: string;
  followUpDate: string;
}

export interface ActivityTimelineItem {
  id: string;
  timestamp: string;
  category: 'discovery' | 'save' | 'outreach' | 'application' | 'contact';
  action: string;
  target: string;
}

// Consistent Illustrative Candidate Profile
export const SAMPLE_CANDIDATE: CandidateProfile = {
  name: 'Shekhar Thakur',
  role: 'Full Stack & Frontend Developer',
  location: 'Bengaluru (Hybrid / Remote)',
  extractedSkills: ['React 18', 'TypeScript', 'Next.js 14', 'Tailwind CSS', 'WebSockets', 'Node.js'],
  resumeFileName: 'resume-shekhar.pdf',
  resumeSize: '84 KB • Parsed & Verified',
  verifiedCodeProof: 'workflow-editor.git',
  profileCompletion: 96,
};

// Illustrative Hiring Signals with Verifiable Evidence
export const SAMPLE_HIRING_SIGNALS: HiringSignalItem[] = [
  {
    id: 'sig-1',
    companyName: 'KubeScale Infrastructure',
    companyWebsite: 'https://kubescale.io',
    signalCategory: 'Engineering Leadership Appointment & Monorepo Activity',
    headline: 'Developer Console & Telemetry Infrastructure Expansion',
    description: 'Observable executive hire and rapid commit activity on a newly initialized web telemetry dashboard monorepo.',
    observedDate: 'Observed 4 days ago (Nov 26, 2026)',
    recencyStatus: 'recent',
    sourceName: 'Public company announcement & GitHub monorepo commit log',
    sourceUrl: 'https://github.com/kubescale/telemetry-web',
    evidencePoints: [
      {
        title: 'Executive Leadership Appointment',
        detail: 'Former VP of Engineering appointed Head of Engineering to assemble founding console squad.',
        source: 'Executive Appointment Announcement',
        date: 'Nov 08, 2026',
      },
      {
        title: 'Public Monorepo Commit Surge',
        detail: 'New web telemetry dashboard package initialized in TypeScript with +31 commits this week.',
        source: 'Public GitHub Repository Tracker',
        date: 'Nov 24, 2026',
      },
      {
        title: 'Venture Capital Momentum',
        detail: '$2.8M Seed round led by Surge with capital allocated toward developer tooling engineering.',
        source: 'Venture Capital Announcement',
        date: 'Nov 15, 2026',
      },
    ],
    whyItMatters:
      'A change in engineering leadership and new repository activity may indicate evolving team priorities. It is worth investigating, but does not confirm an open vacancy.',
    disclaimer:
      'A hiring signal represents observable company momentum. It is never a guaranteed job vacancy or employment offer.',
    relatedTechnologies: ['TypeScript', 'React 18', 'Next.js', 'WebSockets', 'Go', 'Docker'],
    suggestedRoles: ['Frontend Engineer (Console UI)', 'Full Stack Infrastructure Engineer'],
    compatibility: {
      overallScore: 96,
      technicalSkills: 94,
      experienceCompatibility: 95,
      roleRelevance: 90,
      locationPreference: 100,
      relevanceReason: 'Direct match with your React 18, TypeScript, and real-time WebSocket state handling background.',
    },
    isSaved: false,
  },
  {
    id: 'sig-2',
    companyName: 'Whisperflow AI',
    companyWebsite: 'https://whisperflow.ai',
    signalCategory: 'Product Launch & Audio Engineering Expansion',
    headline: 'Real-time Audio ML Telemetry Pipeline Rollout',
    description: 'Engineering team expanding client-side audio streaming pipelines with WebAssembly and WebSockets.',
    observedDate: 'Observed 6 days ago (Nov 24, 2026)',
    recencyStatus: 'recent',
    sourceName: 'Public engineering blog & npm package release',
    sourceUrl: 'https://whisperflow.ai/blog/realtime-sdk',
    evidencePoints: [
      {
        title: 'New WebAssembly SDK Published',
        detail: 'v1.4.0 of real-time client audio SDK published on npm with TypeScript type definitions.',
        source: 'npm Registry & GitHub Release',
        date: 'Nov 20, 2026',
      },
      {
        title: 'Seed Round Announcement',
        detail: '$3.2M Seed round closed to build developer voice agents and client latency optimizers.',
        source: 'Venture Announcement',
        date: 'Nov 10, 2026',
      },
    ],
    whyItMatters:
      'Publishing a new public SDK usually requires developer-facing documentation and frontend integrations. It represents potential team expansion.',
    disclaimer:
      'Observable product launches reflect technical activity, not confirmed formal ATS listings.',
    relatedTechnologies: ['TypeScript', 'React', 'WebAssembly', 'WebSockets'],
    suggestedRoles: ['Client SDK Engineer', 'Frontend Performance Engineer'],
    compatibility: {
      overallScore: 91,
      technicalSkills: 88,
      experienceCompatibility: 92,
      roleRelevance: 89,
      locationPreference: 95,
      relevanceReason: 'Matches your experience with browser audio APIs and real-time state synchronization.',
    },
    isSaved: false,
  },
];

// Illustrative Confirmed Job Openings
export const SAMPLE_CONFIRMED_JOBS: ConfirmedJobItem[] = [
  {
    id: 'job-1',
    companyName: 'PayMesh Technologies',
    jobTitle: 'Frontend Engineer (React / TypeScript)',
    location: 'Bengaluru (Hybrid / Indiranagar)',
    experienceRequirement: '0–2 YOE',
    salaryRange: '₹8–12 LPA (Public ATS Range)',
    postedAgo: 'Published 2 days ago',
    sourceATS: 'Greenhouse Careers ATS',
    applicationUrl: 'https://boards.greenhouse.io/paymesh/jobs/frontend-dev',
    requiredSkills: ['React 18', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    compatibility: {
      overallScore: 98,
      technicalSkills: 98,
      experienceCompatibility: 100,
      roleRelevance: 95,
      locationPreference: 100,
      relevanceReason: 'Your portfolio codebase and YOE directly fulfill all mandatory ATS requirements.',
    },
    isSaved: true,
  },
  {
    id: 'job-2',
    companyName: 'Cardboard Systems',
    jobTitle: 'Founding Design Engineer',
    location: 'Remote / Bengaluru',
    experienceRequirement: '1–3 YOE',
    salaryRange: '₹14–18 LPA + Equity',
    postedAgo: 'Published 4 days ago',
    sourceATS: 'Ashby Job Board',
    applicationUrl: 'https://jobs.ashbyhq.com/cardboard/founding-engineer',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Figma to Code', 'Animation'],
    compatibility: {
      overallScore: 92,
      technicalSkills: 90,
      experienceCompatibility: 94,
      roleRelevance: 92,
      locationPreference: 90,
      relevanceReason: 'Strong alignment with your UI engineering projects and component library experience.',
    },
    isSaved: false,
  },
];

// Illustrative Company Intelligence Profile
export const SAMPLE_COMPANY_INTELLIGENCE: CompanyIntelligenceProfile = {
  id: 'comp-1',
  name: 'KubeScale Infrastructure',
  website: 'https://kubescale.io',
  industry: 'Cloud Infrastructure & Developer Tools',
  location: 'Pune / Bengaluru (Hybrid / Remote)',
  stage: 'Seed ($2.8M led by Surge)',
  description:
    'Next-generation cloud telemetry and developer infrastructure platform simplifying Kubernetes observability for scaling engineering squads.',
  productsAndServices: [
    'Telemetry Collector Agent',
    'Real-time Developer Console UI',
    'Distributed Tracing Pipeline',
  ],
  technologyStack: {
    languages: ['TypeScript', 'Go', 'Python'],
    frameworks: ['React 18', 'Next.js 14', 'Tailwind CSS'],
    infrastructure: ['Kubernetes', 'Docker', 'ClickHouse', 'Kafka'],
    developerTools: ['WebSockets', 'GitHub Actions', 'Vite', 'GraphQL'],
  },
  companyActivity: [
    {
      date: 'Nov 24, 2026',
      category: 'GitHub Repository',
      headline: 'Initialized new telemetry-web dashboard monorepo with 31 commits this week.',
      source: 'GitHub Repository Tracker',
    },
    {
      date: 'Nov 15, 2026',
      category: 'Venture Capital',
      headline: 'Closed $2.8M Seed round led by Surge with capital allocated to engineering.',
      source: 'Venture Filing',
    },
    {
      date: 'Nov 08, 2026',
      category: 'Leadership Appointment',
      headline: 'Appointed former VP of Engineering (ex-Postman) as Head of Engineering.',
      source: 'Public Announcement',
    },
  ],
  hiringIntelligence: {
    confirmedVacanciesCount: 0,
    potentialSignalsCount: 2,
    summary:
      'Currently has 0 published vacancies on public job boards, but shows 2 observable expansion signals in developer console engineering.',
  },
  relatedOpportunities: [
    { title: 'Frontend Engineer (Console UI)', type: 'signal' },
    { title: 'Full Stack Infrastructure Engineer', type: 'signal' },
  ],
  isSaved: false,
  notes: '',
};

// Illustrative Professional Contacts
export const SAMPLE_PROFESSIONAL_CONTACTS: ProfessionalContact[] = [
  {
    id: 'contact-1',
    name: 'Tanya Malhotra',
    role: 'Head of Engineering',
    company: 'KubeScale Infrastructure',
    category: 'Engineering Managers',
    publicProfileUrl: 'https://linkedin.com/in/illustrative-tanya-malhotra',
    publicBusinessEmail: 'tanya@kubescale.io',
    source: 'Company Leadership Announcement & Public GitHub Monorepo',
    relevanceNote: 'Leading the new developer console and telemetry web platform initiative; sets engineering architecture.',
    avatarInitials: 'TM',
    avatarColor: 'bg-indigo-600',
  },
  {
    id: 'contact-2',
    name: 'Rahul Sengupta',
    role: 'VP of Engineering',
    company: 'PayMesh Technologies',
    category: 'Engineering Managers',
    publicProfileUrl: 'https://linkedin.com/in/illustrative-rahul-sengupta',
    publicBusinessEmail: 'rahul.s@paymesh.tech',
    source: 'Greenhouse ATS Careers Listing & Public Tech Blog',
    relevanceNote: 'Oversees core merchant checkout & frontend engineering squads (ex-Swiggy Platform lead).',
    avatarInitials: 'RS',
    avatarColor: 'bg-orange-500',
  },
  {
    id: 'contact-3',
    name: 'Arjun Mehta',
    role: 'Co-Founder & CTO',
    company: 'Whisperflow AI',
    category: 'Founders',
    publicProfileUrl: 'https://linkedin.com/in/illustrative-arjun-mehta',
    publicBusinessEmail: 'arjun@whisperflow.ai',
    source: 'Company About Page & Venture Capital Announcement',
    relevanceNote: 'Co-founded Whisperflow; manages core audio ML infrastructure and client SDK pipelines.',
    avatarInitials: 'AM',
    avatarColor: 'bg-emerald-600',
  },
];

// Illustrative Application Tracker Items
export const INITIAL_APPLICATION_TRACKER: ApplicationTrackerItem[] = [
  {
    id: 'app-1',
    company: 'KubeScale Infrastructure',
    jobTitle: 'Frontend Engineer (Console UI)',
    applicationDate: 'Nov 25, 2026',
    source: 'Pre-Vacancy Opportunity',
    status: 'Interview',
    notes: 'Discussion scheduled with Tanya Malhotra regarding developer console telemetry.',
    nextFollowUpDate: 'Dec 02, 2026',
  },
  {
    id: 'app-2',
    company: 'KubeScale Infrastructure',
    jobTitle: 'Full Stack Infrastructure Engineer',
    applicationDate: 'Nov 21, 2026',
    source: 'Opportunity Radar',
    status: 'Interested',
    notes: 'Saved for potential upcoming backend telemetry expansion.',
    nextFollowUpDate: 'Dec 05, 2026',
  },
];

// Illustrative Outreach Tracker Items
export const INITIAL_OUTREACH_TRACKER: OutreachTrackerItem[] = [
  {
    id: 'outreach-1',
    company: 'KubeScale Infrastructure',
    contactName: 'Tanya Malhotra',
    contactRole: 'Head of Engineering',
    subject: 'Interested in the engineering work at KubeScale',
    status: 'Ready to Send',
    dateSent: 'Nov 27, 2026',
    followUpDate: 'Dec 04, 2026',
  },
  {
    id: 'outreach-2',
    company: 'KubeScale Infrastructure',
    contactName: 'Tanya Malhotra',
    contactRole: 'Head of Engineering',
    subject: 'Follow-up: Real-time telemetry console architecture',
    status: 'Draft',
    dateSent: 'Nov 28, 2026',
    followUpDate: 'Dec 05, 2026',
  },
];

// Illustrative Activity Timeline Items
export const INITIAL_ACTIVITY_TIMELINE: ActivityTimelineItem[] = [
  {
    id: 'act-1',
    timestamp: '10 mins ago',
    category: 'discovery',
    action: 'Potential hiring signal discovered',
    target: 'KubeScale Infrastructure (Pre-Vacancy Window)',
  },
  {
    id: 'act-2',
    timestamp: '1 hour ago',
    category: 'save',
    action: 'Opportunity saved',
    target: 'KubeScale Infrastructure — Frontend Engineer (Console UI)',
  },
  {
    id: 'act-3',
    timestamp: 'Yesterday',
    category: 'contact',
    action: 'Professional contact identified',
    target: 'Tanya Malhotra (Head of Eng, KubeScale)',
  },
  {
    id: 'act-4',
    timestamp: 'Yesterday',
    category: 'outreach',
    action: 'Personalized email draft created',
    target: 'Technical Interest Draft for Tanya Malhotra',
  },
  {
    id: 'act-5',
    timestamp: 'Nov 25, 2026',
    category: 'application',
    action: 'Discussion status updated to Interview',
    target: 'KubeScale Infrastructure',
  },
];
