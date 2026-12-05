import React from 'react';

interface ArchitectureStage {
  stageTag: string;
  title: string;
  summary: string;
  items: string[];
  illustration: React.ReactNode;
}

const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    stageTag: 'STAGE 01',
    title: 'Career Profile',
    summary:
      'Your profile sets the foundation for what Earlynix surfaces and how each opportunity is explained.',
    items: [
      'Skills & technologies',
      'Preferred roles',
      'Experience level',
      'Preferred locations',
      'Career preferences',
    ],
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M26 56L60 39L94 56L60 73Z" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M36 45L60 33L84 45L60 57Z" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="60" cy="27" r="7" stroke="currentColor" strokeWidth="1.15" />
        <path d="M48 44C51 39 69 39 72 44" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    stageTag: 'STAGE 02',
    title: 'Opportunity Intelligence',
    summary:
      'Matches companies and opportunities to your profile with clear reasoning rather than opaque scores.',
    items: [
      'Opportunity discovery',
      'Profile relevance',
      'Role & location matching',
      'Experience alignment',
      'Opportunity ranking',
    ],
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="62" rx="40" ry="15" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <ellipse cx="60" cy="62" rx="26" ry="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <ellipse cx="60" cy="62" rx="13" ry="5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.9" />
        <path d="M60 22V62" stroke="currentColor" strokeWidth="1.15" />
        <circle cx="60" cy="21" r="3" stroke="currentColor" strokeWidth="1.15" />
        <circle cx="82" cy="53" r="2.2" fill="currentColor" fillOpacity="0.8" />
      </svg>
    ),
  },
  {
    stageTag: 'STAGE 03',
    title: 'Evidence & Company Intelligence',
    summary:
      'Keeps hiring signals and confirmed job listings distinct, each paired with sources and dates.',
    items: [
      'Public information sources',
      'Company research & stack',
      'Hiring signals & confirmed jobs',
      'Source references & dates',
      'Evidence quality',
    ],
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M22 57L60 38L98 57L60 76Z" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M40 46L54 39L68 46L54 53Z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M40 46V59L54 66L68 59V46" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M56 32L70 25L84 32L70 39Z" stroke="currentColor" strokeWidth="1.15" />
        <path d="M56 32V50L70 57L84 50V32" stroke="currentColor" strokeWidth="1.05" />
      </svg>
    ),
  },
  {
    stageTag: 'STAGE 04',
    title: 'Career Actions',
    summary:
      'Helps you move from discovery to outreach and keep applications and follow-ups organised.',
    items: [
      'Contact discovery',
      'Personalised outreach drafts',
      'Saved opportunities',
      'Application tracking',
      'Separate outreach activity',
    ],
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M24 53L66 32L96 47L54 68Z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M24 53V58L54 73L96 52V47" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M24 53L61 52L66 32" stroke="currentColor" strokeWidth="1" strokeOpacity="0.8" />
        <path d="M58 43L76 34" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      </svg>
    ),
  },
];

/*
const ARCHITECTURE_FLOW = [
  'Career Profile',
  'Opportunity Intelligence',
  'Evidence & Company Research',
  'Career Actions',
];
*/

function getStageBorderClasses(index: number): string {
  const rightBorder = [
    index % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
    index < 3 ? 'lg:border-r' : 'lg:border-r-0',
  ].join(' ');

  const bottomBorder = [
    index < 3 ? 'border-b' : 'border-b-0',
    index < 2 ? 'sm:border-b' : 'sm:border-b-0',
    'lg:border-b-0',
  ].join(' ');

  return `${rightBorder} ${bottomBorder}`;
}

export const CapabilitiesGridSection: React.FC = () => {
  return (
    <section
      id="capabilities"
      className="relative border-t border-white/[0.08] bg-black text-white py-20 sm:py-24 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 lg:mb-14 text-left">
        <div className="max-w-3xl space-y-3">
          <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
            Platform Architecture
          </p>
          <h2 className="text-[24px] min-[400px]:text-[28px] sm:text-4xl lg:text-[44px] font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12] text-balance">
            How your profile shapes discovery, evidence, and action.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans max-w-2xl">
            From your career inputs to your daily search tracker, Earlynix connects four clear stages so every recommendation stays grounded and actionable.
          </p>

          {/* Editorial 4-Stage Flow Relationship */}
          {/* <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-300">
            {ARCHITECTURE_FLOW.map((label, idx) => (
              <React.Fragment key={label}>
                <span className="px-2.5 py-1 rounded-md border border-white/[0.1] bg-[#0a0a0d] text-zinc-200">
                  {label}
                </span>
                {idx < ARCHITECTURE_FLOW.length - 1 && (
                  <ArrowRight className="size-3 text-site-blue-400 shrink-0" aria-hidden="true" />
                )}
              </React.Fragment>
            ))}
          </div> */}
        </div>
      </div>

      {/* Edge-to-Edge 4-Stage Architectural Grid */}
      <div className="border-y border-white/[0.08]">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative border-x border-white/[0.08]">
            {/* Precision Architectural Intersection Reticles */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHITECTURE_STAGES.map((stage, index) => (
              <div
                key={stage.stageTag}
                className={`group relative overflow-hidden bg-black hover:bg-[#08080b] transition-colors duration-300 p-5 sm:p-7 flex flex-col justify-between gap-5 text-left border-white/[0.08] ${getStageBorderClasses(
                  index
                )}`}
              >
                {/* Hover Radial Spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(80% 60% at 50% 10%, rgba(48,128,255,0.09) 0%, rgba(255,255,255,0.02) 45%, transparent 75%)',
                  }}
                />

                <div className="relative z-10 flex items-center justify-center py-3 sm:py-4 sm:group-hover:-translate-y-1 transition-transform duration-300 ease-out">
                  {stage.illustration}
                </div>

                <div className="relative z-10 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="inline-block px-2 py-0.5 rounded-[4px] border border-white/[0.12] bg-[#0a0a0c] text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 group-hover:text-zinc-200 group-hover:border-site-blue-500/40 transition-colors">
                      {stage.stageTag}
                    </span>
                    <h3 className="text-[15px] sm:text-base font-[560] font-sans text-white tracking-[-0.015em]">
                      {stage.title}
                    </h3>
                    <p className="text-[12.5px] sm:text-[13px] text-zinc-400 leading-[1.55] font-sans">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="pt-3 border-t border-white/[0.07] space-y-1.5 text-[11.5px] font-mono text-zinc-300">
                    {stage.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="size-1 rounded-full bg-site-blue-400 mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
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
