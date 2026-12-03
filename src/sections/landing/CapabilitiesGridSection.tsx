import React from 'react';

interface CapabilityCell {
  tag: string;
  title: string;
  description: string;
  illustration: React.ReactNode;
}

const CAPABILITY_CELLS: CapabilityCell[] = [
  {
    tag: 'SIGNALS',
    title: 'Hiring signals',
    description:
      'Track public funding updates, leadership hires, and engineering activity—each tagged with its source and date observed.',
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="64" rx="42" ry="16" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <ellipse cx="60" cy="64" rx="28" ry="10.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <ellipse cx="60" cy="64" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.9" />
        <path d="M60 22V64" stroke="currentColor" strokeWidth="1.15" />
        <path d="M47 36C51 30 69 30 73 36" stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" />
        <path d="M39 29C46 20 74 20 81 29" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="60" cy="21" r="3" stroke="currentColor" strokeWidth="1.15" />
        <circle cx="84" cy="54" r="2.2" fill="currentColor" fillOpacity="0.8" />
        <circle cx="37" cy="57" r="1.8" fill="currentColor" fillOpacity="0.55" />
      </svg>
    ),
  },
  {
    tag: 'OPENINGS',
    title: 'Confirmed openings',
    description:
      'Browse verified vacancies published directly on company career pages and ATS boards with clear stack details.',
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M26 56L60 39L94 56L60 73Z" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <path d="M26 56V63L60 80L94 63V56" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M36 46L60 34L84 46L60 58Z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M36 33L60 21L84 33L60 45Z" fill="#09090b" stroke="currentColor" strokeWidth="1.15" />
        <path d="M36 33V39L60 51L84 39V33" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M52 33L58 36L69 29" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    tag: 'INTELLIGENCE',
    title: 'Company context',
    description:
      'Understand a company’s product focus, observable tech stack, and recent engineering milestones before you apply.',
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
        <path d="M54 53V66" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
        <path d="M56 32L70 25L84 32L70 39Z" stroke="currentColor" strokeWidth="1.15" />
        <path d="M56 32V50L70 57L84 50V32" stroke="currentColor" strokeWidth="1.05" />
        <path d="M70 39V57" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M30 53L38 49L46 53L38 57Z" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      </svg>
    ),
  },
  {
    tag: 'CONTACTS',
    title: 'Relevant people',
    description:
      'Identify founders, engineering leaders, and technical recruiters associated with the specific team you are researching.',
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <ellipse cx="60" cy="59" rx="34" ry="15" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />
        <ellipse cx="60" cy="49" rx="18" ry="8" stroke="currentColor" strokeWidth="1.1" />
        <path d="M44 37C44 33 49 31 52 34C54 36 53 41 48 41C45 41 44 39 44 37Z" stroke="currentColor" strokeWidth="1.05" />
        <path d="M68 37C68 33 73 31 76 34C78 36 77 41 72 41C69 41 68 39 68 37Z" stroke="currentColor" strokeWidth="1.05" />
        <path d="M55 28C55 24 60 22 63 25C65 27 64 32 59 32C56 32 55 30 55 28Z" stroke="currentColor" strokeWidth="1.15" />
        <path d="M48 41V52M72 41V52M60 32V42" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
      </svg>
    ),
  },
  {
    tag: 'OUTREACH',
    title: 'Tailored outreach',
    description:
      'Draft thoughtful outreach referencing real company activity and your work—you always review and send on your terms.',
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
        <path d="M50 47L63 41" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
      </svg>
    ),
  },
  {
    tag: 'COPILOT',
    title: 'Signal Copilot',
    description:
      'Ask why a signal matters, compare timing against active openings, and sharpen your outreach rationale in seconds.',
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M60 19L86 34V61L60 76L34 61V34Z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M34 34L60 49L86 34" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M60 49V76" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        <path d="M60 31L71 37.5V50.5L60 57L49 50.5V37.5Z" stroke="currentColor" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="60" cy="44" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    tag: 'WORKSPACE',
    title: 'Unified tracker',
    description:
      'Keep saved companies, confirmed job applications, outreach drafts, and conversation follow-ups organized together.',
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <path d="M22 50L52 35L98 58L68 73Z" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M22 50V56L68 79L98 64V58" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
        <rect
          x="0"
          y="0"
          width="16"
          height="11"
          rx="2"
          transform="matrix(0.8944 -0.4472 0.8944 0.4472 34 49)"
          stroke="currentColor"
          strokeWidth="1.05"
        />
        <rect
          x="0"
          y="0"
          width="16"
          height="11"
          rx="2"
          transform="matrix(0.8944 -0.4472 0.8944 0.4472 48 56)"
          stroke="currentColor"
          strokeWidth="1.15"
        />
        <path d="M59 38L72 31.5L85 38L72 44.5Z" stroke="currentColor" strokeWidth="1.15" />
      </svg>
    ),
  },
  {
    tag: 'ALL LEVELS',
    title: 'Built for developers',
    description:
      'Open to engineers at every experience stage—discover remote-first startups and global product teams worldwide.',
    illustration: (
      <svg
        viewBox="0 0 120 92"
        fill="none"
        className="w-28 h-[88px] text-zinc-500 group-hover:text-zinc-200 transition-colors duration-300"
        aria-hidden="true"
      >
        <circle cx="60" cy="43" r="24" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="60" cy="43" rx="11" ry="24" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <ellipse cx="60" cy="43" rx="24" ry="8.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <path d="M40 31C46 34 74 34 80 31" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M40 55C46 52 74 52 80 55" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
        <path d="M60 67V74" stroke="currentColor" strokeWidth="1.1" />
        <ellipse cx="60" cy="76" rx="14" ry="4.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      </svg>
    ),
  },
];

