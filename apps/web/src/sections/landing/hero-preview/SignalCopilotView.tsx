import React, { useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  Send,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface SignalCopilotViewProps {
  onStartOutreach?: () => void;
  onExploreEvidence?: () => void;
}

export const SignalCopilotView: React.FC<SignalCopilotViewProps> = ({
  onStartOutreach,
  onExploreEvidence,
}) => {
  const [copied, setCopied] = useState<boolean>(false);
  const query = 'Why should I approach KubeScale now instead of waiting for a job board?';

  const copilotInsight = `KubeScale Infrastructure closed a $2.8M Seed round and appointed Tanya Malhotra (ex-Postman VP Eng) as Head of Engineering. Concurrently, their public GitHub shows +31 commits initializing a TypeScript web telemetry console.

Earlynix matched your technical background in React 18, TypeScript, and real-time state handling directly to KubeScale's observable developer console expansion.

Pre-vacancy signals allow developers to research company priorities and initiate targeted discussions before formal ATS postings are published.`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(copilotInsight);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Copilot Header */}
      <div className="flex items-start sm:items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-site-blue-400 shrink-0" />
            <h3 className="text-sm font-semibold text-white">
              Signal Copilot Assistant
            </h3>
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Conversational intelligence synthesizing hiring evidence, stack compatibility, and strategic timing
          </p>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 text-emerald-400 border border-emerald-500/40 shrink-0 whitespace-nowrap">
          Online • Ready
        </span>
      </div>

      {/* Conversation Thread */}
      <div className="space-y-3">
        {/* Candidate Query */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-site-blue-600 to-site-blue-700 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%] text-xs leading-relaxed shadow-md">
            {query}
          </div>
        </div>

        {/* Copilot Response Bubble */}
        <div className="rounded-xl p-3.5 bg-[#141414] border border-site-blue-500/40 space-y-3 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-site-blue-400 animate-pulse" />
              <span className="font-semibold text-white text-xs">
                Signal Copilot Synthesis
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="text-[10px] text-muted-foreground hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  <span>Copy Analysis</span>
                </>
              )}
            </button>
          </div>

          {/* Structured Synthesis */}
          <div className="space-y-2 text-gray-200 text-xs leading-relaxed">
            <p>
              <strong className="text-white">1. Observable Evidence: </strong>
              KubeScale Infrastructure closed a $2.8M Seed round and recently appointed Tanya Malhotra (ex-Postman VP Eng) as Head of Engineering. Concurrently, their public GitHub log records +31 commits initializing a TypeScript web telemetry console.
            </p>
            <p>
              <strong className="text-white">2. Technical Profile Alignment: </strong>
              Earlynix identified high compatibility between your experience in React 18, TypeScript, and real-time state synchronization and KubeScale&apos;s observable frontend console expansion.
            </p>
            <p className="p-2 rounded-md bg-site-blue-950/30 border border-site-blue-500/30 text-site-blue-200 text-[11px]">
              💡 <strong>Strategic Timing:</strong> Pre-vacancy signals allow developers to research company priorities and initiate targeted discussions before formal ATS postings are published.
            </p>
          </div>

          {/* Copilot Action Suggestions */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
              <ShieldCheck className="size-3 text-emerald-400" />
              <span>Overall Compatibility: 96%</span>
            </div>

            <div className="flex items-center gap-2">
              {onExploreEvidence && (
                <button
                  type="button"
                  onClick={onExploreEvidence}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#202020] hover:bg-[#282828] text-white text-[10px] font-medium border border-white/10 transition-colors cursor-pointer"
                >
                  <Zap className="size-2.5 text-site-blue-400" />
                  <span>Inspect Evidence</span>
                </button>
              )}
              {onStartOutreach && (
                <button
                  type="button"
                  onClick={onStartOutreach}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-site-blue-600 hover:bg-site-blue-500 text-white text-[10px] font-medium transition-colors cursor-pointer shadow-xs"
                >
                  <Send className="size-2.5" />
                  <span>Draft Pitch to Tanya</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
