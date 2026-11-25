import React from 'react';
import { Container } from '@/components/ui/Container';
import { Accordion, AccordionItemData } from '@/components/ui/Accordion';

export const FAQSection: React.FC = () => {
  const faqItems: AccordionItemData[] = [
    {
      id: 'what-is-earlynix',
      question: 'Is it really free to join the waitlist?',
      answer: (
        <p>
          Yes, early access is 100% free for our first 50 founding members throughout the entire beta. Founding members help test the opportunity discovery engine and shape upcoming features without any payment or credit card requirement.
        </p>
      ),
    },
    {
      id: 'what-is-hiring-signal',
      question: 'What is the difference between a published job and a hiring signal?',
      answer: (
        <div className="space-y-2">
          <p>
            <strong>A published job</strong> is a public vacancy advertised on job boards where hundreds of people apply simultaneously.
          </p>
          <p>
            <strong>A hiring signal</strong> is observable, verified organizational momentum—such as recent venture funding, engineering leadership appointments, rapid team expansion, or public code repository activity. Hiring signals indicate growing engineering demand before an opening becomes saturated with applicants.
          </p>
        </div>
      ),
    },
    {
      id: 'who-can-join',
      question: 'Who is Earlynix built for?',
      answer: (
        <p>
          Earlynix is designed specifically for early-career software developers (0–3 years of experience), recent engineering graduates, and students looking for developer roles (Frontend, Backend, Full Stack, SDE, React, Node.js, Python).
        </p>
      ),
    },
    {
      id: 'is-available-in-india',
      question: 'Is Earlynix focused on Indian tech ecosystems?',
      answer: (
        <p>
          Yes! India is Earlynix&apos;s initial target market. The discovery engine monitors startup hubs across Bengaluru, NCR (Delhi/Gurgaon/Noida), Hyderabad, Pune, Mumbai, as well as remote-first Indian teams.
        </p>
      ),
    },
    {
      id: 'what-about-my-email',
      question: 'What do you do with my email or LinkedIn?',
      answer: (
        <p>
          We use your email exclusively to notify you of your waitlist position and send private beta invites. We will never sell, rent, or monetize your information with third-party recruiters or data brokers.
        </p>
      ),
    },
    {
      id: 'does-earlynix-guarantee-job',
      question: 'Does Earlynix guarantee a job?',
      answer: (
        <p>
          No, Earlynix is an independent opportunity discovery copilot, not a recruitment agency. We help you find growing startups, uncover early hiring signals, identify engineering contacts, and write context-rich notes so you can connect before positions are crowded.
        </p>
      ),
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#FAFAF9]">
      <Container size="md">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-gray-900 tracking-tight">
            Questions, answered.
          </h2>
        </div>

        <Accordion items={faqItems} />
      </Container>
    </section>
  );
};