function getCellBorderClasses(index: number): string {
  const rightBorder = [
    index % 2 === 0 ? 'sm:border-r' : 'sm:border-r-0',
    index % 4 !== 3 ? 'lg:border-r' : 'lg:border-r-0',
  ].join(' ');

  const bottomBorder = [
    index < 7 ? 'border-b' : 'border-b-0',
    index < 6 ? 'sm:border-b' : 'sm:border-b-0',
    index < 4 ? 'lg:border-b' : 'lg:border-b-0',
  ].join(' ');

  return `${rightBorder} ${bottomBorder}`;
}

export const CapabilitiesGridSection: React.FC = () => {
  return (
    <section
      id="capabilities"
      className="relative border-t border-white/[0.08] bg-black text-white py-20 sm:py-24 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 lg:mb-14 text-left">
        <div className="max-w-2xl space-y-3">
          <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
            Platform Architecture
          </p>
          <h2 className="text-[24px] min-[400px]:text-[28px] sm:text-4xl lg:text-[44px] font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12] text-balance">
            One intelligence layer for your entire search.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans">
            Every tool inside Earlynix connects company research, signal clarity, human outreach, and pipeline tracking.
          </p>
        </div>
      </div>

      {/* Edge-to-Edge 4x2 Isometric Architectural Grid */}
      <div className="border-y border-white/[0.08]">
        <div className="relative mx-auto w-full max-w-6xl xl:max-w-7xl border-x-0 sm:border-x border-white/[0.08]">
          {/* Precision Architectural Intersection Reticles (Desktop) */}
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
            className="hidden lg:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[11px] font-mono leading-none text-zinc-500 select-none z-20"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITY_CELLS.map((cell, index) => (
              <div
                key={cell.tag}
                className={`group relative overflow-hidden bg-black hover:bg-[#08080b] transition-colors duration-300 p-4 min-[420px]:p-5 sm:p-7 lg:p-8 flex flex-row sm:flex-col items-start sm:items-stretch sm:justify-between gap-3.5 min-[420px]:gap-4 sm:gap-0 min-h-0 sm:min-h-[260px] lg:min-h-[285px] text-left border-white/[0.08] ${getCellBorderClasses(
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

                {/* Isometric Wireframe (Compact left column on <640px, centered top on sm+) */}
                <div className="relative z-10 flex items-center justify-center shrink-0 w-14 min-[420px]:w-16 sm:w-full pt-1 sm:py-6 sm:group-hover:-translate-y-1 transition-transform duration-300 ease-out [&>svg]:w-14 [&>svg]:h-12 min-[420px]:[&>svg]:w-16 min-[420px]:[&>svg]:h-14 sm:[&>svg]:w-28 sm:[&>svg]:h-[88px]">
                  {cell.illustration}
                </div>

                {/* Metadata */}
                <div className="relative z-10 min-w-0 flex-1 sm:flex-initial space-y-1.5 min-[420px]:space-y-2 sm:space-y-3 pt-0 sm:pt-4">
                  <span className="inline-block px-2 py-0.5 rounded-[4px] border border-white/[0.12] bg-[#0a0a0c] text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-400 group-hover:text-zinc-200 group-hover:border-site-blue-500/40 transition-colors">
                    {cell.tag}
                  </span>
                  <h3 className="text-[14.5px] min-[420px]:text-[15px] font-[560] font-sans text-white tracking-[-0.015em]">
                    {cell.title}
                  </h3>
                  <p className="text-[12.5px] sm:text-[13px] text-zinc-400 leading-[1.5] sm:leading-relaxed font-sans">
                    {cell.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
