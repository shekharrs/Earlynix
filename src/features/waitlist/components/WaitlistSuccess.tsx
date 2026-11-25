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
    <div className="rounded-xl bg-white p-6 sm:p-8 text-center border border-brand-border shadow-subtle animate-fadeIn">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-brand-success mb-4 ring-8 ring-emerald-50/50">
        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
      </div>

      <h3 className="text-xl font-bold font-heading text-brand-midnight">
        {isDuplicate ? "You're Already on the List!" : "You're on the Founding Waitlist!"}
      </h3>

      <p className="mt-2 text-sm text-brand-text-muted leading-relaxed max-w-md mx-auto">
        {message ||
          (isDuplicate
            ? "We already have your registration on file. We'll keep you updated as beta cohorts open."
            : "We'll contact you at your email when your early access is ready.")}
      </p>

      {email && (
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-ivory border border-brand-border text-xs text-brand-midnight font-mono">
          <Mail className="h-3.5 w-3.5 text-brand-tangerine" />
          <span>{email}</span>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-brand-border-light text-left space-y-2.5 text-xs text-brand-text-muted">
        <div className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-brand-success shrink-0 mt-0.5" />
          <span>
            <strong>First 50 founding cohort:</strong> Admitted in rolling batches for personalized feedback and free access during beta.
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
