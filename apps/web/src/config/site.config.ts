export interface SiteConfig {
  name: string;
  tagline: string;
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
  tagline: 'Your next opportunity might not be on a job board yet.',
  positioning: 'Discover opportunities before they become obvious.',
  description:
    'Earlynix helps early-career developers discover growing startups, explore relevant job openings, and identify early hiring signals before the crowd.',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://earlynix.com',
  ogImage: '/og-image.svg',
  links: {
    contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string) || 'hello@shekharthakur.in',
    // github: 'https://github.com/earlynix',
    // twitter: 'https://twitter.com/earlynix',
  },
  limits: {
    foundingMembersTarget: 50,
  },
};
