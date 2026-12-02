import React, { useEffect, useState } from 'react';
import { X, Check, Sparkles } from 'lucide-react';
import { EarlynixMark } from '@/components/common/Logo';

export interface WaitlistJoinedDetail {
  email?: string;
  fullName?: string;
  experience?: string;
  preferredRole?: string;
  isDuplicate?: boolean;
}

export const WAITLIST_JOINED_EVENT = 'earlynix:waitlist-joined';

export function dispatchWaitlistJoined(detail: WaitlistJoinedDetail) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<WaitlistJoinedDetail>(WAITLIST_JOINED_EVENT, { detail }));
  }
}

export const WaitlistNotificationPopup: React.FC = () => {
  const [payload, setPayload] = useState<(WaitlistJoinedDetail & { key: number }) | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleEvent = (event: Event) => {
      const customEvent = event as CustomEvent<WaitlistJoinedDetail>;
      setPayload({
        ...customEvent.detail,
        key: Date.now(),
      });
    };

    window.addEventListener(WAITLIST_JOINED_EVENT, handleEvent);
    return () => window.removeEventListener(WAITLIST_JOINED_EVENT, handleEvent);
  }, []);

  useEffect(() => {
    if (!payload || isHovered) return;

    const timer = window.setTimeout(() => {
      setPayload(null);
    }, 6500);

    return () => window.clearTimeout(timer);
  }, [payload, isHovered]);

  if (!payload) return null;

  const firstName = payload.fullName?.trim().split(/\s+/)[0];
  const headline = payload.isDuplicate
    ? 'Already on the First 50 List'
    : firstName
    ? `You’re on the list, ${firstName}`
    : 'Early Access Spot Reserved';

  return (
    <div
      key={payload.key}
      role="status"
      aria-live="polite"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:bottom-6 sm:right-6 z-[60] sm:w-[390px] rounded-2xl border border-white/[0.14] bg-[#101013]/95 backdrop-blur-xl shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden animate-popupIn text-left"
    >
      {/* Subtle Violet / Sapphire Ambient Corner Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full opacity-35 blur-2xl"
        style={{
          background: 'radial-gradient(circle, #7928CA 0%, #3080FF 55%, transparent 75%)',
        }}
      />

      {/* Top Specular Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      <div className="relative p-4 sm:p-4.5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            {/* Brand Emblem + Confirmed Check */}
            <div className="relative size-10 rounded-xl bg-white/[0.06] border border-white/[0.12] flex items-center justify-center shrink-0">
              <EarlynixMark className="size-5 text-white" />
              <span className="absolute -bottom-1 -right-1 size-4 rounded-full bg-emerald-500 text-black flex items-center justify-center ring-2 ring-[#101013]">
                <Check className="size-2.5 stroke-[3]" aria-hidden="true" />
              </span>
            </div>

            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.12em] text-emerald-400 font-medium">
                <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{payload.isDuplicate ? 'Profile Verified' : 'Signal Locked · First 50'}</span>
              </div>
              <h4 className="text-sm font-[560] text-white tracking-[-0.015em] mt-0.5 truncate">
                {headline}
              </h4>
              {payload.email && (
                <p className="text-[11.5px] text-zinc-400 font-mono truncate mt-0.5">
                  {payload.email}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPayload(null)}
            aria-label="Dismiss notification"
            className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 cursor-pointer"
          >
            <X className="size-3.5" />
          </button>
        </div>

        {/* Personalized Selection Chips */}
        {(payload.experience || payload.preferredRole) && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/[0.07]">
            {payload.experience && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[10.5px] text-zinc-200">
                <Sparkles className="size-2.5 text-site-blue-400" aria-hidden="true" />
                <span>{payload.experience}</span>
              </span>
            )}
            {payload.preferredRole && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[10.5px] text-zinc-300">
                {payload.preferredRole}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Subtle Auto-Dismiss Timer Bar */}
      {!isHovered && (
        <div className="h-[2px] w-full bg-white/[0.06]">
          <div className="h-full w-full bg-gradient-to-r from-site-blue-400 via-purple-400 to-emerald-400 animate-waitlistTimer" />
        </div>
      )}
    </div>
  );
};
