import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Compass, Briefcase, Send, CheckSquare2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: Compass,
      title: 'Discover companies',
      description:
        'Explore startups relevant to your skills, experience, and interests. Uncover emerging teams and funding rounds across Indian tech ecosystems before they get overwhelmed with applicants.',
      pill: 'Curated Startup Intelligence',
      uiSnippet: (
        <div className="flex flex-wrap gap-1.5 pt-2 text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded bg-brand-ivory border border-brand-border text-brand-midnight">
            Bengaluru / Remote
          </span>
          <span className="px-2 py-0.5 rounded bg-brand-ivory border border-brand-border text-brand-midnight">
            Seed &amp; Series A
          </span>
          <span className="px-2 py-0.5 rounded bg-brand-ivory border border-brand-border text-brand-midnight">
            Headcount +30%
          </span>
        </div>
      ),
    },
    {
      step: '02',
      icon: Briefcase,
      title: 'Find opportunities',
      description:
        'Browse verified published jobs alongside evidence-backed potential hiring signals — like leadership hiring, tech stack migrations, and team expansion.',
      pill: 'Dual Opportunity Stream',
      uiSnippet: (
        <div className="flex items-center gap-2 pt-2 text-xs">
          <span className="px-2 py-1 rounded bg-emerald-50 text-brand-success border border-emerald-200 font-semibold text-[11px] flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" /> Confirmed Jobs
          </span>
          <span className="px-2 py-1 rounded bg-brand-tangerine-light text-brand-tangerine border border-brand-tangerine/30 font-semibold text-[11px]">
            ⚡ Early Signals
          </span>
        </div>
      ),
    },
    {
      step: '03',
      icon: Send,
      title: 'Reach the right people',
      description:
        'Identify relevant professional contacts (founders, engineering managers, team leads) and prepare thoughtful, tailored outreach messages that stand out.',
      pill: 'Contextual Outreach Generator',
      uiSnippet: (
        <div className="rounded-lg bg-brand-ivory p-2 border border-brand-border text-[11px] text-brand-text-muted mt-2">
          &quot;Identified Engineering Lead: ex-Swiggy. Pre-filled context on Next.js repo.&quot;
        </div>
      ),
    },
    {
      step: '04',
      icon: CheckSquare2,
      title: 'Track your progress',
      description:
        'Keep your company discoveries, outreach threads, follow-ups, and applications organized in one unified workflow copilot.',
      pill: 'Unified Search Copilot',
      uiSnippet: (
        <div className="flex items-center gap-1.5 pt-2 text-[11px] text-brand-midnight font-medium">
          <span className="px-2 py-0.5 rounded bg-white border border-brand-border">Discovered</span>
          <span className="text-gray-400">&rarr;</span>
          <span className="px-2 py-0.5 rounded bg-white border border-brand-border">Contacted</span>
          <span className="text-gray-400">&rarr;</span>
          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-brand-success">Interview</span>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-brand-ivory relative">
      <Container size="xl">
        <SectionHeading
          badge="Product Workflow"
          title="A smarter way to discover your next opportunity."
          description="Earlynix replaces spray-and-pray job applications with targeted discovery, actionable signals, and meaningful connections."
        />

        {/* 2x2 Grid with Varied Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-brand-border p-6 sm:p-8 shadow-subtle hover:shadow-card hover:border-brand-deep/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-brand-tangerine uppercase tracking-wider bg-brand-tangerine-light px-2.5 py-1 rounded border border-brand-tangerine/20">
                      Step {item.step}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-brand-ivory text-brand-midnight flex items-center justify-center border border-brand-border">
                      <Icon className="h-5 w-5 text-brand-midnight" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-brand-midnight mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-brand-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-border-light">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-text-muted block mb-1">
                    {item.pill}
                  </span>
                  {item.uiSnippet}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reassurance strip */}
        <div className="mt-12 max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs text-brand-text-muted bg-white px-4 py-2 rounded-full border border-brand-border shadow-subtle">
            <ShieldCheck className="h-4 w-4 text-brand-tangerine shrink-0" />
            <span>Structured for early-career developers in India with 0–3 years experience</span>
          </div>
        </div>
      </Container>
    </section>
  );
};
