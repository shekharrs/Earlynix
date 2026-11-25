export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export const navItems: NavItem[] = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Earlynix', href: '#why-earlynix' },
  { label: 'Founding 50', href: '#founding-50' },
  { label: 'FAQ', href: '#faq' },
];

export const footerNavigation = {
  product: [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Why Earlynix', href: '#why-earlynix' },
    { label: 'Founding Members', href: '#founding-50' },
    { label: 'FAQ', href: '#faq' },
  ],
  roles: [
    { label: 'Frontend Developer', href: '#waitlist' },
    { label: 'Backend Developer', href: '#waitlist' },
    { label: 'Full Stack Developer', href: '#waitlist' },
    { label: 'Software Engineer (SDE)', href: '#waitlist' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};
