import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
  onOpenWaitlist?: () => void;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  onOpenWaitlist,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-brand-ivory text-brand-text">
      <Navbar onOpenWaitlist={onOpenWaitlist} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
