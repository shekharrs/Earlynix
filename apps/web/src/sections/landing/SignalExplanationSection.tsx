import React, { useState } from 'react';

type ClarityMode = 'opening' | 'signal';

interface MatrixCell {
  tag: string;
  title: string;
  description: string;
  illustration: React.ReactNode;
}

const MATRIX_DATA: Record<
  ClarityMode,
  {
    badge: string;
    headline: string;
    exampleLabel: string;
    exampleValue: string;
    cells: MatrixCell[];
  }
> = {
  opening: {
    badge: 'CONFIRMED JOB OPENING',
    headline: 'Official listings published by the hiring team.',
    exampleLabel: 'ATS Record',
    exampleValue: 'Senior Frontend Eng · boards.greenhouse.io/kubescale',
    cells: [
      {
        tag: 'ORIGIN',
        title: 'Company ATS & career boards',
        description:
          'Sourced directly from official Greenhouse, Ashby, Lever, and startup career pages.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M24 44L55 28L86 44L55 60Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M24 44V51L55 67L86 51V44" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
            <path d="M44 43L52 47L66 39" stroke="#34d399" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        tag: 'FRESHNESS',
        title: 'Live open application',
        description:
          'Active vacancy details with verified tech stack, role scope, and direct link.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <ellipse cx="55" cy="40" rx="28" ry="15" stroke="currentColor" strokeWidth="1.1" />
            <ellipse cx="55" cy="40" rx="16" ry="8.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
            <path d="M55 40V30M55 40L67 43" stroke="#34d399" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        tag: 'ACTION',
        title: 'Apply or introduce yourself',
        description:
          'Submit directly via the ATS link and optionally send a context-rich note to the team.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M26 44L62 26L86 38L50 56Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M26 44L56 43L62 26" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
            <circle cx="72" cy="33" r="2" fill="#34d399" />
          </svg>
        ),
      },
      {
        tag: 'BOUNDARY',
        title: 'Never guessed or invented',
        description:
          'If a company has not posted an opening publicly, this column remains visibly blank.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M22 42L44 31L56 37L34 48Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M56 39L78 28L90 34L68 45Z" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
            <path d="M55 18V60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
          </svg>
        ),
      },
    ],
  },
  signal: {
    badge: 'POTENTIAL HIRING SIGNAL',
    headline: 'Observable company momentum before a job board fills.',
    exampleLabel: 'Signal Record',
    exampleValue: '+31 commits & VP Eng hire · Observed 2d ago',
    cells: [
      {
        tag: 'ORIGIN',
        title: 'Public engineering & news',
        description:
          'Tracked across public GitHub commits, leadership appointments, and funding filings.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <ellipse cx="55" cy="50" rx="30" ry="12" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
            <ellipse cx="55" cy="50" rx="16" ry="6.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" />
            <path d="M55 22V50" stroke="currentColor" strokeWidth="1.15" />
            <circle cx="55" cy="21" r="2.5" stroke="#60a5fa" strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        tag: 'FRESHNESS',
        title: 'Exact date observed',
        description:
          'Every signal displays its observation timestamp and direct link back to the original update.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <ellipse cx="55" cy="40" rx="28" ry="15" stroke="currentColor" strokeWidth="1.1" />
            <ellipse cx="55" cy="40" rx="16" ry="8.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
            <path d="M55 40V30M55 40L67 43" stroke="#60a5fa" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        tag: 'ACTION',
        title: 'Research & reach out early',
        description:
          'Understand what the team is building and connect with engineering leaders at the right time.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M26 44L62 26L86 38L50 56Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M26 44L56 43L62 26" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
            <circle cx="72" cy="33" r="2" fill="#60a5fa" />
          </svg>
        ),
      },
      {
        tag: 'BOUNDARY',
        title: 'Never claimed as an open job',
        description:
          'Signals show early timing worth exploring—never guaranteeing an open role or reply.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M22 42L44 31L56 37L34 48Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M56 39L78 28L90 34L68 45Z" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
            <path d="M55 18V60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
          </svg>
        ),
      },
    ],
  },
};

