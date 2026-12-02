import React, { useState } from 'react';
import {
  Sparkles,
  Briefcase,
  Play,
  Star,
  Send,
  Search,
  MessageSquare,
  Mic,
  Calendar,
} from 'lucide-react';

export const ProductShowcaseSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    { id: 'profile', label: 'Build your profile' },
    { id: 'track', label: 'Track applications' },
    { id: 'interview', label: 'Practice interviews' },
    { id: 'replies', label: 'Hear back fast' },
    { id: 'found', label: 'Get found' },
  ];

  return (
    <section id="features" className="relative border-b border-border bg-black text-white py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <p className="text-2xs font-mono tracking-widest uppercase text-muted-foreground mb-3">
            Search Management
          </p>
          <h2 className="text-3xl sm:text-5xl font-[510] font-sans tracking-[-0.022em] text-white leading-[1.12]">
            Structure and clarity across <br /> your whole search.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            One place to show real work, track every application, and get found by teams that want proof, not paper.
          </p>
        </div>

        {/* 12-Column Layout with Sticky Left Stepper (Rightfit Exact) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 text-left">
          {/* Left Column: Sticky Vertical Nav Stepper */}
          <nav aria-label="Feature navigation" className="hidden lg:col-span-4 lg:block border-r border-border/70 pr-6">
            <ul className="sticky top-28 flex flex-col gap-2 py-6">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <li key={step.id} className="relative">
                    {/* Active vertical hairline */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-1 -left-px w-[2px] bg-white transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`w-full px-6 py-2 text-left text-sm font-[510] tracking-[-0.011em] transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? 'text-white'
                          : 'text-muted-foreground/60 hover:text-muted-foreground'
                      }`}
                    >
                      {step.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Column: Radiant Gradient Containers & Interactive Frames (8 Cols) */}
          <div className="lg:col-span-8 space-y-20">
            {/* ============================================================
                FIG 0.2: Applications Tracking Kanban
            ============================================================= */}
            <div className="space-y-6">
              <div className="relative rounded-2xl p-4 sm:p-7 bg-fig-blue-pink overflow-hidden shadow-2xl">
                {/* Fig Label */}
                <div className="flex items-center justify-between pb-3 text-2xs font-mono text-white/80">
                  <span>FIG 0.2</span>
                  <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                    <Sparkles className="size-3 text-site-blue-300" />
                    <span>Ask Aarav</span>
                  </span>
                </div>

                {/* Dark Board Container */}
                <div className="rounded-xl border border-white/15 bg-black/85 backdrop-blur-xl p-4 sm:p-5 text-xs text-white">
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <span className="font-semibold text-sm flex items-center gap-2">
                      <Briefcase className="size-4 text-site-blue-400" />
                      Applications
                      <span className="text-[10px] font-mono text-muted-foreground px-1.5 py-0.5 rounded bg-secondary">6 active</span>
                    </span>
                  </div>

                  {/* 3 Columns */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                    {/* Applied Column */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-site-blue-400 font-medium">
                        <span className="size-1.5 rounded-full bg-site-blue-400" />
                        <span>Applied (3)</span>
                      </div>
                      <div className="p-3 rounded-lg bg-[#181818] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">Runable</span>
                          <span className="text-[9px] font-mono text-muted-foreground">2d ago</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground">Product Engineer</p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#181818] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">Smallest AI</span>
                          <span className="text-[9px] font-mono text-muted-foreground">5d ago</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground">Frontend Engineer</p>
                      </div>
                    </div>

                    {/* Interviewing Column */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-400 font-medium">
                        <span className="size-1.5 rounded-full bg-amber-400" />
                        <span>Interviewing (2)</span>
                      </div>
                      <div className="p-3 rounded-lg bg-[#181818] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">Cardboard</span>
                          <span className="text-[9px] font-mono text-amber-300">Thu, 4:00 PM</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground">Founding Design Engineer</p>
                      </div>
                      <div className="p-3 rounded-lg bg-[#181818] border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">Stack AI</span>
                          <span className="text-[9px] font-mono text-amber-300">Round 2 of 3</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground">Forward Deployed Engineer</p>
                      </div>
                    </div>

                    {/* Offer Column */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 font-medium">
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                        <span>Offer (1)</span>
                      </div>
                      <div className="p-3 rounded-lg bg-[#181818] border border-emerald-500/30 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">Human Archive</span>
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                        </div>
                        <p className="text-[11px] text-muted-foreground">Senior Frontend Engineer</p>
                        <span className="inline-flex items-center gap-1 text-[9.5px] font-mono text-emerald-300 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                          <Star className="size-2.5 fill-emerald-300" /> Offer in review
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explanatory Headline Underneath */}
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-[510] text-white">
                  Walk in ready.{' '}
                  <span className="text-muted-foreground font-normal">
                    Run mock rounds on voice the night before, with an honest debrief after each, so the real interview feels like a rerun.
                  </span>
                </h3>
              </div>
            </div>

            {/* ============================================================
                FIG 0.3: Voice Mock Interview & Scoring Debrief
            ============================================================= */}
            <div className="space-y-6">
              <div className="relative rounded-2xl p-4 sm:p-7 bg-fig-pink-rose overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between pb-3 text-2xs font-mono text-white/80">
                  <span>FIG 0.3</span>
                  <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                    <Sparkles className="size-3 text-pink-300" />
                    <span>Run mock round for Cardboard</span>
                  </span>
                </div>

                {/* Voice Interview Player & Debrief Card */}
                <div className="rounded-xl border border-white/15 bg-black/85 backdrop-blur-xl p-4 sm:p-5 text-xs text-white space-y-4">
                  {/* Player Bar */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#181818] border border-white/10">
                    <div className="flex items-center gap-3">
                      <span className="size-9 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                        <Play className="size-4 fill-white ml-0.5" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">Mock interview with Emma</p>
                        <p className="text-[10px] text-muted-foreground">Founding Design Engineer • Cardboard</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-red-400 font-mono text-[10px]">
                        <Mic className="size-3 animate-pulse" /> 12:48
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-white text-black font-semibold text-[10px]">
                        Resume
                      </span>
                    </div>
                  </div>

                  {/* Transcript */}
                  <div className="space-y-2 text-xs bg-[#121212] p-3 rounded-lg border border-border/80 font-mono">
                    <p className="text-muted-foreground">
                      <strong className="text-white">Emma:</strong> Tell me about a time you cut load time.
                    </p>
                    <p className="text-white">
                      <strong className="text-site-blue-400">You:</strong> I rebuilt the editor&apos;s render path and took 40% off.
                    </p>
                  </div>

                  {/* Debrief Metrics */}
                  <div className="space-y-2.5 pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                      <span>DEBRIEF</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-4">
                        <span className="w-20 text-muted-foreground font-mono">Structure</span>
                        <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full bg-white rounded-full" style={{ width: '86%' }} />
                        </div>
                        <span className="font-mono text-white text-[11px]">86</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="w-20 text-muted-foreground font-mono">Depth</span>
                        <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full bg-white rounded-full" style={{ width: '72%' }} />
                        </div>
                        <span className="font-mono text-white text-[11px]">72</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="w-20 text-muted-foreground font-mono">Clarity</span>
                        <div className="flex-1 h-1.5 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full bg-white rounded-full" style={{ width: '91%' }} />
                        </div>
                        <span className="font-mono text-white text-[11px]">91</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-muted-foreground pt-1">
                      💡 <em>Good story. Lead with the hard metrics next time.</em>
                    </p>
                  </div>
                </div>
              </div>

              {/* Explanatory Headline Underneath */}
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-[510] text-white">
                  Never miss a reply.{' '}
                  <span className="text-muted-foreground font-normal">
                    Your career agent watches every thread and nudges you the moment a recruiter writes back, with a brief ready before the call.
                  </span>
                </h3>
              </div>
            </div>

            {/* ============================================================
                FIG 0.4: Recruiter Action & Smart Scheduling
            ============================================================= */}
            <div className="space-y-6">
              <div className="relative rounded-2xl p-4 sm:p-7 bg-fig-orange-yellow overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between pb-3 text-2xs font-mono text-white/80">
                  <span>FIG 0.4</span>
                  <span className="text-white/60">Auto Assistant</span>
                </div>

                <div className="rounded-xl border border-white/15 bg-black/85 backdrop-blur-xl p-4 sm:p-5 text-xs text-white space-y-4">
                  {/* Recruiter Message Header */}
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-[#181818] border border-white/10">
                    <span className="size-8 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white text-xs">
                      MC
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-white">Maya Chen</p>
                        <span className="text-[9px] font-mono text-muted-foreground">Just now</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground truncate">
                        &quot;Your workflow editor stood out. Free for a call this week?&quot;
                      </p>
                    </div>
                  </div>

                  {/* Coach Action Prompt */}
                  <div className="space-y-2 bg-[#141414] p-3.5 rounded-xl border border-white/10">
                    <p className="text-[11px] text-site-blue-400 font-mono flex items-center gap-1.5">
                      <span className="size-1.5 rounded-full bg-site-blue-400" />
                      Aarav, your career coach
                    </p>
                    <p className="font-semibold text-white text-xs">
                      Maya from Stack AI wrote back
                    </p>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      She is free Thursday at 4 PM or Friday at 11 AM. I prepared a brief for the call and drafted a reply. Which works?
                    </p>

                    {/* Quick Action Pill Buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black font-[510] text-[11px] hover:bg-neutral-100 cursor-pointer"
                      >
                        <Calendar className="size-3" />
                        <span>Thursday 4 PM</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-white font-[510] text-[11px] border border-border cursor-pointer hover:bg-white/10"
                      >
                        <Calendar className="size-3" />
                        <span>Friday 11 AM</span>
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary text-muted-foreground font-[510] text-[11px] border border-border cursor-pointer hover:text-white"
                      >
                        <span>Custom reply</span>
                      </button>
                    </div>

                    {/* Pre-drafted Reply Box with Send Action (Rightfit Exact) */}
                    <div className="mt-3 flex items-center justify-between p-2.5 rounded-xl bg-[#1a1a1a] border border-white/10 text-xs">
                      <div className="flex items-center gap-2 text-white/90">
                        <MessageSquare className="size-3.5 text-muted-foreground" />
                        <span>Thursday works. Happy to walk you through it.</span>
                      </div>
                      <button
                        type="button"
                        className="size-6 rounded-lg bg-site-blue-600 hover:bg-site-blue-500 flex items-center justify-center text-white transition-colors cursor-pointer"
                      >
                        <Send className="size-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explanatory Headline Underneath */}
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-[510] text-white">
                  Let the right teams find you.{' '}
                  <span className="text-muted-foreground font-normal">
                    Companies search Earlynix for proven people, so the teams that want your skills reach out first.
                  </span>
                </h3>
              </div>
            </div>

            {/* ============================================================
                FIG 0.5: Ranked by Proof of Work Search View (Rightfit Exact)
            ============================================================= */}
            <div className="space-y-6">
              <div className="relative rounded-2xl p-4 sm:p-7 bg-fig-blue-violet overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between pb-3 text-2xs font-mono text-white/80">
                  <span>FIG 0.5</span>
                  <span className="text-white/60">Candidate Discovery</span>
                </div>

                <div className="rounded-xl border border-white/15 bg-black/85 backdrop-blur-xl p-4 sm:p-5 text-xs text-white space-y-3">
                  {/* Search Bar Input */}
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181818] border border-white/10 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Search className="size-3.5 text-site-blue-400" />
                      <span className="text-white text-xs">Frontend engineers who shipped a realtime editor</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary text-muted-foreground">Stack AI</span>
                  </div>

                  {/* Header */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground px-1 pt-1">
                    <span>RANKED BY PROOF OF WORK</span>
                    <span>214 people</span>
                  </div>

                  {/* Candidate List (All 5 Candidates from Rightfit) */}
                  <div className="space-y-1.5">
                    {/* Candidate 1: Sumit Singh */}
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#1d1d1d] border border-white/15">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-full bg-[#2a2a2a] border border-white/20 flex items-center justify-center font-bold text-white text-xs">
                          SS
                        </span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-white text-xs">Sumit Singh</span>
                            <span className="size-3 rounded-full bg-site-blue-500 text-[8px] flex items-center justify-center text-white">✓</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground font-sans">Realtime workflow editor · shipped</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-amber-300">★ Strong fit</span>
                        <button type="button" className="px-3 py-1 rounded-full bg-white text-black font-[510] text-[10px] hover:bg-neutral-200">
                          Intro requested
                        </button>
                      </div>
                    </div>

                    {/* Candidate 2: Ananya Rao */}
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181818] border border-white/5 hover:border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-full bg-[#242424] border border-white/10 flex items-center justify-center font-bold text-white text-xs">
                          AR
                        </span>
                        <div>
                          <span className="font-semibold text-white text-xs">Ananya Rao</span>
                          <p className="text-[10px] text-muted-foreground font-sans">Component library · open source</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">Good fit</span>
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary text-white text-[10px] hover:bg-muted border border-border">
                          View
                        </button>
                      </div>
                    </div>

                    {/* Candidate 3: Dev Malhotra */}
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181818] border border-white/5 hover:border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-full bg-[#242424] border border-white/10 flex items-center justify-center font-bold text-white text-xs">
                          DM
                        </span>
                        <div>
                          <span className="font-semibold text-white text-xs">Dev Malhotra</span>
                          <p className="text-[10px] text-muted-foreground font-sans">Canvas rendering engine</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">Good fit</span>
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary text-white text-[10px] hover:bg-muted border border-border">
                          View
                        </button>
                      </div>
                    </div>

                    {/* Candidate 4: Leah Kim */}
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181818] border border-white/5 hover:border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-full bg-[#242424] border border-white/10 flex items-center justify-center font-bold text-white text-xs">
                          LK
                        </span>
                        <div>
                          <span className="font-semibold text-white text-xs">Leah Kim</span>
                          <p className="text-[10px] text-muted-foreground font-sans">Design tooling at scale</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">Fair fit</span>
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary text-white text-[10px] hover:bg-muted border border-border">
                          View
                        </button>
                      </div>
                    </div>

                    {/* Candidate 5: Kabir Mehta */}
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#181818] border border-white/5 hover:border-white/10">
                      <div className="flex items-center gap-2.5">
                        <span className="size-8 rounded-full bg-[#242424] border border-white/10 flex items-center justify-center font-bold text-white text-xs">
                          KM
                        </span>
                        <div>
                          <span className="font-semibold text-white text-xs">Kabir Mehta</span>
                          <p className="text-[10px] text-muted-foreground font-sans">Checkout flow rebuild</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-muted-foreground">Fair fit</span>
                        <button type="button" className="px-3 py-1 rounded-full bg-secondary text-white text-[10px] hover:bg-muted border border-border">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
