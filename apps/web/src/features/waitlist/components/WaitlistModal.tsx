import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { WaitlistForm } from './WaitlistForm';
import { EarlynixMark } from '@/components/common/Logo';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEmail?: string;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen,
  onClose,
  initialEmail,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 min-[420px]:p-4 sm:p-6 overflow-y-auto animate-fadeIn"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Single Cohesive Modal Card */}
      <div className="relative w-full max-w-lg max-h-[calc(100dvh-1.5rem)] overflow-y-auto bg-[#111111] text-foreground rounded-2xl border border-white/[0.12] ring-1 ring-inset ring-white/[0.05] shadow-[0_24px_80px_rgba(0,0,0,0.85)] p-4 min-[420px]:p-5 sm:p-7 z-10 my-auto">
        {/* Subtle top edge specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 size-10 flex items-center justify-center text-zinc-400 hover:text-white rounded-lg hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="size-4" />
        </button>

        <div className="space-y-5">
          <div className="text-left space-y-2 pr-8">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[10px] font-sans font-medium tracking-[0.1em] uppercase text-zinc-300">
              <EarlynixMark className="size-3 text-white" />
              <span>First 50 Early Access</span>
            </span>
            <h3
              id="waitlist-modal-title"
              className="text-xl sm:text-2xl font-[550] tracking-[-0.025em] text-white font-sans"
            >
              Join the First 50
            </h3>
            <p className="text-xs sm:text-[13.5px] text-zinc-400 leading-relaxed">
              Open to developers at all experience levels. Complimentary early access for our first 50 members.
            </p>
          </div>

          <div className="pt-1 border-t border-white/[0.07]">
            <WaitlistForm
              variant="inline"
              initialEmail={initialEmail}
              autoFocusEmail
              onClose={onClose}
              className="pt-3"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
