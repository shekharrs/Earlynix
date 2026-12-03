import React from 'react';
import { Container } from '@/components/ui/Container';
import { Users2, SearchX, MailQuestion, AlertTriangle } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      number: '01',
      icon: Users2,
      title: 'Too much competition',
      description:
        'Everyone applies to the exact same publicly advertised positions. Major job portals receive hundreds of applications within hours of posting, turning hiring into an automated keyword filter.',
      metric: 'Overcrowded applicant pools',
    },
    {
      number: '02',
      icon: SearchX,
      title: 'Limited discovery',
      description:
        'Many developers never discover smaller, high-growth startups that could be an ideal fit. These teams have meaningful engineering challenges and strong mentorship, but lack massive recruiter marketing budgets.',
      metric: 'High-growth teams missed',
    },
    {
      number: '03',
      icon: MailQuestion,
      title: 'Generic outreach',
      description:
        'Finding the right engineering manager or founder and writing a thoughtful, context-rich message takes hours. Candidates end up defaulting to generic templates that rarely receive replies.',
      metric: 'Low response rates',
    },
  ];

  return (
    <section id="why-earlynix" className="py-14 sm:py-20 lg:py-28 bg-card border-y border-border">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Statement & Market Friction */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide text-site-blue-400 bg-site-blue-500-light border border-site-blue-500/20">
              The Asymmetry in Tech Hiring
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-heading text-foreground leading-tight tracking-tight text-balance">
              Applying everywhere isn&apos;t the same as finding the right opportunity.
            </h2>

            <p className="text-base text-muted-foreground leading-relaxed">
              Traditional job boards treat recruitment like a volume lottery. For developers with 0–3 years of experience, competing solely on public postings often means sending dozens of resumes into black-hole applicant tracking systems.
            </p>

            {/* Empirical stats strip */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 border-t border-border-light">
              <div className="rounded-xl bg-background p-4 border border-border">
                <span className="block font-mono text-2xl font-extrabold text-foreground">
                  450+
                </span>
                <span className="text-xs text-muted-foreground leading-snug mt-1 block">
                  Avg. applicants per entry-level public job post in India within 48h
                </span>
              </div>

              <div className="rounded-xl bg-background p-4 border border-border">
                <span className="block font-mono text-2xl font-extrabold text-site-blue-400">
                  &lt; 3%
                </span>
                <span className="text-xs text-muted-foreground leading-snug mt-1 block">
                  Interview conversion rate on generic spray-and-pray portal applications
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Stacked Problem Analysis (Split Editorial) */}
          <div className="lg:col-span-7 space-y-5">
            {problems.map((problem) => {
              const Icon = problem.icon;
              return (
                <div
                  key={problem.title}
                  className="rounded-2xl border border-border bg-background/40 p-5 sm:p-7 hover:border-brand-deep/20 hover:bg-card transition-all shadow-subtle group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="h-11 w-11 rounded-xl bg-card border border-border text-foreground flex items-center justify-center shrink-0 shadow-subtle group-hover:border-site-blue-500 group-hover:text-site-blue-400 transition-colors">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-site-blue-400">
                            Problem {problem.number}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold font-heading text-foreground mt-1">
                          {problem.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                          {problem.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-border/60 flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 text-site-blue-400" />
                      Consequence: {problem.metric}
                    </span>
                    <span className="text-muted-foreground text-[11px] font-mono hidden sm:inline">
                      Friction #{problem.number}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
