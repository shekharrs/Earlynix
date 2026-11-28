import React, { useState, useEffect } from 'react';
import {
  OPPORTUNITIES_DATA,
  OpportunityItem,
  OutreachTone,
} from './DashboardPreview';
import {
  CheckCircle2,
  Radio,
  Send,
  Compass,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  MapPin,
  Play,
  Pause,
} from 'lucide-react';

export interface MobileStep {
  stepNumber: string;
  stepTitle: string;
  shortLabel: string;
  badge: string;
  oppIndex: number;
  tab: 'details' | 'outreach';
  tone: OutreachTone;
  actionSummary: string;
}

export const MOBILE_STEPS: MobileStep[] = [
  {
    stepNumber: '01',
    stepTitle: 'Discover Opportunities',
    shortLabel: 'Discover',
    badge: 'Step 1: Verified Job Vacancy',
    oppIndex: 0, // PayMesh Technologies
    tab: 'details',
    tone: 'technical',
    actionSummary: 'Verified ATS listing with stack & salary benchmark',
  },
  {
    stepNumber: '02',
    stepTitle: 'Detect Early Signals',
    shortLabel: 'Signals',
    badge: 'Step 2: Pre-Vacancy Hiring Signal',
    oppIndex: 1, // KubeScale Infrastructure
    tab: 'details',
    tone: 'technical',
    actionSummary: 'Monitors executive hiring, funding & repo momentum',
  },
  {
    stepNumber: '03',
    stepTitle: 'Identify Decision Makers',
    shortLabel: 'Contacts',
    badge: 'Step 3: Engineering Decision Maker',
    oppIndex: 2, // DataOrbit Systems
    tab: 'details',
    tone: 'growth',
    actionSummary: 'Uncovers direct engineering managers & founders',
  },
  {
    stepNumber: '04',
    stepTitle: 'Tailored Outreach Draft',
    shortLabel: 'Outreach',
    badge: 'Step 4: AI Contextual Outreach',
    oppIndex: 1, // KubeScale tailored cold email
    tab: 'outreach',
    tone: 'product',
    actionSummary: 'Drafts high-converting pitch citing verified context hook',
  },
];

