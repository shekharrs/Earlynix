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
    id: 'different',
    question: 'How is Earlynix different from traditional job portals?',
    answer:
      'Traditional job boards only list roles after companies publish them publicly. Earlynix combines confirmed job openings with evidence-backed hiring signals, company research, relevant decision-makers, and personalized outreach preparation in one workflow.',
  },
  {
    id: 'signals',
    question: 'What is a hiring signal, and does it confirm an open vacancy?',
    answer:
      'A hiring signal is publicly observable company activity—such as an engineering leadership hire, funding update, or product expansion—paired with its original source and observation date. Signals highlight momentum worth investigating, but they never guarantee an open vacancy.',
  },
  {
    id: 'experience',
    question: 'Which experience levels is Earlynix built for?',
    answer:
      'Earlynix is open to developers at all experience levels—from fresh graduates and junior engineers to mid-level, senior, and staff developers across frontend, backend, full-stack, mobile, and platform roles.',
  },
  {
    id: 'outreach',
    question: 'Does Earlynix send automated cold emails for me?',
    answer:
      'No. Earlynix prepares personalized outreach drafts referencing observable company context and relevant contacts. You always review, edit, and remain in control of what you send.',
  },
  {
    id: 'first-50',
    question: 'What do the first 50 members receive?',
    answer:
      'The first 50 members receive complimentary early access to explore Earlynix and help shape the product with direct feedback.',
  },
  {
    id: 'guarantees',
    question: 'Does Earlynix guarantee interviews, replies, or offers?',
    answer:
      'No. Earlynix improves how you discover companies, evaluate timing, and prepare thoughtful outreach, while hiring decisions and responses always remain with each company.',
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
      className="relative border-t border-white/[0.08] bg-black text-white py-20 sm:py-24 lg:py-28 scroll-mt-14 min-[510px]:scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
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
                Everything you should know about how Earlynix handles signals, confirmed openings, outreach, and early access.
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
                    className="w-full flex items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-lg py-1"
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-3.5 min-w-0">
                      <span
                        className={`text-[11px] font-mono shrink-0 w-4 transition-colors ${
                          isOpen ? 'text-site-blue-400' : 'text-zinc-500'
                        }`}
                      >
                        0{idx + 1}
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
                      <p className="pl-[26px] sm:pl-[30px] pr-1 sm:pr-8 text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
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
