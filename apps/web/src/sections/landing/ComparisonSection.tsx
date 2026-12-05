import React, { useState } from 'react';
import {
  Building2,
  Compass,
  FileSearch,
  FolderKanban,
  Globe,
  ListFilter,
  Mail,
  Radar,
  Search,
  Send,
  Table2,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { EarlynixMark } from '@/components/common/Logo';

interface ComparisonPoint {
  num: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const OTHER_PLATFORMS_POINTS: ComparisonPoint[] = [
  {
    num: '01',
    title: 'Discovery starts with job listings',
    description:
      'Primarily browse vacancies that companies have already published.',
    icon: ListFilter,
  },
  {
    num: '02',
    title: 'Limited context before applying',
    description:
      'A job description may provide limited insight into the wider company or potential hiring activity.',
    icon: FileSearch,
  },
  {
    num: '03',
    title: 'Search and apply',
    description:
      'Candidates typically find a listing, review the requirements and submit an application.',
    icon: Search,
  },
  {
    num: '04',
    title: 'Company research happens separately',
    description:
      'Users often need to research companies and their teams across multiple platforms.',
    icon: Globe,
  },
  {
    num: '05',
    title: 'Outreach is handled separately',
    description:
      'Finding relevant contacts and preparing personalised introductions can require additional manual work.',
    icon: Send,
  },
  {
    num: '06',
    title: 'Application tracking is fragmented',
    description:
      'Saved jobs, applications and follow-ups may be managed across separate tools or spreadsheets.',
    icon: Table2,
  },
];

const EARLYNIX_POINTS: ComparisonPoint[] = [
  {
    num: '01',
    title: 'Discover beyond published vacancies',
    description:
      'Explore Confirmed Jobs alongside Strong Evidence and Early Signal leads on your Opportunity Radar.',
    icon: Radar,
  },
  {
    num: '02',
    title: 'Understand why an opportunity matters',
    description:
      'See profile relevance, supporting evidence, source references and observation dates where available.',
    icon: Compass,
  },
  {
    num: '03',
    title: 'Explore companies with context',
    description:
      'Use Company Intelligence to review products, technology stacks, recent activity and related opportunities.',
    icon: Building2,
  },
  {
    num: '04',
    title: 'Find relevant professional contacts',
    description:
      'Contact Discovery highlights relevant founders, engineering leaders and recruiters using available public professional information.',
    icon: Users,
  },
  {
    num: '05',
    title: 'Prepare personalised outreach',
    description:
      'Create, edit and save Personalised Outreach drafts grounded in company context before manually sending them.',
    icon: Mail,
  },
  {
    num: '06',
    title: 'Keep your career search organised',
    description:
      'Manage Saved Opportunities, Applications, outreach activity and follow-ups in one workspace.',
    icon: FolderKanban,
  },
];

export const ComparisonSection: React.FC = () => {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="relative border-t border-white/[0.08] bg-black text-white py-14 sm:py-20 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16 overflow-x-clip"
    >
      {/* Editorial Section Header */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 lg:mb-14 text-left">
        <div className="max-w-3xl space-y-3">
          <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
            A DIFFERENT APPROACH TO OPPORTUNITY DISCOVERY
          </p>
          <h2
            id="comparison-heading"
            className="text-[24px] min-[400px]:text-[28px] sm:text-4xl lg:text-[44px] font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12] text-balance"
          >
            Not another job portal. A different way to discover opportunities.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans max-w-2xl">
            Traditional job searches often begin with published vacancies. Earlynix takes a broader approach — helping you discover relevant companies, understand hiring signals and take informed action.
          </p>
        </div>
      </div>

      {/* Edge-to-Edge Architectural Comparison Frame */}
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

          {/* Two-Column Split Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] text-left">
            {/* LEFT COLUMN: OTHER PLATFORMS */}
            <div className="flex flex-col bg-[#050507]">
              {/* Column Header */}
              <div className="px-4 py-5 min-[420px]:px-5 sm:px-8 sm:py-7 border-b border-white/[0.08] bg-black/50">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full bg-zinc-600 shrink-0"
                    />
                    <h3 className="text-lg sm:text-[19px] font-[540] tracking-[-0.02em] text-zinc-200 font-sans">
                      Other Platforms
                    </h3>
                  </div>
                  <span className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-zinc-500">
                    Listing-first workflow
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-[13px] text-zinc-400 font-sans leading-relaxed">
                  Many conventional job portals focus primarily on published openings and separate manual steps.
                </p>
              </div>

              {/* Comparison Items */}
              <ul
                className="flex-1 divide-y divide-white/[0.06]"
                onMouseLeave={() => setHoveredRow(null)}
              >
                {OTHER_PLATFORMS_POINTS.map((point) => {
                  const Icon = point.icon;
                  const isSynced = hoveredRow === point.num;
                  return (
                    <li
                      key={point.num}
                      onMouseEnter={() => setHoveredRow(point.num)}
                      className={`px-4 py-4 min-[420px]:px-5 min-[420px]:py-5 sm:px-8 sm:py-6 flex items-start gap-3 min-[420px]:gap-4 transition-colors duration-200 motion-reduce:transition-none md:min-h-[126px] ${
                        isSynced ? 'bg-white/[0.025]' : 'bg-transparent'
                      }`}
                    >
                      <div className="mt-0.5 flex items-center gap-2.5 shrink-0">
                        <span
                          className={`text-[10.5px] font-mono tabular-nums transition-colors duration-200 motion-reduce:transition-none ${
                            isSynced ? 'text-zinc-300' : 'text-zinc-600'
                          }`}
                        >
                          {point.num}
                        </span>
                        <span
                          className={`inline-flex size-8 items-center justify-center rounded-lg border transition-colors duration-200 motion-reduce:transition-none ${
                            isSynced
                              ? 'border-white/[0.16] bg-white/[0.05] text-zinc-200'
                              : 'border-white/[0.08] bg-white/[0.02] text-zinc-500'
                          }`}
                        >
                          <Icon className="size-4" aria-hidden={true} />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm sm:text-[15px] font-[520] text-zinc-200 font-sans leading-snug">
                          {point.title}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-[13.5px] text-zinc-400 font-sans leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* RIGHT COLUMN: EARLYNIX */}
            <div className="relative flex flex-col overflow-hidden bg-[#080a10]">
              {/* Subtle Architectural Specular & Noise Depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-site-blue-500/20 via-site-blue-400/80 to-site-blue-500/20 z-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-56"
                style={{
                  background:
                    'radial-gradient(85% 65% at 50% 0%, rgba(48, 128, 255, 0.09) 0%, transparent 75%)',
                }}
              />
              <div className="bg-noise-grain opacity-40" aria-hidden="true" />

              {/* Column Header */}
              <div className="relative z-10 px-4 py-5 min-[420px]:px-5 sm:px-8 sm:py-7 border-b border-white/[0.09] bg-black/30">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <EarlynixMark className="size-4 text-white shrink-0" />
                    <h3 className="text-lg sm:text-[19px] font-[560] tracking-[-0.02em] text-white font-sans">
                      Earlynix
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.12em] text-site-blue-400">
                    <span className="size-1.5 rounded-full bg-site-blue-400" />
                    Evidence-led workflow
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-[13px] text-zinc-300/90 font-sans leading-relaxed">
                  Earlynix brings opportunity discovery, company context, contacts and career tracking into one connected workflow.
                </p>
              </div>

              {/* Comparison Items */}
              <ul
                className="relative z-10 flex-1 divide-y divide-white/[0.07]"
                onMouseLeave={() => setHoveredRow(null)}
              >
                {EARLYNIX_POINTS.map((point) => {
                  const Icon = point.icon;
                  const isSynced = hoveredRow === point.num;
                  return (
                    <li
                      key={point.num}
                      onMouseEnter={() => setHoveredRow(point.num)}
                      className={`px-4 py-4 min-[420px]:px-5 min-[420px]:py-5 sm:px-8 sm:py-6 flex items-start gap-3 min-[420px]:gap-4 transition-colors duration-200 motion-reduce:transition-none md:min-h-[126px] ${
                        isSynced ? 'bg-site-blue-500/[0.06]' : 'bg-transparent'
                      }`}
                    >
                      <div className="mt-0.5 flex items-center gap-2.5 shrink-0">
                        <span
                          className={`text-[10.5px] font-mono tabular-nums transition-colors duration-200 motion-reduce:transition-none ${
                            isSynced ? 'text-site-blue-300' : 'text-site-blue-400/70'
                          }`}
                        >
                          {point.num}
                        </span>
                        <span
                          className={`inline-flex size-8 items-center justify-center rounded-lg border transition-colors duration-200 motion-reduce:transition-none ${
                            isSynced
                              ? 'border-site-blue-400/50 bg-site-blue-500/20 text-site-blue-300'
                              : 'border-site-blue-500/30 bg-site-blue-500/10 text-site-blue-400'
                          }`}
                        >
                          <Icon className="size-4" aria-hidden={true} />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm sm:text-[15px] font-[540] text-white font-sans leading-snug">
                          {point.title}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-[13.5px] text-zinc-400 font-sans leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Integrated Architectural Distinction Footer Strip */}
          <div className="border-t border-white/[0.08] bg-[#06070a] px-5 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-left">
            <p className="text-xs sm:text-[13.5px] text-zinc-400 font-sans leading-relaxed">
              <span className="font-[550] text-white">The core distinction:</span>{' '}
              Other platforms often help people search for available jobs. Earlynix aims to help people discover relevant opportunities, understand the evidence behind them and decide what to do next.
            </p>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
