import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WaitlistNotificationPopup } from '@/features/waitlist/components/WaitlistNotificationPopup';
import { WaitlistModal } from '@/features/waitlist/components/WaitlistModal';

interface PageLayoutProps {
  children: React.ReactNode;
  onOpenWaitlist?: () => void;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  onOpenWaitlist,
}) => {
  const [isFallbackModalOpen, setIsFallbackModalOpen] = useState(false);

  const handleOpenWaitlist = () => {
    if (onOpenWaitlist) {
      onOpenWaitlist();
    } else {
      setIsFallbackModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
      <Navbar onOpenWaitlist={handleOpenWaitlist} />
      <main className="flex-1">{children}</main>
      <Footer onOpenWaitlist={handleOpenWaitlist} />
      <WaitlistNotificationPopup />
      {!onOpenWaitlist && (
        <WaitlistModal
          isOpen={isFallbackModalOpen}
          onClose={() => setIsFallbackModalOpen(false)}
        />
      )}
    </div>
  );
};
