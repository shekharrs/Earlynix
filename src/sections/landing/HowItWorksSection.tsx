import React from 'react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      number: '1',
      title: 'Discover companies',
      description:
        'Explore startups relevant to your skills, experience, and interests across Indian tech hubs.',
    },
    {
      number: '2',
      title: 'Find opportunities',
      description:
        'Browse verified job listings alongside evidence-backed potential hiring signals before public postings.',
    },
    {
      number: '3',
      title: 'Reach the right people',
      description:
        'Identify relevant engineering leads and founders with context-rich talking points.',
    },
    {
      number: '4',
      title: 'Track your progress',
      description:
        'Keep your discoveries, outreach, and applications organized in one simple workflow.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 text-left border-t border-mist-faint/30">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <h2 className="text-mist max-w-[700px]">
          A smarter way to discover your next opportunity.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 pt-2">
          {steps.map((step) => (
            <div key={step.number} className="space-y-2">
              <span className="text-[14px] font-mono text-tangerine block">
                {step.number}
              </span>
              <h3 className="text-mist text-[20px] font-semibold">
                {step.title}
              </h3>
              <p className="text-[17px] text-[rgba(232,233,247,0.78)] leading-relaxed max-w-[50ch]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
