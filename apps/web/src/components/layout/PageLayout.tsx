import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WaitlistNotificationPopup } from '@/features/waitlist/components/WaitlistNotificationPopup';

interface PageLayoutProps {
  children: React.ReactNode;
  onOpenWaitlist?: () => void;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  onOpenWaitlist,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar onOpenWaitlist={onOpenWaitlist} />
      <main className="flex-1">{children}</main>
      <Footer onOpenWaitlist={onOpenWaitlist} />
      <WaitlistNotificationPopup />
    </div>
  );
};
