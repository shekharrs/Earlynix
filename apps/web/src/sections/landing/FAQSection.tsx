import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const EARLYNIX_FAQS: FAQItem[] = [
  {
    id: 'what-is-earlynix',
    question: 'What exactly is Earlynix?',
    answer:
      'Earlynix is an India-first career opportunity intelligence platform for technology professionals. It connects your career profile to a personalised Opportunity Radar, company intelligence, relevant contact discovery, outreach draft preparation, and career tracking.',
  },
  {
    id: 'job-portal',
    question: 'Is Earlynix another job portal?',
    answer:
      'No. Conventional job portals focus on public listings after roles are broadly advertised. Earlynix brings together confirmed vacancies alongside evidence-backed hiring signals, company research, and outreach preparation so you can act with better context.',
  },
  {
    id: 'opportunity-radar',
    question: 'How does the Opportunity Radar work?',
    answer:
      'The Opportunity Radar evaluates companies and roles against your skills, preferred roles, locations, experience, and work preferences, then surfaces results with transparent explanations of why each item appeared and what evidence supports it.',
  },
  {
    id: 'categories-difference',
    question: 'What is the difference between Strong Evidence, Early Signal and Confirmed Jobs?',
    answer:
      'Strong Evidence indicates multiple credible public indicators of possible hiring activity. Early Signal highlights emerging company activity worth monitoring, not a confirmed vacancy. Confirmed Jobs are publicly advertised openings with direct access to the original job source where available.',
  },
  {
    id: 'early-signal-hiring',
    question: 'Does an Early Signal mean a company is hiring?',
    answer:
      'No. An Early Signal reflects observable company or technical activity that may point to future hiring interest, but it is never a confirmed vacancy or a guarantee that a company is currently hiring.',
  },
  {
    id: 'personalisation',
    question: 'How does Earlynix personalise opportunities?',
    answer:
      'Personalisation comes directly from the profile inputs you choose—your technical skills, preferred roles, preferred locations, experience level, and career preferences. Every card explains which parts of your profile matched.',
  },
  {
    id: 'data-sources',
    question: 'Where does company and hiring information come from?',
    answer:
      'Company intelligence and hiring evidence are compiled from publicly available sources such as company updates, engineering blogs, public repositories, product release notes, and published career boards, each paired with a source reference and observation date. The hero dashboard preview on this page uses illustrative sample data to demonstrate the workflow.',
  },
  {
    id: 'company-stacks',
    question: 'Can I explore company information and technology stacks?',
    answer:
      'Yes. Company Intelligence brings together a company’s overview, industry and products, observed technology stack, recent activity timeline, hiring evidence, and related opportunities.',
  },
  {
    id: 'discover-people',
    question: 'Can I discover founders and engineering leaders?',
    answer:
      'Yes. Contact Discovery helps identify relevant founders, engineering leaders, and recruiters using available public professional information and source references. Private contact details are not guaranteed when they are not publicly shared.',
  },
  {
    id: 'automated-emails',
    question: 'Does Earlynix automatically send outreach emails?',
    answer:
      'No. Earlynix helps you prepare personalised outreach drafts with editable subject lines and message bodies that you can save or copy. You always review, edit, and send your own messages manually.',
  },
  {
    id: 'tracking',
    question: 'Can I track applications and outreach activity?',
    answer:
      'Yes. My Career Tracker helps you manage Saved Opportunities, Applications (with statuses from Saved and Applied through Offer or Withdrawn), separate Outreach Activity, follow-ups, and an Activity Log.',
  },
  {
    id: 'supported-roles',
    question: 'Which technology roles does Earlynix support?',
    answer:
      'While our initial founding-member community focuses on software developers, Earlynix is designed for technology roles across Software, Frontend, Backend, Full Stack, Forward Deployed, DevOps, Cloud, Platform, SRE, Data, AI/ML, and Cybersecurity engineering.',
  },
  {
    id: 'early-access-pricing',
    question: 'Is Earlynix free during early access?',
    answer:
      'Our first 50 founding members receive complimentary early access to explore Earlynix and help shape the product with direct feedback. Future pricing or subscription plans have not been announced.',
  },
  {
    id: 'join-community',
    question: 'How can I join the founding-member community?',
    answer:
      'Select any "Join the First 50" button or submit your details in the waitlist form below to request early access.',
  },
];

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(EARLYNIX_FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative border-t border-white/[0.08] bg-black text-white py-14 sm:py-20 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-left">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:sticky lg:top-28">
            <div className="space-y-3">
              <p className="text-[11px] font-mono tracking-[0.16em] uppercase text-zinc-400">
                FAQ
              </p>
              <h2 className="text-[24px] min-[400px]:text-[28px] sm:text-4xl font-[540] font-sans tracking-[-0.028em] text-white leading-[1.12]">
                Common questions.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans max-w-md">
                Direct answers about the Opportunity Radar, evidence transparency, outreach control, career tracking, and early access.
              </p>
            </div>

            <div className="pt-1 sm:pt-2">
              <a
                href={`mailto:${siteConfig.links.contactEmail}`}
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors break-all"
              >
                <span className="size-1.5 rounded-full bg-site-blue-400" />
                <span>Still curious? Reach out at {siteConfig.links.contactEmail}</span>
              </a>
            </div>
          </div>

          {/* Right Smooth Animated Accordion */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {EARLYNIX_FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              const numberLabel = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={item.id}
                  className={`py-4 sm:py-5 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl transition-colors duration-200 ${
                    isOpen ? 'bg-white/[0.02]' : 'hover:bg-white/[0.01]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[44px] flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg py-2"
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-3.5 min-w-0">
                      <span
                        className={`text-[11px] font-mono shrink-0 w-5 transition-colors ${
                          isOpen ? 'text-site-blue-400' : 'text-zinc-500'
                        }`}
                      >
                        {numberLabel}
                      </span>
                      <span
                        className={`text-[13.5px] min-[420px]:text-sm sm:text-[15px] font-[520] transition-colors font-sans ${
                          isOpen ? 'text-white' : 'text-zinc-200 group-hover:text-white'
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`size-6 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'border-white/25 bg-white/[0.08] text-white'
                          : 'border-white/[0.08] text-zinc-400 group-hover:border-white/20 group-hover:text-zinc-200'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="size-3" aria-hidden="true" />
                      ) : (
                        <Plus className="size-3" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100 mt-2.5'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-[30px] sm:pl-[34px] pr-1 sm:pr-8 text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
