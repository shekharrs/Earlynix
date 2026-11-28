import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { WaitlistForm } from './WaitlistForm';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-midnight/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-popover border border-brand-border p-4 sm:p-6 lg:p-8 z-10 my-auto max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 p-2 text-brand-text-muted hover:text-brand-midnight rounded-lg hover:bg-brand-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine transition-colors"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Modal Header */}
        <div className="mb-4 sm:mb-6 text-left pr-8 sm:pr-0">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-tangerine-light text-brand-tangerine text-xs font-semibold mb-2">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Founding 50 Beta Access</span>
          </div>
          <h2
            id="waitlist-modal-title"
            className="text-xl sm:text-2xl font-bold font-heading text-brand-midnight tracking-tight"
          >
            Join the Earlynix Waitlist
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-brand-text-muted">
            Be one of the first 50 founding members. Free access throughout beta.
          </p>
        </div>

        {/* Form */}
        <WaitlistForm variant="inline" initialEmail={initialEmail} />
      </div>
    </div>
  );
};
