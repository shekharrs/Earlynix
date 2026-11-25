import React, { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { WaitlistForm } from './WaitlistForm';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen,
  onClose,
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
        className="fixed inset-0 bg-brand-ink/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white rounded-card shadow-popover border border-brand-border p-6 sm:p-8 z-10 my-8 text-left">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-brand-muted hover:text-brand-ink rounded-btn hover:bg-brand-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-forest"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-brand-sage/60 text-brand-forest text-xs font-sans font-semibold mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Founding 50 Beta Access</span>
          </div>
          <h2
            id="waitlist-modal-title"
            className="text-2xl font-display font-medium text-brand-ink tracking-tight"
          >
            Join the Earlynix Waitlist
          </h2>
          <p className="mt-1 text-sm text-brand-muted font-sans">
            Be one of the first 50 founding members. Free access throughout beta.
          </p>
        </div>

        {/* Form */}
        <WaitlistForm variant="inline" />
      </div>
    </div>
  );
};
