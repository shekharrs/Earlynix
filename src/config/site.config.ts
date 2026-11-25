export interface SiteConfig {
  name: string;
  category: string;
  tagline: string;
  headline: string;
  positioning: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github?: string;
    twitter?: string;
    linkedin?: string;
    contactEmail: string;
  };
  limits: {
    foundingMembersTarget: number;
  };
}

export const siteConfig: SiteConfig = {
  name: 'earlynix.',
  category: 'Opportunity Intelligence',
  tagline: "See what's next. Before it's obvious.",
  headline: "Find the opportunities others haven't noticed yet.",
  positioning: "See what's next. Before it's obvious.",
  description:
    'An editorial-grade opportunity intelligence platform helping early-career developers in India discover growing startups and evidence-backed early hiring signals.',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://earlynix.com',
  ogImage: '/og-image.svg',
  links: {
    contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string) || 'hello@earlynix.com',
    github: 'https://github.com/earlynix',
    twitter: 'https://twitter.com/earlynix',
  },
  limits: {
    foundingMembersTarget: 50,
  },
};
