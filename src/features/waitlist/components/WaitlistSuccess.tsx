import React from 'react';
import { Check, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EarlynixMark } from '@/components/common/Logo';

interface WaitlistSuccessProps {
  email?: string;
  fullName?: string;
  experience?: string;
  preferredRole?: string;
  isDuplicate?: boolean;
  message?: string;
  onReset?: () => void;
  onClose?: () => void;
}

export const WaitlistSuccess: React.FC<WaitlistSuccessProps> = ({
  email,
  fullName,
  experience,
  preferredRole,
  isDuplicate = false,
  message,
  onReset,
  onClose,
}) => {
  const firstName = fullName?.trim().split(/\s+/)[0];

  return (
    <div className="space-y-4 text-left animate-fadeIn">
      {/* Celebratory Header */}
      <div className="text-center space-y-2">
        <div className="relative mx-auto flex size-12 items-center justify-center rounded-2xl bg-white/[0.05] border border-white/[0.12] shadow-[0_0_28px_rgba(16,185,129,0.18)]">
          <EarlynixMark className="size-6 text-white" />
          <span className="absolute -bottom-1.5 -right-1.5 size-5 rounded-full bg-emerald-500 text-black flex items-center justify-center ring-2 ring-[#111111]">
            <Check className="size-3 stroke-[3]" aria-hidden="true" />
          </span>
        </div>

        <h3 className="text-xl font-[560] tracking-[-0.024em] font-sans text-white pt-1">
          {isDuplicate
            ? "You're Already on the List"
            : firstName
            ? `Welcome to the First 50, ${firstName}`
            : 'Early Access Spot Reserved'}
        </h3>

        <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed max-w-md mx-auto">
          {message ||
            (isDuplicate
              ? "We already have your registration on file. We'll notify you as early access opens."
              : "We've locked in your spot and will reach out as rolling invitations go out.")}
        </p>
      </div>

      {/* Personalized Digital Member Pass */}
      <div className="relative rounded-2xl bg-[#0b0b0e] border border-white/[0.12] overflow-hidden shadow-inner">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full opacity-30 blur-2xl"
          style={{
            background: 'radial-gradient(circle, #7928CA 0%, #3080FF 55%, transparent 80%)',
          }}
        />

        {/* Pass Top Header */}
        <div className="relative flex items-center justify-between px-4 py-2.5 border-b border-dashed border-white/[0.1] bg-white/[0.02]">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-300">
            <EarlynixMark className="size-3.5 text-white" />
            <span>Earlynix · First 50 Pass</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
            <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{isDuplicate ? 'Registered' : 'Confirmed'}</span>
          </span>
        </div>

        {/* Pass Member Details */}
        <div className="relative p-4 space-y-2.5">
          <div>
            {fullName && (
              <p className="text-sm font-semibold text-white tracking-tight">
                {fullName}
              </p>
            )}
            {email && (
              <p className="text-xs font-mono text-zinc-400 mt-0.5 break-all">
                {email}
              </p>
            )}
          </div>

          {(experience || preferredRole) && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {experience && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-[11px] text-zinc-200">
                  <Sparkles className="size-3 text-site-blue-400 shrink-0" aria-hidden="true" />
                  <span>{experience}</span>
                </span>
              )}
              {preferredRole && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-[11px] text-zinc-300">
                  {preferredRole}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Compact Next-Step Progress Strip */}
      <div className="rounded-xl bg-white/[0.02] border border-white/[0.07] p-3 flex items-start gap-2.5 text-xs text-zinc-400">
        <ShieldCheck className="size-4 text-emerald-400 shrink-0 mt-0.5" />
        <span className="leading-relaxed">
          <strong className="text-zinc-200 font-medium">Complimentary early access:</strong> Invitations roll out in batches to developers across all experience levels.
        </span>
      </div>

      {/* Actions */}
      {(onClose || onReset) && (
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
          {onClose && (
            <Button variant="primary" size="md" onClick={onClose} className="px-6 group">
              <span>Done</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Button>
          )}
          {onReset && (
            <Button variant="secondary" size="md" onClick={onReset} className="px-4">
              Register another email
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
