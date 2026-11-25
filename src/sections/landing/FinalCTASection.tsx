import React from 'react';
import { Container } from '@/components/ui/Container';
import { useScrollTo } from '@/hooks/useScrollTo';
import { ArrowRight, Sparkles } from 'lucide-react';

interface FinalCTASectionProps {
  onJoinClick?: () => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({
  onJoinClick,
}) => {
  const { scrollTo } = useScrollTo();

  const handleAction = () => {
    if (onJoinClick) {
      onJoinClick();
    } else {
      scrollTo('#founding-50');
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF9] border-t border-gray-200">
      <Container size="lg">
        {/* Warm Gradient Card (Backdoor Image 9 Style) */}
        <div className="rounded-3xl bg-gradient-to-br from-[#FEEFEA] via-[#FFF6F0] to-[#EAF2FC] p-8 sm:p-12 lg:p-16 border border-gray-200/80 shadow-card relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Heading and CTA */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 text-gray-800 text-xs font-semibold font-sans border border-gray-200/60 shadow-subtle">
                <Sparkles className="h-3.5 w-3.5 text-[#F47A20]" />
                <span>Free Beta • First 50 Founding Members</span>
              </span>

              <h2 className="text-3xl sm:text-5xl font-serif font-normal text-gray-950 tracking-tight leading-[1.12]">
                Find the startups that haven&apos;t posted yet.
              </h2>

              <p className="text-base text-gray-600 font-sans leading-relaxed max-w-md">
                Enter your email or LinkedIn. Connect with growing engineering teams before vacancies are swarmed by hundreds of applicants.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleAction}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111827] text-white font-sans text-sm font-semibold hover:bg-black transition-all shadow-pill active:scale-95 group"
                >
                  <span className="flex items-center justify-center h-4 w-4 rounded bg-[#0A66C2] text-white text-[9px] font-bold">
                    in
                  </span>
                  <span>Claim My Founding Spot</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              <p className="text-xs text-gray-400 font-sans">
                Takes 60 seconds • Free access throughout beta • Zero spam
              </p>
            </div>

            {/* Right Column: Phone Mockup with Chat */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-[280px] sm:w-[310px] rounded-[36px] bg-white border-[6px] border-gray-900 shadow-2xl p-4 font-sans text-xs space-y-3">
                {/* Phone Speaker & Camera Notch */}
                <div className="w-20 h-3 bg-gray-900 rounded-full mx-auto mb-2" />

                {/* Contact header */}
                <div className="text-center pb-2 border-b border-gray-100">
                  <span className="h-6 w-6 rounded-full bg-[#F47A20] text-white inline-flex items-center justify-center text-[10px] font-bold">
                    E
                  </span>
                  <p className="font-bold text-gray-900 text-[11px] mt-0.5">Earlynix Copilot</p>
                </div>

                {/* Chat bubbles */}
                <div className="space-y-2 text-[11px] py-1">
                  <div className="flex justify-end">
                    <div className="bg-[#111827] text-white px-3 py-1.5 rounded-2xl rounded-tr-sm">
                      send them my intro note
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-2xl rounded-tl-sm">
                      done &bull; sent directly from your email
                    </div>
                  </div>

                  <div className="flex justify-start">
                    <div className="bg-emerald-50 text-emerald-900 px-3 py-1.5 rounded-2xl rounded-tl-sm border border-emerald-200">
                      ok don&apos;t freak out but their engineering lead just replied: &quot;free for a quick chat Tuesday?&quot; ✨
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="bg-[#0A66C2] text-white px-3 py-1.5 rounded-2xl rounded-tr-sm font-bold">
                      LET&apos;S GOOO
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Still Curious? Ask your favorite AI strip (Backdoor Style) */}
        <div className="mt-14 text-center space-y-4">
          <p className="text-sm font-serif text-gray-600">
            Still curious? Ask your favorite AI about Earlynix.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-sans">
            <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle hover:border-gray-400 transition-colors">
              ⚡ ChatGPT
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle hover:border-gray-400 transition-colors">
              ✳ Claude
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle hover:border-gray-400 transition-colors">
              ⚙ Perplexity
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle hover:border-gray-400 transition-colors">
              ✦ Gemini
            </span>
            <span className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 shadow-subtle hover:border-gray-400 transition-colors">
              Ø Grok
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};
