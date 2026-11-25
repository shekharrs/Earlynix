import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Accordion, AccordionItemData } from '@/components/ui/Accordion';

export const FAQSection: React.FC = () => {
  const faqItems: AccordionItemData[] = [
    {
      id: 'what-is-earlynix',
      question: 'What is Earlynix?',
      answer: (
        <p>
          Earlynix is an opportunity intelligence platform and job-search copilot designed specifically for early-career software developers (0–3 years of experience). It helps developers discover high-potential startups, explore verified job listings, detect early hiring signals, identify relevant engineering contacts, and craft personalized outreach.
        </p>
      ),
    },
    {
      id: 'who-can-join',
      question: 'Who can join the Earlynix waitlist?',
      answer: (
        <p>
          The waitlist is primarily curated for developers with 0–3 years of professional experience, recent computer science graduates, and students looking for entry-level engineering roles. Initial supported roles include Frontend Developer, Backend Developer, Full Stack Developer, React Developer, Node.js Developer, Angular Developer, and Python Developer.
        </p>
      ),
    },
    {
      id: 'is-earlynix-free',
      question: 'Is Earlynix free?',
      answer: (
        <p>
          Yes, access is completely free for our first 50 founding members throughout the entire beta period. Founding members test the platform and provide early feedback. Transparent details regarding future premium features or public launch pricing will be communicated well in advance.
        </p>
      ),
    },
    {
      id: 'hiring-signal-vs-job',
      question: 'What is the difference between a published job and a hiring signal?',
      answer: (
        <div className="space-y-2 text-left">
          <p>
            <strong>A published job</strong> is a confirmed, publicly advertised vacancy formally opened by a company.
          </p>
          <p>
            <strong>A hiring signal</strong> is verifiable evidence of organizational momentum that often precedes or accompanies hiring—such as recent venture funding, engineering leadership appointments, rapid team expansion, or public code repository activity. Hiring signals are not guaranteed job openings, but actionable indicators that allow candidates to research and connect before positions become crowded.
          </p>
        </div>
      ),
    },
    {
      id: 'available-in-india',
      question: 'Is Earlynix available in India?',
      answer: (
        <p>
          Yes! India is Earlynix&apos;s initial target market. The company discovery engine and signal detection are focused specifically on Indian tech ecosystems including Bengaluru, NCR (Delhi/Gurgaon/Noida), Hyderabad, Pune, Mumbai, and remote-first Indian teams.
        </p>
      ),
    },
    {
      id: 'when-launch',
      question: 'When will Earlynix launch?',
      answer: (
        <p>
          We are currently in private active development. We are onboarding the first 50 founding members in small rolling cohorts to gather direct feedback and refine our signal detection engine. Waitlist members will receive invitations and updates directly via email as cohorts open.
        </p>
      ),
    },
  ];

  return (
    <section id="faq" className="py-20 sm:py-28 bg-brand-paper border-b border-brand-border">
      <Container size="md">
        <SectionHeading
          badge="Clarifications"
          title="Frequently asked questions."
          description="Clear and honest answers regarding Earlynix, the founding waitlist, and what to expect."
        />

        <Accordion items={faqItems} />
      </Container>
    </section>
  );
};
