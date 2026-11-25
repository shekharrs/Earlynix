import React from 'react';

export const TimingGapSection: React.FC = () => {
  return (
    <section id="why-earlynix" className="py-16 sm:py-24 text-left border-t border-mist-faint/30">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h2 className="text-mist">The timing gap.</h2>

        <div className="space-y-6 text-[18px] text-[rgba(232,233,247,0.8)] leading-[1.65] max-w-[60ch]">
          <p>
            Everyone applies to the exact same publicly advertised positions. Major job portals receive hundreds of applicants within hours of a listing going live, reducing your application to an automated keyword filter.
          </p>

          <p>
            Many developers never discover smaller, high-growth startups that could be an ideal fit. These teams have meaningful engineering challenges and genuine mentorship, but lack the recruiter marketing budgets to advertise everywhere.
          </p>

          <p>
            Finding the right engineering manager or founder and writing a thoughtful message takes time. Candidates end up defaulting to generic messages that get ignored, instead of connecting around real technical context.
          </p>
        </div>
      </div>
    </section>
  );
};
