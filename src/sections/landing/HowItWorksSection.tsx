import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Check,
  GitCommitHorizontal,
  Radio,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

interface CopilotPromptItem {
  id: 'timing' | 'stack' | 'angle';
  label: string;
  headline: string;
  body: string;
  badge: string;
}

const COPILOT_PROMPTS: CopilotPromptItem[] = [
  {
    id: 'timing',
    label: 'Why reach out now?',
    headline: 'Early pre-vacancy window',
    body: 'KubeScale closed a $2.8M Seed and appointed a new Head of Engineering while launching a public telemetry-console repo—before formal job boards fill.',
    badge: '3 public signals aligned',
  },
  {
    id: 'stack',
    label: 'Tech stack fit',
    headline: 'High frontend overlap',
    body: 'Observable commits show TypeScript, React 18, and real-time canvas rendering—matching your published real-time workflow editor project.',
    badge: 'React 18 · TypeScript · Go',
  },
  {
    id: 'angle',
    label: 'Outreach angle',
    headline: 'Lead with relevant engineering work',
    body: 'Reference the live stream performance in their public telemetry console and offer a brief walkthrough of how you handled frame-rate bottlenecks.',
    badge: 'Always reviewed by you',
  },
];

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export const HowItWorksSection: React.FC = () => {
  const [tick, setTick] = useState<number>(0);
  const [selectedPromptId, setSelectedPromptId] = useState<'timing' | 'stack' | 'angle' | null>(
    null
  );
  const prefersReducedMotion = usePrefersReducedMotion();

  // Ambient synchronized simulation loop (zero user playback clutter)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setTick((prev) => prev + 1);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const radarStep = prefersReducedMotion ? 3 : tick % 5;
  const chatStep = prefersReducedMotion ? 4 : tick % 7;
  const trackerStage = prefersReducedMotion ? 2 : tick % 4;

  const autoPromptIndex = prefersReducedMotion ? 0 : Math.floor(tick / 3) % COPILOT_PROMPTS.length;
  const activeCopilot =
    COPILOT_PROMPTS.find((item) => item.id === selectedPromptId) ||
    COPILOT_PROMPTS[autoPromptIndex];

  return (
    <section
      id="features"
      className="relative border-t border-white/[0.08] bg-black text-white py-20 sm:py-24 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16 overflow-x-clip"
    >
      {/* Subtle Top Transition Glow connecting cleanly from Hero Dashboard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 sm:h-52"
        style={{
          background:
            'radial-gradient(65% 100% at 50% 0%, rgba(48,128,255,0.08) 0%, rgba(124,58,237,0.03) 45%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <div className="max-w-2xl text-left mb-10 sm:mb-12 lg:mb-14 space-y-3">
          <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-site-blue-400">
            Inside Earlynix
          </p>
          <h2 className="text-[24px] min-[400px]:text-[28px] sm:text-4xl lg:text-[46px] font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12] text-balance">
            Every early signal, role, and conversation in one place.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
            See what Earlynix watches, how it separates verified openings from early signals, and how it helps you start grounded conversations—live.
          </p>
        </div>

        {/* 12-Column Asymmetric Real-Time Bento Grid (Mobile 1-col, Tablet 2-col, Desktop 12-col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 text-left">
          {/* =================================================================
              CARD 01 (7 Cols): Real-Time Signal Radar
          ================================================================== */}
          <div className="md:col-span-2 lg:col-span-7 group relative rounded-2xl border border-white/[0.11] hover:border-white/[0.2] bg-[#060608] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)] flex flex-col justify-between transition-colors duration-300">
            {!prefersReducedMotion && (
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[1.5px] overflow-hidden z-20">
                <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-site-blue-400 to-transparent animate-radarSweep" />
              </div>
            )}

            <div className="relative z-10 p-4 sm:p-7 pb-4 space-y-3.5 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Radio className="size-3.5 text-site-blue-400 shrink-0" aria-hidden="true" />
                  <span className="text-zinc-200 truncate">KubeScale Infrastructure</span>
                  <span className="hidden sm:inline">· Signal Radar</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] text-zinc-300 shrink-0">
                  <span className="size-1.5 rounded-full bg-site-blue-400 animate-pulse" />
                  <span>Live feed</span>
                </span>
              </div>

              <div className="space-y-2.5">
                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 px-3.5 sm:px-4 py-3 rounded-xl border transition-all duration-500 ${
                    radarStep === 0
                      ? 'opacity-100 translate-y-0 bg-[#151822] border-site-blue-500/45 shadow-[0_0_24px_rgba(48,128,255,0.12)]'
                      : 'opacity-100 translate-y-0 bg-[#131317] border-white/[0.08]'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <span className="size-7 rounded-lg bg-site-blue-500/15 border border-site-blue-500/30 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      <GitCommitHorizontal className="size-3.5 text-site-blue-400" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-medium text-white sm:truncate">
                        +31 commits in public <span className="font-mono text-zinc-300">telemetry-console</span>
                      </p>
                      <p className="text-[11px] text-zinc-400 sm:truncate">
                        TypeScript · React 18 · Real-time state streams
                      </p>
                    </div>
                  </div>
                  <span className="pl-10 sm:pl-0 text-[10px] font-mono text-zinc-400 shrink-0">
                    GitHub · 2h ago
                  </span>
                </div>

                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 px-3.5 sm:px-4 py-3 rounded-xl border transition-all duration-500 ${
                    radarStep === 1
                      ? 'opacity-100 translate-y-0 bg-[#181423] border-purple-500/45 shadow-[0_0_24px_rgba(168,85,247,0.12)]'
                      : radarStep >= 2
                      ? 'opacity-100 translate-y-0 bg-[#131317] border-white/[0.08]'
                      : 'opacity-25 translate-y-1.5 bg-[#0e0e11] border-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <span className="size-7 rounded-lg bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      <UserCheck className="size-3.5 text-purple-300" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-medium text-white sm:truncate">
                        Tanya Malhotra joined as Head of Engineering
                      </p>
                      <p className="text-[11px] text-zinc-400 sm:truncate">
                        Previously led platform teams scaling developer tools
                      </p>
                    </div>
                  </div>
                  <span className="pl-10 sm:pl-0 text-[10px] font-mono text-zinc-400 shrink-0">
                    Observed · 3d ago
                  </span>
                </div>

                <div
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 px-3.5 sm:px-4 py-3 rounded-xl border transition-all duration-500 ${
                    radarStep === 2
                      ? 'opacity-100 translate-y-0 bg-[#1a1611] border-amber-500/45 shadow-[0_0_24px_rgba(245,158,11,0.1)]'
                      : radarStep >= 3
                      ? 'opacity-100 translate-y-0 bg-[#131317] border-white/[0.08]'
                      : 'opacity-25 translate-y-1.5 bg-[#0e0e11] border-white/[0.04]'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0">
                    <span className="size-7 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                      <TrendingUp className="size-3.5 text-amber-300" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-medium text-white sm:truncate">
                        $2.8M Seed closed to scale observability console
                      </p>
                      <p className="text-[11px] text-zinc-400 sm:truncate">
                        Early engineering squad formation likely
                      </p>
                    </div>
                  </div>
                  <span className="pl-10 sm:pl-0 text-[10px] font-mono text-zinc-400 shrink-0">
                    Filing · 1w ago
                  </span>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] min-[400px]:text-xs border transition-all duration-500 ${
                    radarStep >= 3
                      ? 'opacity-100 scale-100 bg-[#161922] border-site-blue-500/45 text-white shadow-lg'
                      : 'opacity-45 scale-[0.98] bg-[#121215] border-white/[0.08] text-zinc-400'
                  }`}
                >
                  <span className="size-4 rounded-full bg-site-blue-500 flex items-center justify-center text-black shrink-0">
                    <Check className="size-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span className="font-medium">Potential hiring signal surfaced</span>
                </span>
                <span className="text-[10.5px] min-[400px]:text-[11px] font-mono text-zinc-500">
                  Source &amp; date attached
                </span>
              </div>
            </div>

            {/* Horizon Glow Footer */}
            <div className="relative px-4 sm:px-7 pt-9 pb-5 sm:pt-10 sm:pb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(120% 115% at 30% 110%, rgba(56,189,248,0.55) 0%, rgba(48,128,255,0.72) 34%, rgba(124,58,237,0.45) 66%, rgba(6,6,8,0) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay bg-noise-grain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#060608] to-transparent"
              />
              <div className="relative z-10 space-y-1">
                <h3 className="text-base sm:text-lg font-[560] text-white tracking-[-0.015em]">
                  Spot momentum before job boards do
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-xl">
                  Track public repository bursts, leadership hires, and funding milestones—clearly labeled so momentum is never disguised as an open vacancy.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================================
              CARD 02 (5 Cols): Direct Conversations in Real Time (Image 1 Inspired)
          ================================================================== */}
          <div className="md:col-span-1 lg:col-span-5 group relative rounded-2xl border border-white/[0.11] hover:border-white/[0.2] bg-[#060608] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)] flex flex-col justify-between transition-colors duration-300">
            <div className="relative z-10 p-4 sm:p-7 pb-4 space-y-3 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 text-[10.5px] min-[400px]:text-[11px] font-mono text-zinc-500">
                <span className="text-zinc-200 truncate">Tanya Malhotra · Head of Eng</span>
                <span className="text-[10px] text-zinc-400 shrink-0">Reviewed by you</span>
              </div>

              {/* Animated Message Thread */}
              <div className="space-y-2.5 text-[12px] min-[400px]:text-xs">
                <div
                  className={`flex justify-end transition-all duration-500 ${
                    chatStep >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                >
                  <div className="max-w-[92%] min-[420px]:max-w-[88%] rounded-2xl rounded-br-sm bg-[#2585ff] text-white px-3.5 py-2.5 leading-relaxed shadow-md">
                    Hi Tanya, saw KubeScale&apos;s new telemetry console repo. Built a React 18 real-time canvas debugger recently.
                  </div>
                </div>

                <div className="flex justify-start min-h-[48px] sm:min-h-[54px] items-center">
                  {chatStep === 1 ? (
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#232327] border border-white/[0.06] px-4 py-3">
                      <span className="size-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:0ms]" />
                      <span className="size-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:150ms]" />
                      <span className="size-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:300ms]" />
                    </div>
                  ) : (
                    <div
                      className={`max-w-[92%] min-[420px]:max-w-[88%] rounded-2xl rounded-bl-sm bg-[#232327] text-zinc-100 px-3.5 py-2.5 leading-relaxed border border-white/[0.06] transition-all duration-500 ${
                        chatStep >= 2
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-2 pointer-events-none'
                      }`}
                    >
                      Thanks for noticing! Spinning up our console UI squad now—open to an intro call?
                    </div>
                  )}
                </div>

                <div
                  className={`flex justify-end transition-all duration-500 ${
                    chatStep >= 3
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-2 pointer-events-none'
                  }`}
                >
                  <div className="max-w-[82%] sm:max-w-[78%] rounded-2xl rounded-br-sm bg-[#2585ff] text-white px-3.5 py-2 leading-relaxed shadow-md">
                    Thursday works great for me.
                  </div>
                </div>

                <div
                  className={`pt-0.5 flex justify-start transition-all duration-500 ${
                    chatStep >= 4
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-2 pointer-events-none'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1b1b1f] border border-white/[0.12] text-white text-xs font-medium shadow-md">
                    <span className="size-4 rounded-full bg-emerald-400 flex items-center justify-center text-black shrink-0">
                      <Check className="size-2.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>Intro call scheduled</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Blue -> Indigo -> Coral Horizon Glow */}
            <div className="relative px-4 sm:px-7 pt-9 pb-5 sm:pt-10 sm:pb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,6,8,0) 0%, rgba(37,99,235,0.62) 34%, rgba(124,58,237,0.52) 66%, rgba(251,146,160,0.72) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay bg-noise-grain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#060608] to-transparent"
              />
              <div className="relative z-10 space-y-1">
                <h3 className="text-base sm:text-lg font-[560] text-white tracking-[-0.015em]">
                  Direct outreach with real context
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  Identify engineering leads and draft messages tied to real company activity—always reviewed and sent by you.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================================
              CARD 03 (5 Cols): Interactive Signal Copilot
          ================================================================== */}
          <div className="md:col-span-1 lg:col-span-5 group relative rounded-2xl border border-white/[0.11] hover:border-white/[0.2] bg-[#060608] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)] flex flex-col justify-between transition-colors duration-300">
            <div className="relative z-10 p-4 sm:p-7 pb-4 space-y-4 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <Sparkles className="size-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Signal Copilot</span>
                </span>
                <span className="text-[10px] text-zinc-400">Tap any question</span>
              </div>

              {/* Interactive Prompt Switcher */}
              <div className="flex flex-wrap gap-1.5">
                {COPILOT_PROMPTS.map((item) => {
                  const isActive = activeCopilot.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPromptId(item.id)}
                      className={`px-3 py-1.5 sm:py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white text-black border-white shadow-sm'
                          : 'bg-[#121216] text-zinc-400 border-white/[0.08] hover:text-white hover:border-white/[0.2]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Copilot Synthesis Card */}
              <div className="rounded-xl p-3.5 sm:p-4 bg-[#111517] border border-emerald-500/30 space-y-2.5 transition-all duration-300">
                <div className="flex flex-col min-[460px]:flex-row min-[460px]:items-center justify-between gap-2">
                  <span className="text-xs font-[550] text-white">{activeCopilot.headline}</span>
                  <span className="self-start min-[460px]:self-auto text-[10px] font-mono text-emerald-300 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 shrink-0">
                    {activeCopilot.badge}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {activeCopilot.body}
                </p>
              </div>
            </div>

            {/* Emerald -> Cobalt Horizon Glow */}
            <div className="relative px-4 sm:px-7 pt-9 pb-5 sm:pt-10 sm:pb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(125% 110% at 35% 110%, rgba(16,185,129,0.48) 0%, rgba(14,165,233,0.52) 42%, rgba(37,99,235,0.34) 72%, rgba(6,6,8,0) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay bg-noise-grain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#060608] to-transparent"
              />
              <div className="relative z-10 space-y-1">
                <h3 className="text-base sm:text-lg font-[560] text-white tracking-[-0.015em]">
                  Synthesize company context in seconds
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Ask why timing matters, inspect observable tech stacks, and refine your angle before reaching out.
                </p>
              </div>
            </div>
          </div>

          {/* =================================================================
              CARD 04 (7 Cols): Unified Signal & Application Workspace
          ================================================================== */}
          <div className="md:col-span-2 lg:col-span-7 group relative rounded-2xl border border-white/[0.11] hover:border-white/[0.2] bg-[#060608] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.7)] flex flex-col justify-between transition-colors duration-300">
            <div className="relative z-10 p-4 sm:p-7 pb-4 space-y-4 flex-1 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
                <span className="inline-flex items-center gap-2 text-zinc-200">
                  <Briefcase className="size-3.5 text-purple-300" aria-hidden="true" />
                  <span>Opportunity Workspace · Sync</span>
                </span>
                <span className="text-[10px] text-zinc-400">
                  Signals, outreach &amp; applications
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { step: 0, label: 'Saved Signal', sub: 'KubeScale · Telemetry UI' },
                  { step: 1, label: 'Outreach Sent', sub: 'Tanya Malhotra · Reviewed' },
                  { step: 2, label: 'In Discussion', sub: 'Intro Call · Thu 4:00 PM' },
                ].map((col) => {
                  const isCurrent =
                    trackerStage === col.step ||
                    (trackerStage === 3 && col.step === 2);
                  const isDone = trackerStage > col.step;
                  return (
                    <div
                      key={col.label}
                      className={`rounded-xl p-3 sm:p-3.5 border transition-all duration-500 flex sm:block items-center justify-between gap-3 sm:space-y-2 ${
                        isCurrent
                          ? 'bg-[#171524] border-purple-400/55 shadow-[0_0_28px_rgba(168,85,247,0.18)]'
                          : isDone
                          ? 'bg-[#131317] border-white/[0.14]'
                          : 'bg-[#0e0e11] border-white/[0.06] opacity-60'
                      }`}
                    >
                      <div className="flex sm:flex-col items-center sm:items-stretch gap-3 sm:gap-2 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-mono uppercase tracking-wider ${
                              isCurrent ? 'text-purple-300' : 'text-zinc-400'
                            }`}
                          >
                            0{col.step + 1}
                          </span>
                          {(isCurrent || isDone) && (
                            <span
                              className={`hidden sm:inline-block size-2 rounded-full ${
                                isCurrent ? 'bg-purple-400 animate-pulse' : 'bg-emerald-400'
                              }`}
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-[550] text-white">{col.label}</p>
                          <p className="text-[11px] text-zinc-400 leading-snug">{col.sub}</p>
                        </div>
                      </div>
                      {(isCurrent || isDone) && (
                        <span
                          className={`sm:hidden size-2 rounded-full shrink-0 ${
                            isCurrent ? 'bg-purple-400 animate-pulse' : 'bg-emerald-400'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#121216] border border-white/[0.08] text-xs">
                <span className="text-zinc-200">
                  Confirmed openings &amp; saved signals synced
                </span>
                <span className="text-[10px] font-mono text-purple-300 shrink-0">
                  Live sync
                </span>
              </div>
            </div>

            {/* Violet -> Magenta Horizon Glow */}
            <div className="relative px-4 sm:px-7 pt-9 pb-5 sm:pt-10 sm:pb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(125% 110% at 60% 110%, rgba(168,85,247,0.56) 0%, rgba(124,58,237,0.58) 38%, rgba(236,72,153,0.38) 68%, rgba(6,6,8,0) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25 mix-blend-overlay bg-noise-grain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#060608] to-transparent"
              />
              <div className="relative z-10 space-y-1">
                <h3 className="text-base sm:text-lg font-[560] text-white tracking-[-0.015em]">
                  Every company, opening, and follow-up organized
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-xl">
                  Keep saved hiring signals, confirmed job applications, outreach history, and conversation follow-ups cleanly structured in one workspace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
