import React, { useState } from 'react';
import { useScrollTo } from '@/hooks/useScrollTo';

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { scrollTo } = useScrollTo();

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const faqs: FaqItem[] = [
    {
      question: 'What is Earlynix?',
      answer: (
        <p className="text-[16px] text-[rgba(232,233,247,0.78)] leading-relaxed">
          Earlynix is a job-search copilot for early-career software developers (0-3 years) in India. It helps you discover high-growth startups, detect early hiring signals, identify engineering contacts, and organize your job search.
        </p>
      ),
    },
    {
      question: 'Who can join?',
      answer: (
        <p className="text-[16px] text-[rgba(232,233,247,0.78)] leading-relaxed">
          The founding waitlist is open to developers with 0 to 3 years of experience, recent computer science graduates, and students looking for entry-level software engineering roles in India.
        </p>
      ),
    },
    {
      question: 'Is it free?',
      answer: (
        <p className="text-[16px] text-[rgba(232,233,247,0.78)] leading-relaxed">
          Yes. Beta access is completely free for our first 50 founding members throughout the entire beta period.
        </p>
      ),
    },
    {
      question: 'What is the difference between a published job and a hiring signal?',
      answer: (
        <p className="text-[16px] text-[rgba(232,233,247,0.78)] leading-relaxed">
          A published job is an active public listing with hundreds of applicants; a hiring signal is verifiable evidence of startup momentum before a role becomes obvious.{' '}
          <button
            type="button"
            onClick={() => scrollTo('#job-vs-signal')}
            className="text-tangerine underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
          >
            Read our full comparison above.
          </button>
        </p>
      ),
    },
  ];

  return (
    <section id="faq" className="py-16 sm:py-24 text-left border-t border-mist-faint/30">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h2 className="text-mist">Frequently asked questions.</h2>

        <div className="space-y-3 max-w-[850px]" role="region" aria-label="Frequently Asked Questions">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const headerId = `faq-q-${index}`;
            const panelId = `faq-a-${index}`;

            return (
              <div
                key={faq.question}
                className="rounded-[14px] border border-mist-faint bg-[rgba(232,233,247,0.03)] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  id={headerId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                  className="w-full p-5 text-left flex items-center justify-between text-[18px] font-semibold text-mist hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mist"
                >
                  <span className="pr-4">{faq.question}</span>
                  <span
                    className={`shrink-0 text-mist text-[20px] transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-tangerine' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headerId}
                    className="px-5 pb-5 pt-1 text-left animate-fadeIn"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
