import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Compass, TrendingUp, Layers, CheckCircle } from 'lucide-react';

export const OpportunityDiscoverySection: React.FC = () => {
  const pillars = [
    {
      icon: TrendingUp,
      title: 'Ecosystem Telemetry',
      subtitle: 'Monitoring team velocity',
      description:
        'Instead of waiting for a recruiter to publish a job description, Earlynix monitors indicators of organizational momentum—such as recent capital raises, engineering leadership transitions, and core stack migrations across Bengaluru, NCR, Pune, and remote teams.',
    },
    {
      icon: Layers,
      title: 'Evidence-Backed Signals',
      subtitle: 'Detecting pre-vacancy momentum',
      description:
        'A hiring signal is not speculation. It is observable evidence that an engineering team is expanding its scope. We index public commit patterns, infrastructure expansion, and verifiable management hires to detect opportunity windows.',
    },
    {
      icon: Compass,
      title: 'Direct Context Alignment',
      subtitle: 'Meaningful, relevant conversations',
      description:
        'When you discover an opportunity early, you aren&apos;t just another PDF in an ATS queue with 500 applicants. You connect directly with relevant engineering leads with specific context regarding what their team is building.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-brand-paper border-b border-brand-border">
      <Container size="lg">
        <SectionHeading
          badge="The Intelligence Model"
          title="See what's next. Before it's obvious."
          description="Traditional job boards wait for companies to publish vacancies. Opportunity Intelligence tracks real-world engineering momentum so you can act before opportunities become saturated."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-card border border-brand-border bg-white p-6 sm:p-7 shadow-subtle flex flex-col justify-between hover:border-brand-forest/30 transition-all text-left"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-brand-forest bg-brand-sage/50 px-2 py-0.5 rounded">
                      0{idx + 1}
                    </span>
                    <div className="h-9 w-9 rounded-btn bg-brand-paper flex items-center justify-center border border-brand-border text-brand-ink">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-medium text-brand-ink mb-1">
                    {pillar.title}
                  </h3>
                  <span className="text-xs font-mono text-brand-muted block mb-3">
                    {pillar.subtitle}
                  </span>

                  <p className="text-sm text-brand-muted font-sans leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border-subtle flex items-center gap-1.5 text-xs text-brand-forest font-medium">
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>Verified Intelligence Model</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
