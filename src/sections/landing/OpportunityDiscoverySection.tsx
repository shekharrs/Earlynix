import React from 'react';
import { FileText, Sparkles, CheckCircle2, LayoutGrid } from 'lucide-react';

export const OpportunityDiscoverySection: React.FC = () => {
  const steps = [
    { num: '01', title: 'Profile built', date: 'Apr 1', active: false },
    { num: '02', title: 'Matched to Stack AI', date: 'Apr 3', active: false },
    { num: '03', title: 'Interview call scheduled', date: 'Apr 5', active: false },
    {
      num: '04',
      title: 'Mock interview',
      date: 'Apr 7',
      active: true,
      desc: 'A practice interview the night before, with an honest debrief.',
    },
    { num: '05', title: 'Offer letter', date: 'Apr 12', active: false },
  ];

  const features = [
    {
      icon: FileText,
      title: 'Upload and go',
      description: 'Upload your resume or GitHub and we build your profile. No manual retyping.',
    },
    {
      icon: Sparkles,
      title: 'Edits, line by line',
      description: 'Your agent rewrites weak lines around proof, not corporate buzzwords.',
    },
    {
      icon: CheckCircle2,
      title: 'One-click apply',
      description: 'Your profile answers every application. No tedious forms.',
    },
    {
      icon: LayoutGrid,
      title: 'One board',
      description: 'Every application lands in one place, from signal detection to offer.',
    },
  ];

  return (
    <section className="relative border-b border-border bg-black text-white py-20 sm:py-28 overflow-hidden text-left">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Micro Caps Category Tags */}
        <div className="flex items-center justify-between pb-6 text-2xs font-mono uppercase tracking-widest text-muted-foreground border-b border-border/60">
          <span className="px-2 py-0.5 rounded border border-border bg-card">Profile</span>
          <span className="text-muted-foreground">One Click Discovery</span>
        </div>

        {/* Section Headline */}
        <div className="py-12 max-w-4xl">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-[510] font-sans tracking-[-0.022em] text-white leading-[1.12]">
            Build once, apply everywhere.{' '}
            <span className="text-muted-foreground font-normal">
              Upload your resume and Earlynix builds your profile. An agent tunes it line by line, and one click sends it with every application.
            </span>
          </h2>
        </div>

        {/* 3D Isometric Stepper Visualization */}
        <div className="my-10 p-6 sm:p-12 rounded-2xl border border-white/10 bg-[#0d0d0d] relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: 3D Wireframe Keycaps Diagram */}
            <div className="lg:col-span-6 flex items-center justify-center py-6">
              <svg viewBox="0 0 400 240" fill="none" className="w-full max-w-md">
                {/* Isometric Base Grid */}
                <path d="M40 140 L200 60 L360 140 L200 220 Z" stroke="#333" strokeWidth="1.5" strokeDasharray="3 3" />
                
                {/* Isometric Blocks (Steps 1 to 5) */}
                {/* Block 1 */}
                <path d="M70 125 L100 110 L130 125 L100 140 Z" fill="#181818" stroke="#444" strokeWidth="1.5" />
                <path d="M70 125 L70 145 L100 160 L100 140 Z" fill="#111" stroke="#444" strokeWidth="1.5" />
                <path d="M100 140 L100 160 L130 145 L130 125 Z" fill="#151515" stroke="#444" strokeWidth="1.5" />

                {/* Block 2 */}
                <path d="M120 100 L150 85 L180 100 L150 115 Z" fill="#181818" stroke="#444" strokeWidth="1.5" />
                <path d="M120 100 L120 120 L150 135 L150 115 Z" fill="#111" stroke="#444" strokeWidth="1.5" />
                <path d="M150 115 L150 135 L180 120 L180 100 Z" fill="#151515" stroke="#444" strokeWidth="1.5" />

                {/* Block 3 */}
                <path d="M170 115 L200 100 L230 115 L200 130 Z" fill="#181818" stroke="#444" strokeWidth="1.5" />
                <path d="M170 115 L170 140 L200 155 L200 130 Z" fill="#111" stroke="#444" strokeWidth="1.5" />
                <path d="M200 130 L200 155 L230 140 L230 115 Z" fill="#151515" stroke="#444" strokeWidth="1.5" />

                {/* Highlighted Block 4 (Active - Golden Orange / Blue Aura) */}
                <g className="animate-pulse">
                  <path d="M220 90 L260 70 L300 90 L260 110 Z" fill="#1f1810" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M220 90 L220 130 L260 150 L260 110 Z" fill="#120e09" stroke="#f59e0b" strokeWidth="2" />
                  <path d="M260 110 L260 150 L300 130 L300 90 Z" fill="#18120b" stroke="#f59e0b" strokeWidth="2" />
                  {/* Glowing core indicator */}
                  <circle cx="260" cy="90" r="4" fill="#fbbf24" />
                </g>

                {/* Block 5 */}
                <path d="M280 125 L320 105 L360 125 L320 145 Z" fill="#181818" stroke="#444" strokeWidth="1.5" />
                <path d="M280 125 L280 160 L320 180 L320 145 Z" fill="#111" stroke="#444" strokeWidth="1.5" />
                <path d="M320 145 L320 180 L360 160 L360 125 Z" fill="#151515" stroke="#444" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Right Column: Step by step timeline */}
            <div className="lg:col-span-6 space-y-4">
              {steps.map((st) => (
                <div
                  key={st.num}
                  className={`p-3.5 rounded-xl border transition-all text-xs font-mono flex items-center justify-between ${
                    st.active
                      ? 'bg-[#191919] border-amber-500/50 shadow-sm text-white'
                      : 'bg-transparent border-transparent text-muted-foreground'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{st.num}</span>
                      <span className={`font-semibold ${st.active ? 'text-white' : 'text-muted-foreground'}`}>
                        {st.title}
                      </span>
                    </div>
                    {st.desc && (
                      <p className="text-[11px] text-muted-foreground font-sans pl-6">{st.desc}</p>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground tabular-nums shrink-0">{st.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Feature Cards Grid (Rightfit Exact) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-5 rounded-2xl border border-white/10 bg-[#111111] hover:border-white/20 transition-all space-y-3"
              >
                <div className="size-8 rounded-lg bg-[#191919] border border-border flex items-center justify-center text-white">
                  <Icon className="size-4 text-site-blue-400" />
                </div>
                <h3 className="font-[510] text-sm text-white">{feat.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-sans">{feat.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom Strip: Single Profile Banner */}
        <div className="mt-8 p-4 rounded-xl border border-white/10 bg-[#111111] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-1">
              <span className="size-6 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-bold text-white">R</span>
              <span className="size-6 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-bold text-white">S</span>
              <span className="size-6 rounded-full bg-secondary border border-border flex items-center justify-center text-[10px] font-bold text-white">A</span>
            </div>
            <span className="text-xs text-muted-foreground font-sans">
              One profile, every growing company hiring on Earlynix.
            </span>
          </div>
          <button
            type="button"
            className="px-4 py-1.5 rounded-full bg-white text-black font-[510] text-xs hover:bg-neutral-100 transition-all active:scale-97"
          >
            Get started
          </button>
        </div>
      </div>
    </section>
  );
};