export const MobileOpportunityCard: React.FC = () => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [manualTab, setManualTab] = useState<'details' | 'outreach' | null>(null);
  const [manualTone, setManualTone] = useState<OutreachTone | null>(null);
  const [copied, setCopied] = useState(false);

  const currentStep = MOBILE_STEPS[currentStepIdx];
  const currentOpp: OpportunityItem = OPPORTUNITIES_DATA[currentStep.oppIndex];
  const activeTab = manualTab ?? currentStep.tab;
  const activeTone = manualTone ?? currentStep.tone;
  const activeVariation = currentOpp.outreachVariations[activeTone];

  // Auto-cycle through the 4 steps automatically every 4.5 seconds
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStepIdx((prev) => (prev + 1) % MOBILE_STEPS.length);
      setManualTab(null);
      setManualTone(null);
      setCopied(false);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleSelectStep = (idx: number) => {
    setCurrentStepIdx(idx);
    setManualTab(null);
    setManualTone(null);
    setCopied(false);
  };

  const handleNext = () => {
    setCurrentStepIdx((prev) => (prev + 1) % MOBILE_STEPS.length);
    setManualTab(null);
    setManualTone(null);
    setCopied(false);
  };

  const handlePrev = () => {
    setCurrentStepIdx((prev) => (prev - 1 + MOBILE_STEPS.length) % MOBILE_STEPS.length);
    setManualTab(null);
    setManualTone(null);
    setCopied(false);
  };

  const handleCopy = () => {
    const fullText = `Subject: ${activeVariation.subject}\n\n${activeVariation.body}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullText).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -inset-2 bg-gradient-to-r from-brand-tangerine/20 via-indigo-500/10 to-brand-midnight/20 rounded-3xl blur-xl -z-10 opacity-80"
        aria-hidden="true"
      />

      {/* Header: Live Radar Badge + Step Counter + Play/Pause */}
      <div className="flex items-center justify-between mb-2 px-0.5">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider font-semibold text-brand-midnight bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full border border-brand-border shadow-2xs">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-tangerine opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-tangerine" />
          </span>
          Live Preview
        </span>

        {/* Automated Play/Pause Toggle & Current Step */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono font-bold text-[#EA5A18]">
            Step {currentStep.stepNumber}/04
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="p-1 rounded-md bg-white border border-brand-border text-brand-midnight hover:bg-gray-100 transition-colors shadow-2xs cursor-pointer active:scale-95"
            title={isPlaying ? 'Pause automated walkthrough' : 'Resume automated walkthrough'}
            aria-label={isPlaying ? 'Pause automated walkthrough' : 'Resume automated walkthrough'}
          >
            {isPlaying ? (
              <Pause className="h-3 w-3 text-brand-midnight" />
            ) : (
              <Play className="h-3 w-3 text-[#EA5A18] fill-current" />
            )}
          </button>
        </div>
      </div>

      {/* 4 Interactive Progress Bars (like mobile story segments) */}
      <div className="grid grid-cols-4 gap-1.5 mb-2.5 px-0.5">
        {MOBILE_STEPS.map((step, idx) => {
          const isActive = idx === currentStepIdx;
          const isPassed = idx < currentStepIdx;
          return (
            <button
              key={step.stepNumber}
              type="button"
              onClick={() => handleSelectStep(idx)}
              className="flex flex-col gap-1 text-left cursor-pointer group"
            >
              <div className="h-1.5 rounded-full bg-gray-200 overflow-hidden relative w-full">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 to-[#F47A38] w-full shadow-[0_0_8px_rgba(244,122,56,0.6)]'
                      : isPassed
                      ? 'bg-brand-tangerine w-full opacity-80'
                      : 'w-0'
                  }`}
                />
              </div>
              <span
                className={`text-[9px] font-mono tracking-tight truncate transition-colors ${
                  isActive
                    ? 'text-brand-midnight font-bold'
                    : 'text-brand-text-muted group-hover:text-brand-midnight'
                }`}
              >
                {step.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Mobile Card */}
      <div className="bg-white rounded-2xl border border-brand-border shadow-card overflow-hidden text-left transition-all">
        {/* Step Explanation Banner */}
        <div className="px-3.5 py-1.5 bg-[#171B35] text-white flex items-center justify-between text-[10px] font-mono">
          <span className="flex items-center gap-1.5 font-bold text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
            {currentStep.badge}
          </span>
          <span className="text-gray-300 text-[9px] truncate max-w-[150px]">
            {isPlaying ? 'Auto-advancing' : 'Paused'}
          </span>
        </div>

        {/* Company & Role Header */}
        <div className="p-3.5 bg-[#FAF9F5] border-b border-brand-border-light space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center space-x-2.5 min-w-0">
              <div
                className={`h-9 w-9 rounded-xl ${currentOpp.contact.avatarColor} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs`}
              >
                {currentOpp.company.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-heading font-extrabold text-sm text-brand-midnight truncate leading-tight">
                  {currentOpp.company}
                </div>
                <div className="flex items-center gap-1 text-[11px] text-brand-text-muted truncate">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{currentOpp.location}</span>
                </div>
              </div>
            </div>

            {/* Fit Score Pill */}
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-brand-success font-mono font-bold text-[11px] shrink-0">
              {currentOpp.matchScore}% Fit
            </span>
          </div>

          {/* Role Title & Classification Badge */}
          <div className="pt-0.5 space-y-1">
            <div className="text-xs font-bold text-brand-midnight font-heading leading-snug">
              {currentOpp.title}
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {currentOpp.type === 'vacancy' ? (
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-brand-success border border-emerald-200 text-[10px] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Confirmed Vacancy
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-md bg-[#FDF2EC] text-[#F47A38] border border-[#F47A38]/30 text-[10px] font-semibold flex items-center gap-1">
                  <Radio className="h-3 w-3 animate-pulse" /> Hiring Signal
                </span>
              )}
              <span className="text-[10px] text-brand-text-muted">
                {currentOpp.stage}
              </span>
            </div>
          </div>
        </div>

        {/* 2-Way Tab Switcher */}
        <div className="grid grid-cols-2 p-1.5 bg-white border-b border-brand-border-light text-xs gap-1">
          <button
            type="button"
            onClick={() => {
              setManualTab('details');
              setIsPlaying(false);
            }}
            className={`py-1.5 px-2 rounded-lg font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'details'
                ? 'bg-[#171B35] text-white shadow-2xs'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-gray-50'
            }`}
          >
            <Briefcase className="h-3 w-3 shrink-0" />
            <span>Opportunity &amp; Signal</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setManualTab('outreach');
              setIsPlaying(false);
            }}
            className={`py-1.5 px-2 rounded-lg font-bold text-[11px] flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'outreach'
                ? 'bg-gradient-to-r from-[#EA5A18] to-[#F47A38] text-white shadow-2xs'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-gray-50'
            }`}
          >
            <Send className="h-3 w-3 shrink-0" />
            <span>Tailored Outreach</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-3.5 space-y-3">
          {activeTab === 'details' ? (
            <div className="space-y-3 animate-fadeIn">
              {/* Evidence Callout */}
              <div className="rounded-xl bg-[#F8F7F3] p-2.5 border border-brand-border space-y-1">
                <div className="text-[11px] font-bold text-brand-midnight flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EA5A18]" />
                  <span>{currentOpp.evidenceHeadline}</span>
                </div>
                <p className="text-[11px] text-brand-text-muted leading-relaxed">
                  {currentOpp.evidencePoints[0].text}
                </p>
                <div className="text-[9px] font-mono text-gray-500 pt-0.5">
                  Source: {currentOpp.evidencePoints[0].source} ({currentOpp.evidencePoints[0].date})
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-text-muted tracking-wider">
                  Verified Stack
                </span>
                <div className="flex flex-wrap gap-1">
                  {currentOpp.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white border border-brand-border text-[10px] text-brand-midnight font-mono font-medium shadow-2xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Identified Contact */}
              <div className="space-y-1 pt-0.5">
                <span className="text-[10px] font-mono font-bold uppercase text-brand-text-muted tracking-wider">
                  Identified Decision Maker
                </span>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-brand-border shadow-2xs">
                  <div
                    className={`h-7 w-7 rounded-lg ${currentOpp.contact.avatarColor} text-white flex items-center justify-center font-bold text-[10px] shrink-0`}
                  >
                    {currentOpp.contact.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-brand-midnight truncate">
                      {currentOpp.contact.name}{' '}
                      <span className="text-[10px] text-brand-text-muted font-normal">
                        • {currentOpp.contact.role}
                      </span>
                    </div>
                    <div className="text-[10px] text-brand-text-muted truncate">
                      {currentOpp.contact.pastCompany}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 animate-fadeIn">
              {/* Tone Switcher */}
              <div className="space-y-1.5 pb-1">
                <span className="text-[10px] font-mono text-brand-text-muted uppercase tracking-wider font-bold">
                  Select Outreach Tone
                </span>
                <div className="grid grid-cols-3 rounded-xl bg-[#F8F7F3] p-1 border border-brand-border text-[11px] gap-1">
                  {(['technical', 'growth', 'product'] as OutreachTone[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setManualTone(t);
                        setIsPlaying(false);
                      }}
                      className={`py-1 px-2 rounded-lg font-semibold capitalize transition-all cursor-pointer text-center ${
                        activeTone === t
                          ? 'bg-white text-brand-midnight shadow-2xs font-bold'
                          : 'text-brand-text-muted hover:text-brand-midnight'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject */}
              <div className="text-[11px] font-medium text-brand-midnight bg-[#F8F7F3] px-2.5 py-1.5 rounded-lg border border-brand-border">
                <strong className="text-brand-text-muted text-[10px] block">Subject:</strong>
                <span className="leading-tight">{activeVariation.subject}</span>
              </div>

              {/* Email Body Draft */}
              <div className="p-2.5 rounded-xl bg-white border border-brand-border text-[11px] leading-relaxed text-brand-midnight shadow-inner">
                {activeVariation.body}
              </div>

              {/* Context Hook */}
              <div className="rounded-xl bg-[#FDF2EC] p-2 border border-[#F47A38]/30 text-[10px] text-brand-midnight flex items-start gap-1.5">
                <Compass className="h-3.5 w-3.5 text-[#F47A38] shrink-0 mt-0.5" />
                <span>
                  <strong>Context hook:</strong> Anchored on{' '}
                  <span className="font-semibold text-[#EA5A18]">
                    &quot;{activeVariation.highlightHook}&quot;
                  </span>
                  .
                </span>
              </div>

              {/* Copy Draft Button */}
              <button
                type="button"
                onClick={handleCopy}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#EA5A18] to-[#F47A38] hover:brightness-105 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#F47A38]/20 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-white" />
                    <span>Copied Draft to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Tailored Outreach Draft</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Bottom Navigation Carousel Footer */}
        <div className="px-3.5 py-2.5 bg-[#FAF9F5] border-t border-brand-border-light flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1 py-1.5 px-3 rounded-xl bg-white border border-brand-border text-xs font-bold text-brand-midnight hover:bg-gray-50 active:scale-95 transition-all shadow-2xs cursor-pointer"
            aria-label="Previous step"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>

          {/* Step Progress Dots */}
          <div className="flex items-center gap-1.5">
            {MOBILE_STEPS.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentStepIdx
                    ? 'w-4 bg-brand-tangerine'
                    : 'w-1.5 bg-gray-300'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1 py-1.5 px-3 rounded-xl bg-gradient-to-r from-[#EA5A18] to-[#F47A38] text-white font-bold text-xs shadow-xs hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Next step"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
