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
        'Everyone applies to the exact same publicly advertised positions. Major job portals receive hundreds of applications within hours of posting, turning hiring into an automated keyword lottery where early-career candidates are filtered out before human review.',
      consequence: 'Overcrowded public applicant pools',
    },
    {
      number: '02',
      icon: SearchX,
      title: 'Limited discovery',
      description:
        'Many developers never discover smaller, high-growth startups that could be an ideal fit. These teams have meaningful engineering challenges, strong mentorship, and competitive compensation, but lack massive recruiter marketing budgets.',
      consequence: 'High-growth startups missed',
    },
    {
      number: '03',
      icon: MailQuestion,
      title: 'Generic outreach',
      description:
        'Finding the right engineering manager or founder and writing a thoughtful, context-rich message takes hours of research. Candidates default to generic LinkedIn messages that get ignored or lost in crowded inboxes.',
      consequence: 'Low response rates (<3%)',
    },
  ];

  return (
    <section id="why-earlynix" className="py-20 sm:py-28 bg-white border-b border-brand-border">
      <Container size="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Thesis */}
          <div className="lg:col-span-5 space-y-6 text-left lg:sticky lg:top-28">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase text-brand-forest bg-brand-sage/50 border border-brand-forest/20">
              The Problem With Traditional Search
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-medium text-brand-ink leading-tight tracking-tight text-balance">
              Applying everywhere isn&apos;t the same as finding the right opportunity.
            </h2>

            <p className="text-base text-brand-muted font-sans leading-relaxed">
              Traditional job platforms are optimized for employer job ad revenue, not developer career discovery. For developers with 0–3 years of experience, competing solely on public postings often means sending resumes into automated keyword filters.
            </p>

            {/* Empirical stats strip */}
            <div className="pt-4 grid grid-cols-2 gap-4 border-t border-brand-border-subtle">
              <div className="rounded-card bg-brand-paper p-4 border border-brand-border">
                <span className="block font-mono text-2xl font-bold text-brand-ink">
                  450+
                </span>
                <span className="text-xs text-brand-muted font-sans leading-snug mt-1 block">
                  Avg. public applicants per entry-level role in India within 48h
                </span>
              </div>

              <div className="rounded-card bg-brand-paper p-4 border border-brand-border">
                <span className="block font-mono text-2xl font-bold text-brand-forest">
                  &lt; 3%
                </span>
                <span className="text-xs text-brand-muted font-sans leading-snug mt-1 block">
                  Cold conversion rate on generic spray-and-pray portal applications
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Stacked Editorial Breakdown */}
          <div className="lg:col-span-7 space-y-4 text-left">
            {problems.map((problem) => {
              const Icon = problem.icon;
              return (
                <div
                  key={problem.title}
                  className="rounded-card border border-brand-border bg-brand-paper/30 p-6 sm:p-7 hover:border-brand-forest/30 hover:bg-white transition-all shadow-subtle group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="h-10 w-10 rounded-btn bg-white border border-brand-border text-brand-ink flex items-center justify-center shrink-0 shadow-subtle group-hover:border-brand-forest group-hover:text-brand-forest transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-semibold text-brand-forest">
                        FRICTION #{problem.number}
                      </span>
                      <h3 className="font-display text-xl font-medium text-brand-ink mt-0.5">
                        {problem.title}
                      </h3>
                      <p className="mt-2 text-sm text-brand-muted font-sans leading-relaxed">
                        {problem.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-brand-border/60 flex items-center justify-between text-xs font-sans">
                    <span className="font-medium text-brand-ink flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 text-brand-forest" />
                      Consequence: {problem.consequence}
                    </span>
                    <span className="text-brand-muted text-[11px] font-mono hidden sm:inline">
                      Structural Market Gap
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
