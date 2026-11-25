import React from 'react';
import { Container } from '@/components/ui/Container';
import { Mail, ShieldCheck, Trash2 } from 'lucide-react';

export const SlopCritiqueSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#0D0E12] text-white relative overflow-hidden">
      <Container size="lg">
        {/* Editorial Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white tracking-tight">
            Humanized emails.{' '}
            <span className="text-gray-500 line-through decoration-red-500 decoration-[3px]">
              Not AI slop.
            </span>
          </h2>
          <p className="text-xs font-mono text-red-400 font-semibold tracking-wider flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            <span>Why founders and engineering leads skip generic outreach</span>
          </p>
        </div>

        {/* The Email Client Mockup with Red Sticky Annotations */}
        <div className="max-w-3xl mx-auto bg-white text-gray-900 rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden font-sans text-left">
          {/* Header */}
          <div className="bg-gray-100/90 px-4 py-2.5 flex items-center justify-between border-b border-gray-200">
            <span className="text-xs font-semibold text-gray-700">New Message</span>
            <div className="flex items-center space-x-2 text-gray-400 text-xs">
              <span>&minus;</span>
              <span>&#9633;</span>
              <span>&times;</span>
            </div>
          </div>

          {/* To field */}
          <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2 text-xs">
            <span className="text-gray-400 font-medium">To</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium">
              <span className="h-3.5 w-3.5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[9px] font-bold">
                F
              </span>
              <span>Founder / VP Engineering at Tech Startup</span>
            </span>
          </div>

          {/* Email Body with Red Highlights and Annotations */}
          <div className="p-6 sm:p-8 space-y-5 text-xs sm:text-sm leading-relaxed relative">
            {/* Subject */}
            <div className="relative inline-block">
              <span className="text-gray-400 font-medium mr-2">Subject:</span>
              <span className="bg-red-100 text-red-900 px-1.5 py-0.5 rounded border border-red-300 font-medium">
                Exploring Synergies
              </span>
              {/* Sticky Note 1 */}
              <span className="inline-block sm:absolute sm:-top-7 sm:left-36 ml-2 bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono px-2 py-0.5 rounded-md shadow-sm whitespace-nowrap">
                &larr; Vague, reads like automated spam
              </span>
            </div>

            {/* Paragraph 1 */}
            <div className="space-y-1 text-gray-700">
              <p>Hey,</p>
              <p>
                I hope this email finds you well. I am reaching out to express my{' '}
                <span className="bg-red-100 text-red-900 px-1 rounded border border-red-200">
                  keen interest in your innovative company
                </span>
                , as your{' '}
                <span className="bg-red-100 text-red-900 px-1 rounded border border-red-200">
                  commitment to excellence
                </span>{' '}
                truly resonates with my values.
              </p>
              {/* Sticky Note 2 */}
              <div className="pt-1">
                <span className="inline-block bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono px-2 py-0.5 rounded-md shadow-sm">
                  &uarr; Could literally be sent to any company on earth
                </span>
              </div>
            </div>

            {/* Paragraph 2 */}
            <div className="space-y-1 text-gray-700">
              <p>
                As a{' '}
                <span className="bg-red-100 text-red-900 px-1 rounded border border-red-200">
                  passionate, results-driven engineer
                </span>
                , I have a{' '}
                <span className="bg-red-100 text-red-900 px-1 rounded border border-red-200">
                  proven track record of delivering high-quality solutions
                </span>{' '}
                and I thrive in fast-paced environments.
              </p>
              {/* Sticky Note 3 */}
              <div className="pt-1">
                <span className="inline-block bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono px-2 py-0.5 rounded-md shadow-sm">
                  &uarr; Empty buzzwords with zero specific proof or technical context
                </span>
              </div>
            </div>

            {/* Paragraph 3 */}
            <div className="space-y-1 text-gray-700">
              <p>
                I would{' '}
                <span className="bg-red-100 text-red-900 px-1 rounded border border-red-200">
                  welcome the opportunity to connect at your earliest convenience
                </span>
                .
              </p>
              {/* Sticky Note 4 */}
              <div className="pt-1">
                <span className="inline-block bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono px-2 py-0.5 rounded-md shadow-sm">
                  &uarr; Long, vague ask without referencing their current challenges
                </span>
              </div>
            </div>

            <p className="text-gray-500 pt-2">Jake</p>
          </div>

          {/* Footer of compose window */}
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-between">
            <button
              type="button"
              className="px-5 py-1.5 rounded-lg bg-[#2563EB] text-white font-sans text-xs font-semibold shadow-sm"
            >
              Send
            </button>
            <span className="text-[11px] text-gray-400 font-mono">
              Contrast: Earlynix drafts context-rich, 120-word notes with real technical details
            </span>
          </div>
        </div>

        {/* Bottom 3 Trust Guarantees */}
        <div className="mt-14 pt-8 border-t border-gray-800/80 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-xs text-gray-300 font-sans text-center">
          <div className="flex items-center justify-center gap-2">
            <Mail className="h-4 w-4 text-[#F47A20] shrink-0" />
            <span>Sent from your own Gmail, so replies come to you.</span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Nothing goes out until you review and say send.</span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <Trash2 className="h-4 w-4 text-gray-400 shrink-0" />
            <span>Delete your data and pause anytime in one tap.</span>
          </div>
        </div>
      </Container>
    </section>
  );
};
