import React from 'react';

export const TimingTimeline: React.FC = () => {
  // 3 small sequential signal markers in --tangerine with fictional company names
  const signals = [
    {
      id: 1,
      company: 'AuraScale',
      signal: 'Seed round announced',
      delay: '0ms',
    },
    {
      id: 2,
      company: 'KubeStack',
      signal: 'New head of engineering',
      delay: '180ms',
    },
    {
      id: 3,
      company: 'DevPortal',
      signal: 'Developer console repo active',
      delay: '360ms',
    },
  ];

  // 120 small dots representing "hundreds of applicants" arriving after the public job posting
  const dotsCount = 96;
  const applicantDots = Array.from({ length: dotsCount }, (_, i) => i);

  return (
    <div className="w-full text-left my-8 sm:my-12">
      {/* Container with restrained styling, no heavy card washes */}
      <div className="rounded-[18px] border border-mist-faint bg-[rgba(10,17,40,0.65)] backdrop-blur-sm p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        {/* DESKTOP TIMELINE (hidden on mobile, visible md+) */}
        <div className="hidden md:grid md:grid-cols-12 gap-6 items-center relative min-h-[190px]">
          {/* LEFT SIDE: 3 Signals in --tangerine (Col 1-5) */}
          <div className="md:col-span-5 space-y-4 pr-4 relative">
            <span className="text-[12px] font-sans font-medium text-tangerine uppercase tracking-wider block mb-2">
              Before public posting
            </span>

            {/* Horizontal flow line connecting signals to center */}
            <div className="space-y-3 relative">
              {signals.map((item) => (
                <div
                  key={item.id}
                  style={{ animationDelay: item.delay }}
                  className="flex items-center gap-3 animate-fadeIn"
                >
                  {/* Tangerine Marker */}
                  <div className="relative flex items-center justify-center shrink-0">
                    <span className="h-2.5 w-2.5 rounded-full bg-tangerine" />
                  </div>

                  {/* Signal Label */}
                  <div className="text-[14px] leading-snug">
                    <span className="text-mist font-medium">{item.company}</span>
                    <span className="text-[rgba(232,233,247,0.4)] mx-1.5">•</span>
                    <span className="text-[rgba(232,233,247,0.75)]">{item.signal}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CENTER DIVIDER: Job posted (Col 6) */}
          <div className="md:col-span-2 flex flex-col items-center justify-center text-center relative py-2">
            <div className="w-[1.5px] h-32 bg-gradient-to-b from-mist/20 via-mist/80 to-mist/20 relative flex items-center justify-center">
              <div className="absolute px-3 py-1 rounded-full bg-midnight border border-mist text-mist text-[12px] font-sans font-semibold tracking-tight whitespace-nowrap shadow-sm">
                Job posted
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Dense field of dots in --mist at low opacity (Col 7-12) */}
          <div className="md:col-span-5 pl-4 relative">
            <span className="text-[12px] font-sans font-medium text-[rgba(232,233,247,0.65)] uppercase tracking-wider block mb-2">
              After public posting
            </span>

            {/* Dense dot matrix */}
            <div className="p-3 rounded-[12px] bg-[rgba(232,233,247,0.03)] border border-mist-faint/60">
              <div className="grid grid-cols-12 gap-1.5 justify-items-center mb-2.5">
                {applicantDots.map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 rounded-full bg-mist opacity-[0.22]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-[13px] font-medium text-[rgba(232,233,247,0.75)] text-center max-w-none">
                Hundreds of applicants
              </p>
            </div>
          </div>
        </div>

        {/* MOBILE TIMELINE (visible on mobile, hidden on md+) */}
        <div className="block md:hidden space-y-6">
          {/* Signals on mobile */}
          <div>
            <span className="text-[12px] font-sans font-medium text-tangerine uppercase tracking-wider block mb-3">
              Before public posting
            </span>
            <div className="space-y-3.5 pl-1 border-l-2 border-tangerine/30 ml-2">
              {signals.map((item) => (
                <div key={item.id} className="flex items-start gap-3 pl-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-tangerine shrink-0 mt-1 shadow-[0_0_8px_#FF9A2E]" />
                  <div className="text-[14px] leading-snug">
                    <span className="text-mist font-medium">{item.company}</span>
                    <span className="text-[rgba(232,233,247,0.4)] mx-1.5">•</span>
                    <span className="text-[rgba(232,233,247,0.75)]">{item.signal}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center barrier on mobile */}
          <div className="py-2 flex items-center gap-3">
            <div className="h-[1px] flex-1 bg-mist/30" />
            <span className="px-3 py-1 rounded-full bg-midnight border border-mist text-mist text-[12px] font-semibold tracking-tight whitespace-nowrap">
              Job posted
            </span>
            <div className="h-[1px] flex-1 bg-mist/30" />
          </div>

          {/* Crowd dots on mobile */}
          <div>
            <span className="text-[12px] font-sans font-medium text-[rgba(232,233,247,0.65)] uppercase tracking-wider block mb-2">
              After public posting
            </span>
            <div className="p-3.5 rounded-[12px] bg-[rgba(232,233,247,0.03)] border border-mist-faint">
              <div className="grid grid-cols-8 gap-2 justify-items-center mb-2">
                {applicantDots.slice(0, 48).map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 rounded-full bg-mist opacity-[0.25]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-[13px] font-medium text-[rgba(232,233,247,0.75)] text-center max-w-none">
                Hundreds of applicants
              </p>
            </div>
          </div>
        </div>

        {/* Small required note */}
        <div className="pt-6 mt-6 border-t border-mist-faint/60 text-left">
          <p className="text-[13px] text-[rgba(232,233,247,0.5)] max-w-none">
            Illustrative example. Signals are indicators, not guaranteed openings.
          </p>
        </div>
      </div>
    </div>
  );
};