export const SignalExplanationSection: React.FC = () => {
  const [mode, setMode] = useState<ClarityMode>('signal');
  const active = MATRIX_DATA[mode];

  return (
    <section
      id="signals-vs-jobs"
      className="relative border-t border-white/[0.08] bg-black text-white py-20 sm:py-24 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16"
    >
      {/* Header + Architectural Mode Switcher */}
      <div className="mx-auto w-full max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 lg:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
              Clarity &amp; Transparency
            </p>
            <h2 className="text-[24px] min-[400px]:text-[28px] sm:text-4xl lg:text-[44px] font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12] text-balance">
              Confirmed openings and hiring signals, never mixed.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
              Select a layer below to inspect how Earlynix verifies, timestamps, and separates every opportunity record.
            </p>
          </div>

          {/* Crisp Architectural Layer Switcher */}
          <div
            role="tablist"
            aria-label="Inspect Earlynix record layer"
            className="inline-flex w-full sm:w-auto items-center p-1 rounded-lg border border-white/[0.12] bg-[#070709] self-start lg:self-end shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signal'}
              onClick={() => setMode('signal')}
              className={`flex-1 sm:flex-initial justify-center px-2.5 min-[420px]:px-3.5 py-2 rounded-[6px] text-[10px] min-[420px]:text-[11px] sm:text-xs font-mono uppercase tracking-[0.04em] min-[420px]:tracking-[0.08em] transition-all cursor-pointer inline-flex items-center gap-1.5 min-[420px]:gap-2 whitespace-nowrap ${
                mode === 'signal'
                  ? 'bg-white/[0.09] text-white border border-site-blue-500/45 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-200 border border-transparent'
              }`}
            >
              <span
                className={`size-1.5 rounded-full shrink-0 ${
                  mode === 'signal' ? 'bg-site-blue-400 animate-pulse' : 'bg-zinc-600'
                }`}
              />
              <span>Hiring Signal</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'opening'}
              onClick={() => setMode('opening')}
              className={`flex-1 sm:flex-initial justify-center px-2.5 min-[420px]:px-3.5 py-2 rounded-[6px] text-[10px] min-[420px]:text-[11px] sm:text-xs font-mono uppercase tracking-[0.04em] min-[420px]:tracking-[0.08em] transition-all cursor-pointer inline-flex items-center gap-1.5 min-[420px]:gap-2 whitespace-nowrap ${
                mode === 'opening'
                  ? 'bg-white/[0.09] text-white border border-emerald-500/45 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-200 border border-transparent'
              }`}
            >
              <span
                className={`size-1.5 rounded-full shrink-0 ${
                  mode === 'opening' ? 'bg-emerald-400' : 'bg-zinc-600'
                }`}
              />
              <span>Confirmed Opening</span>
            </button>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Asymmetric Architectural Grid (5 Col Schematic + 7 Col 2x2 Matrix) */}
      <div className="border-y border-white/[0.08]">
        <div className="relative mx-auto w-full max-w-6xl xl:max-w-7xl border-x-0 sm:border-x border-white/[0.08]">
          {/* Precision Crosshair Reticles */}
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -top-[5px] -left-[5px] text-[10px] font-mono leading-none text-zinc-500 select-none z-20"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -top-[5px] -right-[5px] text-[10px] font-mono leading-none text-zinc-500 select-none z-20"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -bottom-[5px] -left-[5px] text-[10px] font-mono leading-none text-zinc-500 select-none z-20"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -bottom-[5px] -right-[5px] text-[10px] font-mono leading-none text-zinc-500 select-none z-20"
          >
            +
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] text-left">
            {/* ================================================================
                LEFT 5 COLS: Interactive Dual-Plane Isometric Schematic Stage
            ================================================================= */}
            <div className="lg:col-span-5 relative overflow-hidden bg-black p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-h-0 sm:min-h-[390px] lg:min-h-[420px]">
              {/* Dynamic Radial Backlight matching selected layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    mode === 'signal'
                      ? 'radial-gradient(80% 60% at 50% 25%, rgba(48,128,255,0.12) 0%, transparent 72%)'
                      : 'radial-gradient(80% 60% at 50% 25%, rgba(16,185,129,0.11) 0%, transparent 72%)',
                }}
              />

              {/* Centered Dual-Layer Isometric Schematic */}
              <div className="relative z-10 flex items-center justify-center py-2 sm:py-8">
                <svg
                  viewBox="0 0 220 156"
                  fill="none"
                  className="w-44 h-32 sm:w-56 sm:h-40 transition-transform duration-500"
                  aria-hidden="true"
                >
                  {/* UPPER PLANE: Confirmed Opening (ATS Layer) */}
                  <g
                    className={`transition-all duration-500 ${
                      mode === 'opening' ? 'opacity-100' : 'opacity-35'
                    }`}
                    onClick={() => setMode('opening')}
                    style={{ cursor: 'pointer' }}
                  >
                    <path
                      d="M52 50L110 21L168 50L110 79Z"
                      fill="#050806"
                      stroke={mode === 'opening' ? '#34d399' : '#52525b'}
                      strokeWidth={mode === 'opening' ? '1.35' : '1'}
                    />
                    <path
                      d="M52 50V57L110 86L168 57V50"
                      stroke={mode === 'opening' ? '#34d399' : '#52525b'}
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                    <path
                      d="M99 50L106.5 54L121.5 44.5"
                      stroke={mode === 'opening' ? '#34d399' : '#71717a'}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Vertical Separation Axis */}
                  <path
                    d="M110 86V102"
                    stroke="#52525b"
                    strokeWidth="1"
                    strokeDasharray="2.5 2.5"
                  />

                  {/* LOWER PLANE: Potential Hiring Signal (Radar Layer) */}
                  <g
                    className={`transition-all duration-500 ${
                      mode === 'signal' ? 'opacity-100' : 'opacity-35'
                    }`}
                    onClick={() => setMode('signal')}
                    style={{ cursor: 'pointer' }}
                  >
                    <ellipse
                      cx="110"
                      cy="120"
                      rx="66"
                      ry="22"
                      stroke={mode === 'signal' ? '#60a5fa' : '#52525b'}
                      strokeOpacity={mode === 'signal' ? '0.65' : '0.45'}
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="110"
                      cy="120"
                      rx="42"
                      ry="14"
                      stroke={mode === 'signal' ? '#60a5fa' : '#52525b'}
                      strokeOpacity={mode === 'signal' ? '0.85' : '0.55'}
                      strokeWidth="1.1"
                    />
                    <ellipse
                      cx="110"
                      cy="120"
                      rx="18"
                      ry="6.5"
                      stroke={mode === 'signal' ? '#93c5fd' : '#52525b'}
                      strokeWidth="1.2"
                    />
                    <circle
                      cx="150"
                      cy="112"
                      r="3"
                      fill={mode === 'signal' ? '#60a5fa' : '#52525b'}
                    />
                    <circle
                      cx="72"
                      cy="116"
                      r="2.4"
                      fill={mode === 'signal' ? '#93c5fd' : '#52525b'}
                    />
                  </g>
                </svg>
              </div>

              {/* Active Layer Summary + Example */}
              <div key={mode} className="relative z-10 space-y-4 pt-4 animate-fadeIn">
                <span
                  className={`inline-block px-2 py-0.5 rounded-[4px] border text-[10px] font-mono uppercase tracking-[0.14em] ${
                    mode === 'signal'
                      ? 'border-site-blue-500/40 bg-site-blue-500/[0.08] text-site-blue-300'
                      : 'border-emerald-500/40 bg-emerald-500/[0.08] text-emerald-300'
                  }`}
                >
                  {active.badge}
                </span>

                <h3 className="text-lg sm:text-xl font-[560] font-sans text-white tracking-[-0.02em] leading-snug">
                  {active.headline}
                </h3>

                <div className="pt-3 border-t border-white/[0.08] flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-1.5 sm:gap-3 text-[11px] font-mono">
                  <span className="text-zinc-500 shrink-0">{active.exampleLabel}</span>
                  <span
                    className={`truncate ${
                      mode === 'signal' ? 'text-site-blue-300' : 'text-emerald-300'
                    }`}
                  >
                    {active.exampleValue}
                  </span>
                </div>
              </div>
            </div>

            {/* ================================================================
                RIGHT 7 COLS: 2x2 Isometric Transparency Rules Grid
            ================================================================= */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2">
              {active.cells.map((cell, index) => (
                <div
                  key={`${mode}-${cell.tag}`}
                  className={`group relative overflow-hidden bg-black hover:bg-[#08080b] transition-colors duration-300 p-4 min-[420px]:p-5 sm:p-7 lg:p-8 flex flex-row sm:flex-col items-start sm:items-stretch sm:justify-between gap-3.5 min-[420px]:gap-4 sm:gap-0 min-h-0 sm:min-h-[215px] border-white/[0.08] ${
                    index % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0'
                  } ${index < 3 ? 'border-b' : 'border-b-0'} ${
                    index < 2 ? 'sm:border-b' : 'sm:border-b-0'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background:
                        mode === 'signal'
                          ? 'radial-gradient(80% 60% at 50% 10%, rgba(48,128,255,0.08) 0%, transparent 75%)'
                          : 'radial-gradient(80% 60% at 50% 10%, rgba(16,185,129,0.08) 0%, transparent 75%)',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-center shrink-0 w-14 min-[420px]:w-16 sm:w-full pt-1 sm:py-2 sm:group-hover:-translate-y-1 transition-transform duration-300 ease-out [&>svg]:w-14 [&>svg]:h-12 min-[420px]:[&>svg]:w-16 min-[420px]:[&>svg]:h-14 sm:[&>svg]:w-24 sm:[&>svg]:h-16">
                    {cell.illustration}
                  </div>

                  <div key={`${mode}-copy-${cell.tag}`} className="relative z-10 min-w-0 flex-1 sm:flex-initial space-y-1.5 sm:space-y-2.5 pt-0 sm:pt-3 animate-fadeIn">
                    <span className="inline-block px-2 py-0.5 rounded-[4px] border border-white/[0.12] bg-[#0a0a0c] text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 group-hover:text-zinc-200 group-hover:border-white/[0.24] transition-colors">
                      {cell.tag}
                    </span>
                    <h3 className="text-[15px] font-[560] font-sans text-white tracking-[-0.015em]">
                      {cell.title}
                    </h3>
                    <p className="text-[13px] text-zinc-400 leading-relaxed font-sans">
                      {cell.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
