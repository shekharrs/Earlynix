import React from 'react';
import { CheckCircle2, ShieldCheck, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface WaitlistSuccessProps {
  email?: string;
  isDuplicate?: boolean;
  message?: string;
  onReset?: () => void;
}

export const WaitlistSuccess: React.FC<WaitlistSuccessProps> = ({
  email,
  isDuplicate = false,
  message,
  onReset,
}) => {
  return (
    <div className="rounded-card bg-white p-6 sm:p-8 text-center border border-brand-border shadow-subtle animate-fadeIn">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-brand-success mb-4 ring-8 ring-emerald-50/50">
        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
      </div>

      <h3 className="text-xl font-display font-medium text-brand-ink">
        {isDuplicate ? "You're Already on the List" : "You're on the Founding Waitlist"}
      </h3>

      <p className="mt-2 text-sm text-brand-muted font-sans leading-relaxed max-w-md mx-auto">
        {message ||
          (isDuplicate
            ? "We already have your registration on file. We'll keep you updated as beta cohorts open."
            : "We'll contact you at your email when your early access invitation is ready.")}
      </p>

      {email && (
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-btn bg-brand-paper border border-brand-border text-xs text-brand-ink font-mono">
          <Mail className="h-3.5 w-3.5 text-brand-forest" />
          <span>{email}</span>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-brand-border-subtle text-left space-y-2.5 text-xs font-sans text-brand-muted">
        <div className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-brand-forest shrink-0 mt-0.5" />
          <span>
            <strong>First 50 founding cohort:</strong> Onboarded in rolling batches for personalized feedback and free access during beta.
          </span>
        </div>
      </div>

      {onReset && (
        <div className="mt-6">
          <Button variant="outline" size="sm" onClick={onReset}>
            Register another email
          </Button>
        </div>
      )}
    </div>
  );
};
