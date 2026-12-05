import React, { useState } from 'react';

type ClarityMode = 'strong_evidence' | 'early_signal' | 'confirmed_job';

interface MatrixCell {
  tag: string;
  title: string;
  description: string;
  illustration: React.ReactNode;
}

const MATRIX_DATA: Record<
  ClarityMode,
  {
    tabLabel: string;
    badge: string;
    headline: string;
    exampleLabel: string;
    exampleValue: string;
    dotColor: string;
    accentClass: string;
    badgeClass: string;
    cells: MatrixCell[];
  }
> = {
  strong_evidence: {
    tabLabel: 'Strong Evidence',
    badge: 'STRONG EVIDENCE',
    headline: 'Multiple credible indicators suggest possible hiring activity.',
    exampleLabel: 'Illustrative Example',
    exampleValue: 'KubeScale · Repository activity + leadership update',
    dotColor: 'bg-site-blue-400',
    accentClass: 'text-site-blue-300',
    badgeClass: 'border-site-blue-500/40 bg-site-blue-500/[0.08] text-site-blue-300',
    cells: [
      {
        tag: 'INDICATORS',
        title: 'Multiple corroborated signals',
        description:
          'Combines more than one public indicator—such as engineering repository activity and team leadership updates—in one context view.',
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
        tag: 'TRANSPARENCY',
        title: 'Source reference & observation date',
        description:
          'Displays the evidence summary, source reference, observation date, why the evidence matters, and why it matches your profile.',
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
        title: 'Research & prepare outreach',
        description:
          'Explore Company Intelligence, identify relevant engineering contacts, and prepare a human-reviewed introduction.',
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
        title: 'Does not guarantee a vacancy',
        description:
          'Strong evidence supports investigating a company early, but it does not guarantee an open role or active hiring.',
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
  early_signal: {
    tabLabel: 'Early Signal',
    badge: 'EARLY SIGNAL · NOT A CONFIRMED VACANCY',
    headline: 'Emerging company activity that may indicate future hiring interest.',
    exampleLabel: 'Illustrative Example',
    exampleValue: 'CloudNova · Product architecture release notes',
    dotColor: 'bg-amber-400',
    accentClass: 'text-amber-300',
    badgeClass: 'border-amber-500/40 bg-amber-500/[0.08] text-amber-300',
    cells: [
      {
        tag: 'ORIGIN',
        title: 'Emerging public activity',
        description:
          'Highlights early product updates, technical releases, or architecture milestones that make a company worth watching.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <ellipse cx="55" cy="50" rx="28" ry="11" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M55 24V50" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="55" cy="23" r="2.5" stroke="#fbbf24" strokeWidth="1.3" />
          </svg>
        ),
      },
      {
        tag: 'CONTEXT',
        title: 'Date & profile relevance',
        description:
          'Shows when the activity was observed, its source reference, and which skills or roles in your profile align.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <ellipse cx="55" cy="40" rx="28" ry="15" stroke="currentColor" strokeWidth="1.1" />
            <path d="M55 40V30M55 40L67 43" stroke="#fbbf24" strokeWidth="1.25" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        tag: 'ACTION',
        title: 'Save & monitor over time',
        description:
          'Bookmark the company in Saved Opportunities so you can track future activity and decide when to engage.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M38 22H72V56L55 46L38 56V22Z" stroke="#fbbf24" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        tag: 'BOUNDARY',
        title: 'Not a confirmed job opening',
        description:
          'Early signals are explicitly marked as non-vacancies—they never imply an open role or immediate hiring.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M22 42L44 31L56 37L34 48Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M56 39L78 28L90 34L68 45Z" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
            <path d="M55 18V60" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.8" />
          </svg>
        ),
      },
    ],
  },
  confirmed_job: {
    tabLabel: 'Confirmed Job',
    badge: 'CONFIRMED JOB',
    headline: 'Publicly advertised vacancies with direct source access where available.',
    exampleLabel: 'Illustrative Example',
    exampleValue: 'PayMesh Technologies · Frontend Engineer — React',
    dotColor: 'bg-emerald-400',
    accentClass: 'text-emerald-300',
    badgeClass: 'border-emerald-500/40 bg-emerald-500/[0.08] text-emerald-300',
    cells: [
      {
        tag: 'ORIGIN',
        title: 'Published company job boards',
        description:
          'Publicly advertised roles from company careers pages and applicant tracking boards with role and location details.',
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
        tag: 'DETAILS',
        title: 'Source link & posting date',
        description:
          'Includes required skills, location and work mode, posting date when available, and access to the original job source.',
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
        title: 'Apply directly & track status',
        description:
          'Review the vacancy through the original listing, log your application in My Career Tracker, and optionally prepare outreach.',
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
        title: 'Kept distinct from signals',
        description:
          'Confirmed jobs live separately from hiring signals so you always know which opportunities are actively advertised today.',
        illustration: (
          <svg
            viewBox="0 0 110 76"
            fill="none"
            className="w-24 h-16 text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
            aria-hidden="true"
          >
            <path d="M22 42L44 31L56 37L34 48Z" stroke="currentColor" strokeWidth="1.1" />
            <path d="M56 39L78 28L90 34L68 45Z" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
            <path d="M55 18V60" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
          </svg>
        ),
      },
    ],
  },
};

export const SignalExplanationSection: React.FC = () => {
  const [mode, setMode] = useState<ClarityMode>('strong_evidence');
  const active = MATRIX_DATA[mode];

  return (
    <section
      id="signals-vs-jobs"
      className="relative border-t border-white/[0.08] bg-black text-white py-14 sm:py-20 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16 overflow-x-clip"
    >
      {/* Header + 3-Category Switcher */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 lg:mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 text-left">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
              Clarity &amp; Transparency
            </p>
            <h2 className="text-[24px] min-[400px]:text-[28px] sm:text-4xl lg:text-[44px] font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12] text-balance">
              Possible hiring activity and confirmed jobs, clearly separated.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
              Inspect how Earlynix labels Strong Evidence, Early Signals, and Confirmed Jobs—along with the sources, dates, and user controls behind every card.
            </p>
          </div>

          {/* 3-Category Layer Switcher (Stacked cleanly on narrow mobile, inline tabs above 500px) */}
          <div
            role="tablist"
            aria-label="Inspect Earlynix opportunity category"
            className="grid grid-cols-1 min-[500px]:inline-flex w-full sm:w-auto items-center gap-1 min-[500px]:gap-0 p-1 rounded-lg border border-white/[0.12] bg-[#070709] self-start lg:self-end shrink-0"
          >
            {(Object.keys(MATRIX_DATA) as ClarityMode[]).map((key) => {
              const item = MATRIX_DATA[key];
              const isSelected = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMode(key)}
                  className={`w-full min-[500px]:w-auto justify-start min-[500px]:justify-center px-3 sm:px-3.5 py-2.5 min-[500px]:py-2 rounded-[6px] text-[11px] font-mono uppercase tracking-[0.06em] transition-all cursor-pointer inline-flex items-center gap-2 whitespace-nowrap ${
                    isSelected
                      ? 'bg-white/[0.09] text-white border border-white/25 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200 border border-transparent'
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full shrink-0 ${
                      isSelected ? item.dotColor : 'bg-zinc-600'
                    }`}
                  />
                  <span>{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Asymmetric Architectural Grid */}
      <div className="border-y border-white/[0.08]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative border-x border-white/[0.08]">
            {/* Precision Crosshair Reticles */}
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 text-[11px] font-mono leading-none text-zinc-500 select-none z-20"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 text-[11px] font-mono leading-none text-zinc-500 select-none z-20"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 text-[11px] font-mono leading-none text-zinc-500 select-none z-20"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 text-[11px] font-mono leading-none text-zinc-500 select-none z-20"
            >
              +
            </span>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] text-left">
            {/* LEFT 5 COLS: Interactive Category Summary */}
            <div className="lg:col-span-5 relative overflow-hidden bg-black p-5 sm:p-8 lg:p-10 flex flex-col justify-between min-h-0 sm:min-h-[380px] lg:min-h-[420px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background:
                    mode === 'confirmed_job'
                      ? 'radial-gradient(80% 60% at 50% 25%, rgba(16,185,129,0.11) 0%, transparent 72%)'
                      : mode === 'early_signal'
                      ? 'radial-gradient(80% 60% at 50% 25%, rgba(245,158,11,0.09) 0%, transparent 72%)'
                      : 'radial-gradient(80% 60% at 50% 25%, rgba(48,128,255,0.12) 0%, transparent 72%)',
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
                  {/* UPPER PLANE: Confirmed Job */}
                  <g
                    className={`transition-all duration-500 ${
                      mode === 'confirmed_job' ? 'opacity-100' : 'opacity-40'
                    }`}
                    onClick={() => setMode('confirmed_job')}
                    style={{ cursor: 'pointer' }}
                  >
                    <path
                      d="M52 50L110 21L168 50L110 79Z"
                      fill="#050806"
                      stroke={mode === 'confirmed_job' ? '#34d399' : '#52525b'}
                      strokeWidth={mode === 'confirmed_job' ? '1.35' : '1'}
                    />
                    <path
                      d="M52 50V57L110 86L168 57V50"
                      stroke={mode === 'confirmed_job' ? '#34d399' : '#52525b'}
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                    <path
                      d="M99 50L106.5 54L121.5 44.5"
                      stroke={mode === 'confirmed_job' ? '#34d399' : '#71717a'}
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

                  {/* LOWER PLANE: Strong Evidence & Early Signal */}
                  <g
                    className={`transition-all duration-500 ${
                      mode !== 'confirmed_job' ? 'opacity-100' : 'opacity-40'
                    }`}
                    onClick={() =>
                      setMode(mode === 'strong_evidence' ? 'early_signal' : 'strong_evidence')
                    }
                    style={{ cursor: 'pointer' }}
                  >
                    <ellipse
                      cx="110"
                      cy="120"
                      rx="66"
                      ry="22"
                      stroke={
                        mode === 'early_signal'
                          ? '#fbbf24'
                          : mode === 'strong_evidence'
                          ? '#60a5fa'
                          : '#52525b'
                      }
                      strokeOpacity="0.65"
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="110"
                      cy="120"
                      rx="42"
                      ry="14"
                      stroke={
                        mode === 'early_signal'
                          ? '#fbbf24'
                          : mode === 'strong_evidence'
                          ? '#60a5fa'
                          : '#52525b'
                      }
                      strokeOpacity="0.85"
                      strokeWidth="1.1"
                    />
                    <ellipse
                      cx="110"
                      cy="120"
                      rx="18"
                      ry="6.5"
                      stroke={
                        mode === 'early_signal'
                          ? '#fcd34d'
                          : mode === 'strong_evidence'
                          ? '#93c5fd'
                          : '#52525b'
                      }
                      strokeWidth="1.2"
                    />
                  </g>
                </svg>
              </div>

              {/* Active Category Summary + Illustrative Example */}
              <div key={mode} className="relative z-10 space-y-4 pt-4 animate-fadeIn">
                <span
                  className={`inline-block px-2 py-0.5 rounded-[4px] border text-[10px] font-mono uppercase tracking-[0.14em] ${active.badgeClass}`}
                >
                  {active.badge}
                </span>

                <h3 className="text-lg sm:text-xl font-[560] font-sans text-white tracking-[-0.02em] leading-snug">
                  {active.headline}
                </h3>

                <div className="pt-3 border-t border-white/[0.08] flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-1.5 sm:gap-3 text-[11px] font-mono">
                  <span className="text-zinc-500 shrink-0">{active.exampleLabel}</span>
                  <span className={`break-words sm:truncate ${active.accentClass}`}>{active.exampleValue}</span>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS: 2x2 Category Rules Matrix */}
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
                  <div className="relative z-10 flex items-center justify-center shrink-0 w-14 min-[420px]:w-16 sm:w-full pt-1 sm:py-2 sm:group-hover:-translate-y-1 transition-transform duration-300 ease-out [&>svg]:w-14 [&>svg]:h-12 min-[420px]:[&>svg]:w-16 min-[420px]:[&>svg]:h-14 sm:[&>svg]:w-24 sm:[&>svg]:h-16">
                    {cell.illustration}
                  </div>

                  <div
                    key={`${mode}-copy-${cell.tag}`}
                    className="relative z-10 min-w-0 flex-1 sm:flex-initial space-y-1.5 sm:space-y-2.5 pt-0 sm:pt-3 animate-fadeIn"
                  >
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

          {/* Evidence Transparency, User Control & Sample Data Disclosure */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] border-t border-white/[0.08] bg-[#050507] text-left">
            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-site-blue-300">
                Evidence Transparency
              </p>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Opportunity context shows an evidence summary, source reference, observation date, why the evidence matters, and why the result matches your profile.
              </p>
            </div>

            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-emerald-300">
                User Control
              </p>
              <p className="text-xs text-zinc-300 leading-relaxed">
                You review every outreach draft before sending and update application and outreach statuses manually. Earlynix never guarantees interviews, replies, or hiring outcomes.
              </p>
            </div>

            <div className="p-5 sm:p-6 space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-amber-300">
                Sample Data Disclosure
              </p>
              <p className="text-xs text-zinc-300 leading-relaxed">
                The hero dashboard preview uses illustrative sample data to demonstrate the product workflow—not every company, role, or evidence item shown is a live opening.
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
