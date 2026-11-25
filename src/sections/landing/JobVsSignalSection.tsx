import React from 'react';

export const JobVsSignalSection: React.FC = () => {
  return (
    <section id="job-vs-signal" className="py-16 sm:py-24 text-left border-t border-mist-faint/30">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <h2 className="text-mist">Published job versus hiring signal.</h2>

        {/* Two-column explainer (stacks on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
          <div className="p-6 sm:p-7 rounded-[14px] bg-[rgba(232,233,247,0.04)] border border-mist-faint space-y-3">
            <h3 className="text-mist text-[19px] font-semibold">
              Published vacancy
            </h3>
            <p className="text-[16px] text-[rgba(232,233,247,0.78)] leading-relaxed">
              A confirmed, publicly advertised job opening currently active on a company&apos;s careers portal or job board. Hundreds of candidates typically compete for these positions once listed.
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-[14px] bg-[rgba(232,233,247,0.04)] border border-mist-faint space-y-3">
            <h3 className="text-mist text-[19px] font-semibold flex items-center gap-2">
              <span>Early hiring signal</span>
              <span className="h-2 w-2 rounded-full bg-tangerine" />
            </h3>
            <p className="text-[16px] text-[rgba(232,233,247,0.78)] leading-relaxed">
              Verifiable evidence of engineering momentum—such as a recent funding round, the appointment of a new engineering leader, or active development on a new public repository. These indicators suggest team expansion before a vacancy is widely posted.
            </p>
          </div>
        </div>

        {/* Transparency policy */}
        <div className="p-5 rounded-[12px] bg-[rgba(232,233,247,0.02)] border border-mist-faint/60">
          <p className="text-[14px] text-[rgba(232,233,247,0.65)] leading-relaxed max-w-none">
            <strong className="text-mist font-medium">Transparency policy:</strong> Signals are indicators of momentum, not guaranteed vacancies or hidden jobs. Earlynix does not promise employment or exclusive access. We help you connect earlier and with better context.
          </p>
        </div>
      </div>
    </section>
  );
};
