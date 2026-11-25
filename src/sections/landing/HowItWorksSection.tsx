import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Compass, Briefcase, Send, CheckSquare2 } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: Compass,
      title: 'Discover companies',
      description:
        'Explore startups relevant to your skills, experience, and interests. Uncover emerging teams and funding rounds across Indian tech ecosystems before they get overwhelmed with applicants.',
      evidenceType: 'Team & funding velocity',
      tag: 'Startup Intelligence',
    },
    {
      step: '02',
      icon: Briefcase,
      title: 'Find opportunities',
      description:
        'Browse verified published vacancies alongside evidence-backed potential hiring signals—like engineering leadership hiring, tech stack migrations, and team expansion.',
      evidenceType: 'Dual stream validation',
      tag: 'Verified Provenance',
    },
    {
      step: '03',
      icon: Send,
      title: 'Reach the right people',
      description:
        'Identify relevant professional contacts (founders, engineering managers, team leads) and prepare thoughtful, tailored outreach messages that reference actual company momentum.',
      evidenceType: 'Contextual introductions',
      tag: 'Decision-Maker Discovery',
    },
    {
      step: '04',
      icon: CheckSquare2,
      title: 'Track your progress',
      description:
        'Keep your company discoveries, outreach threads, follow-ups, and applications organized in one unified workflow copilot designed specifically for engineers.',
      evidenceType: 'Structured pipeline',
      tag: 'Search Copilot',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-brand-paper border-b border-brand-border">
      <Container size="lg">
        <SectionHeading
          badge="Product Workflow"
          title="A smarter way to discover your next opportunity."
          description="Earlynix replaces spray-and-pray job applications with targeted discovery, actionable signals, and meaningful connections."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 text-left">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-card border border-brand-border p-6 sm:p-8 shadow-subtle hover:border-brand-forest/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold text-brand-forest uppercase tracking-wider bg-brand-sage/50 px-2.5 py-1 rounded">
                      Step {item.step}
                    </span>
                    <div className="h-9 w-9 rounded-btn bg-brand-paper text-brand-ink flex items-center justify-center border border-brand-border">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-medium text-brand-ink mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-brand-muted font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border-subtle flex items-center justify-between text-xs font-sans">
                  <span className="text-brand-muted font-medium">
                    Output: {item.evidenceType}
                  </span>
                  <span className="font-mono text-[11px] text-brand-forest font-semibold bg-brand-sage/30 px-2 py-0.5 rounded">
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
