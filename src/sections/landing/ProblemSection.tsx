import React from 'react';
import { Container } from '@/components/ui/Container';
import { X, Check, CornerDownRight, CornerUpLeft } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section id="why-earlynix" className="py-20 sm:py-28 bg-[#FAFAF9] border-t border-gray-200">
      <Container size="lg">
        {/* Editorial Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-gray-900 tracking-tight text-balance">
            Tired of applying and hearing nothing?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed text-balance">
            A public job post gets hundreds of applications within hours. An engineering lead or founder reads their own inbox. So we help you discover them early and reach out directly.
          </p>
        </div>

        {/* Visual Composition: ATS Table (Background) + Direct Email (Foreground Overlap) */}
        <div className="relative max-w-4xl mx-auto">
          {/* Card 1: Where an application goes (The ATS Queue) */}
          <div className="rounded-2xl border border-gray-200/90 bg-white p-5 sm:p-7 shadow-card">
            {/* Top Bar Pill */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-red-50 text-red-600 text-xs font-semibold font-sans">
                  <X className="h-3 w-3 stroke-[3]" />
                  <span>Applying</span>
                </span>
                <span className="text-xs text-gray-400 font-sans">
                  Where traditional portal applications go
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-sans">
                <span className="font-semibold text-gray-900">Software Engineer • Bengaluru</span>
                <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 font-mono font-medium">
                  1,284 applicants
                </span>
              </div>
            </div>

            {/* ATS Applicants Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-100 pb-2">
                    <th className="py-2 font-medium">Candidate</th>
                    <th className="py-2 font-medium">Source</th>
                    <th className="py-2 font-medium">Applied</th>
                    <th className="py-2 font-medium">ATS Match</th>
                    <th className="py-2 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600">
                  <tr className="opacity-70">
                    <td className="py-2.5 font-medium text-gray-900">Rohan Mehta</td>
                    <td className="py-2.5">Job Board</td>
                    <td className="py-2.5">2h ago</td>
                    <td className="py-2.5 font-mono">41%</td>
                    <td className="py-2.5 text-right">
                      <span className="px-2 py-0.5 rounded bg-red-50 text-red-600 font-medium text-[11px]">
                        Auto-rejected
                      </span>
                    </td>
                  </tr>

                  <tr className="opacity-70">
                    <td className="py-2.5 font-medium text-gray-900">Ananya Iyer</td>
                    <td className="py-2.5">LinkedIn</td>
                    <td className="py-2.5">3h ago</td>
                    <td className="py-2.5 font-mono">55%</td>
                    <td className="py-2.5 text-right">
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 font-medium text-[11px]">
                        Not reviewed
                      </span>
                    </td>
                  </tr>

                  <tr className="opacity-70">
                    <td className="py-2.5 font-medium text-gray-900">Karthik R.</td>
                    <td className="py-2.5">Portal</td>
                    <td className="py-2.5">5h ago</td>
                    <td className="py-2.5 font-mono">72%</td>
                    <td className="py-2.5 text-right">
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-600 font-medium text-[11px]">
                        Screening
                      </span>
                    </td>
                  </tr>

                  {/* Highlighted Row: YOU */}
                  <tr className="bg-amber-50/70 border-l-4 border-l-amber-500 font-medium text-gray-900 relative">
                    <td className="py-3 pl-2 flex items-center gap-2">
                      <span className="h-5 w-5 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-[10px]">
                        Y
                      </span>
                      <span>You</span>
                    </td>
                    <td className="py-3">Easy Apply</td>
                    <td className="py-3">1d ago</td>
                    <td className="py-3 font-mono">63%</td>
                    <td className="py-3 text-right pr-2">
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-[11px]">
                        Not reviewed
                      </span>
                    </td>
                  </tr>

                  <tr className="opacity-60">
                    <td className="py-2.5 font-medium text-gray-900">Sneha Gupta</td>
                    <td className="py-2.5">LinkedIn</td>
                    <td className="py-2.5">1d ago</td>
                    <td className="py-2.5 font-mono">58%</td>
                    <td className="py-2.5 text-right">
                      <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-500 text-[11px]">
                        Not reviewed
                      </span>
                    </td>
                  </tr>

                  <tr className="opacity-50">
                    <td className="py-2.5 font-medium text-gray-900">Aditya Rao</td>
                    <td className="py-2.5">Job Board</td>
                    <td className="py-2.5">2d ago</td>
                    <td className="py-2.5 font-mono">39%</td>
                    <td className="py-2.5 text-right">
                      <span className="px-2 py-0.5 rounded bg-red-50 text-red-600 text-[11px]">
                        Auto-rejected
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Red Hand-Drawn Annotation Callout */}
            <div className="hidden sm:flex items-center gap-2 mt-4 ml-32 text-red-600 font-serif italic text-sm">
              <CornerUpLeft className="h-4 w-4" />
              <span>Yours, one of 1,284 unreviewed applications</span>
            </div>
          </div>

          {/* Card 2: Overlapping Foreground Card - With Earlynix */}
          <div className="sm:-mt-24 sm:ml-auto max-w-lg mt-6 rounded-2xl border border-gray-200/90 bg-white p-5 sm:p-6 shadow-popover relative z-20">
            {/* Header Badge */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold font-sans">
                <Check className="h-3 w-3 stroke-[3]" />
                <span>With Earlynix</span>
              </span>
              <span className="text-[11px] text-gray-400 font-mono">
                Direct to Engineering Lead
              </span>
            </div>

            {/* Thread Mockup */}
            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-950 text-sm">
                  Frontend engineer for your web console team
                </h4>
                <span className="text-[10px] text-gray-400 font-mono">Inbox</span>
              </div>

              {/* Message from candidate */}
              <div className="rounded-xl bg-gray-50 p-3 border border-gray-100 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-gray-800">You &rarr; Neha (Founder &amp; CTO)</span>
                  <span className="text-gray-400">Mon 10:14 AM</span>
                </div>
                <p className="text-gray-600 leading-relaxed text-[11px]">
                  &quot;Saw your Series A announcement and recent repository migration to Next.js. I rebuilt real-time dashboard queues at my previous internship and cut render latency by 35%. Would love to share...&quot;
                </p>
              </div>

              {/* Reply from Founder */}
              <div className="rounded-xl bg-emerald-50/70 p-3 border border-emerald-200/60 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-4 w-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] font-bold">
                      N
                    </span>
                    <span className="font-bold text-gray-900">Neha, Founder to you</span>
                  </div>
                  <span className="text-gray-400">Wed 11:20 AM</span>
                </div>
                <p className="text-gray-800 leading-relaxed text-[11px]">
                  &quot;Hey, loved this note. Dashboard rendering latency is our biggest headache right now as we scale merchant APIs. Free for a quick 20-min chat Thursday?&quot;
                </p>
              </div>

              {/* Green Hand-Drawn Annotation */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5 text-emerald-700 font-serif italic text-xs">
                  <CornerDownRight className="h-3.5 w-3.5 text-emerald-600" />
                  <span>The engineering leader, not an ATS filter</span>
                </div>

                <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-900 text-white text-[11px] font-medium shadow-sm">
                  Reply &rarr;
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
