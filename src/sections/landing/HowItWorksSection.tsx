import React from 'react';
import { Container } from '@/components/ui/Container';
import { FileText } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white border-t border-gray-200">
      <Container size="lg">
        {/* Editorial Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-gray-900 tracking-tight text-balance">
            How Earlynix works
          </h2>
          <p className="text-base sm:text-lg text-gray-600 font-sans leading-relaxed text-balance">
            No endless job board searching, no generic resumes, no ATS black holes. Just an intelligent copilot.
          </p>
        </div>

        {/* 2x2 Chat Cards (Backdoor Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Card 1: Orange/Peach Accent */}
          <div className="flex flex-col justify-between">
            <div className="rounded-3xl border-2 border-[#F9DFD1] bg-white p-5 sm:p-6 shadow-card h-[280px] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center justify-between text-xs text-gray-400 font-sans pb-3 border-b border-gray-100">
                <span className="font-mono text-gray-500 font-bold">&lt; Chat</span>
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#F47A20]" /> Earlynix Copilot
                </span>
                <span className="font-mono">Profile</span>
              </div>

              {/* Chat bubbles */}
              <div className="space-y-2.5 font-sans text-xs py-2">
                <div className="flex justify-end">
                  <div className="bg-[#EBF3FC] text-gray-900 px-3.5 py-2 rounded-2xl rounded-tr-sm max-w-[85%] border border-blue-100">
                    <div className="flex items-center gap-1.5 font-medium mb-0.5">
                      <FileText className="h-3.5 w-3.5 text-blue-600" />
                      <span>Arjun_Mehta_Resume.pdf</span>
                    </div>
                    <span className="text-[11px] text-gray-500">React &bull; TypeScript &bull; 1.5 YOE</span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-[#111827] text-white px-3.5 py-2 rounded-2xl rounded-tr-sm max-w-[80%] text-[11px]">
                    &quot;yo so I&apos;m a frontend dev, want seed/series A in Bengaluru or remote&quot;
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[85%] text-[11px]">
                    Noted. Target locked: 0–2 YOE frontend teams in Bengaluru &amp; remote. Drops in the morning ⚡
                  </div>
                </div>
              </div>

              {/* Bottom input bar mockup */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-sans">
                <span>+ Message...</span>
                <span>🎙</span>
              </div>
            </div>

            <div className="pt-4 text-left font-sans">
              <h3 className="font-bold text-gray-900 text-sm">
                1. Tell it about you
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                Send your LinkedIn, resume, or preferred tech stack. Earlynix indexes your background and targets what you want.
              </p>
            </div>
          </div>

          {/* Card 2: Green Accent */}
          <div className="flex flex-col justify-between">
            <div className="rounded-3xl border-2 border-[#D1F2D9] bg-white p-5 sm:p-6 shadow-card h-[280px] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center justify-between text-xs text-gray-400 font-sans pb-3 border-b border-gray-100">
                <span className="font-mono text-gray-500 font-bold">&lt; Chat</span>
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> Earlynix Copilot
                </span>
                <span className="font-mono">Today 8:30 AM</span>
              </div>

              {/* Chat bubbles */}
              <div className="space-y-2.5 font-sans text-xs py-2">
                <div className="flex justify-start">
                  <div className="bg-emerald-50 text-emerald-950 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[85%] border border-emerald-100 text-[11px]">
                    gm ☕ <strong>4 new startups fit you today</strong>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[90%] text-[11px] space-y-1">
                    <span className="font-bold text-gray-900 block">Top pick: AuraScale Systems</span>
                    <p className="text-gray-600">
                      Seed funded ($3.2M). New VP of Engineering hired 3 weeks ago (ex-Postman). They are rebuilding their web telemetry console in Next.js.
                    </p>
                    <span className="text-[10px] text-emerald-700 font-bold block pt-0.5">
                      ⚡ Pre-vacancy window: No public job ad posted yet
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom input bar mockup */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-sans">
                <span>+ Message...</span>
                <span>🎙</span>
              </div>
            </div>

            <div className="pt-4 text-left font-sans">
              <h3 className="font-bold text-gray-900 text-sm">
                2. It detects signals every morning
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                Every morning it surfaces startups with momentum—from fresh funding, repo activity, and leadership hires.
              </p>
            </div>
          </div>

          {/* Card 3: Blue Accent */}
          <div className="flex flex-col justify-between">
            <div className="rounded-3xl border-2 border-[#D1E4FA] bg-white p-5 sm:p-6 shadow-card h-[280px] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center justify-between text-xs text-gray-400 font-sans pb-3 border-b border-gray-100">
                <span className="font-mono text-gray-500 font-bold">&lt; Chat</span>
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-blue-500" /> Earlynix Copilot
                </span>
                <span className="font-mono">Draft</span>
              </div>

              {/* Chat bubbles */}
              <div className="space-y-2.5 font-sans text-xs py-2">
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[92%] text-[11px] space-y-1">
                    <span className="text-gray-500 font-medium block text-[10px]">Drafted for Neha (VP Eng, AuraScale):</span>
                    <p className="text-gray-800 italic">
                      &quot;Hi Neha, saw AuraScale&apos;s recent Series A and web console Next.js migration. I rebuilt real-time dashboard queues at...&quot;
                    </p>
                    <span className="font-bold text-blue-700 block text-[10px] pt-1">
                      reply: SEND, EDIT or SKIP
                    </span>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-[#111827] text-white px-3.5 py-2 rounded-2xl rounded-tr-sm max-w-[70%] text-[11px]">
                    make it a lil shorter
                  </div>
                </div>
              </div>

              {/* Bottom input bar mockup */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-sans">
                <span>+ Message...</span>
                <span>🎙</span>
              </div>
            </div>

            <div className="pt-4 text-left font-sans">
              <h3 className="font-bold text-gray-900 text-sm">
                3. It writes to the engineering lead
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                It identifies the relevant engineering contact and prepares a context-rich note about why you fit their stack.
              </p>
            </div>
          </div>

          {/* Card 4: Purple Accent */}
          <div className="flex flex-col justify-between">
            <div className="rounded-3xl border-2 border-[#EADDF8] bg-white p-5 sm:p-6 shadow-card h-[280px] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center justify-between text-xs text-gray-400 font-sans pb-3 border-b border-gray-100">
                <span className="font-mono text-gray-500 font-bold">&lt; Chat</span>
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-purple-500" /> Earlynix Copilot
                </span>
                <span className="font-mono">Delivered</span>
              </div>

              {/* Chat bubbles */}
              <div className="space-y-2.5 font-sans text-xs py-2">
                <div className="flex justify-start">
                  <div className="bg-purple-50 text-purple-950 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[85%] border border-purple-100 text-[11px]">
                    Shorter version ready ✨ &quot;Hi Neha, saw the console migration... 20 min chat next week?&quot;
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-[#0A66C2] text-white px-3.5 py-2 rounded-2xl rounded-tr-sm text-[11px] font-semibold">
                    send from my email
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 px-3.5 py-2 rounded-2xl rounded-tl-sm max-w-[85%] text-[11px]">
                    sent from your Gmail. If they ghost, I&apos;ll remind you on Thursday to follow up.
                  </div>
                </div>
              </div>

              {/* Bottom input bar mockup */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-sans">
                <span>+ Message...</span>
                <span>🎙</span>
              </div>
            </div>

            <div className="pt-4 text-left font-sans">
              <h3 className="font-bold text-gray-900 text-sm">
                4. You tap send. It organizes.
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                Emails go directly from your personal inbox so replies come directly to you. Earlynix tracks follow-ups automatically.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
