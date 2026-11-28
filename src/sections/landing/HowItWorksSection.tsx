import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Compass, Briefcase, Send, CheckSquare2, ShieldCheck, CheckCircle2, Radio } from 'lucide-react';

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
        <div className="flex flex-wrap items-center gap-1.5 pt-2.5 text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded-md bg-brand-ivory border border-brand-border text-brand-midnight font-medium">
            📍 Bengaluru / Remote
          </span>
          <span className="px-2.5 py-1 rounded-md bg-brand-ivory border border-brand-border text-brand-midnight font-medium">
            🌱 Seed &amp; Series A
          </span>
          <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-brand-success font-semibold">
            ⚡ Headcount +30%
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
        <div className="flex items-center gap-2 pt-2.5 text-xs">
          <span className="px-2.5 py-1.5 rounded-lg bg-emerald-50 text-brand-success border border-emerald-200 font-semibold text-[11px] flex items-center gap-1.5 shadow-sm">
            <CheckCircle2 className="h-3.5 w-3.5" /> Confirmed Jobs (6)
          </span>
          <span className="px-2.5 py-1.5 rounded-lg bg-[#FDF2EC] text-[#F47A38] border border-[#F47A38]/30 font-semibold text-[11px] flex items-center gap-1.5 shadow-sm">
            <Radio className="h-3 w-3 text-[#F47A38] animate-pulse" /> Early Signals (8)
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
        <div className="rounded-xl bg-brand-ivory p-3 border border-brand-border text-[11px] text-brand-midnight mt-2.5 leading-relaxed font-sans shadow-inner">
          <span className="text-[#F47A38] font-bold">Identified EM:</span> ex-Postman VP. Generated hook references new developer console in React &amp; Tailwind.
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
        <div className="flex items-center gap-2 pt-2.5 text-[11px] text-brand-midnight font-medium">
          <span className="px-2.5 py-1 rounded-md bg-white border border-brand-border shadow-xs">Discovered</span>
          <span className="text-gray-400">&rarr;</span>
          <span className="px-2.5 py-1 rounded-md bg-white border border-brand-border shadow-xs">Contacted</span>
          <span className="text-gray-400">&rarr;</span>
          <span className="px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-brand-success font-semibold shadow-xs">Interview</span>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-14 sm:py-20 lg:py-28 bg-brand-ivory relative overflow-hidden">
      {/* Background radial warmth */}
      <div
        className="pointer-events-none absolute -top-40 right-1/4 w-[600px] h-[400px] bg-gradient-to-b from-[#F47A38]/8 via-transparent to-transparent blur-3xl -z-0"
        aria-hidden="true"
      />

      <Container size="xl" className="relative z-10">
        <SectionHeading
          badge="Product Workflow"
          title="A smarter way to discover your next opportunity."
          description="Earlynix replaces spray-and-pray job applications with targeted discovery, actionable signals, and meaningful connections."
        />

        {/* 2x2 Grid with Varied Depth & Subtle Gradient Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-brand-border p-5 sm:p-8 shadow-subtle hover:shadow-card-hover hover:border-[#F47A38]/40 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    {/* Signature Gradient Step Number */}
                    <span className="inline-flex items-center justify-center font-mono text-xs font-bold text-white uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-r from-[#EA5A18] via-[#F47A38] to-[#FF8E43] shadow-sm">
                      Step {item.step}
                    </span>
                    <div className="h-11 w-11 rounded-xl bg-brand-ivory text-brand-midnight flex items-center justify-center border border-brand-border group-hover:border-[#F47A38]/40 group-hover:bg-[#FDF2EC]/50 transition-colors">
                      <Icon className="h-5 w-5 text-brand-midnight group-hover:text-[#F47A38] transition-colors" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-brand-midnight mb-2.5">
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
        <div className="mt-14 max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs text-brand-text-muted bg-white px-3.5 sm:px-4 py-2 rounded-2xl sm:rounded-full border border-brand-border shadow-subtle text-left sm:text-center max-w-full">
            <ShieldCheck className="h-4 w-4 text-brand-tangerine shrink-0" />
            <span>Structured for early-career developers in India with 0–3 years experience</span>
          </div>
        </div>
      </Container>
    </section>
  );
};
