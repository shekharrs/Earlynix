import React, { useState } from 'react';
import {
  Building2,
  Zap,
  TrendingUp,
  Search,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  GitCommit,
  Clock,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'jobs' | 'signals'>('all');

  return (
    <div className="w-full rounded-2xl border border-brand-border bg-white shadow-card-hover overflow-hidden text-left font-sans text-brand-text">
      {/* 1. App Chrome Bar */}
      <div className="bg-[#171B35] text-white px-4 py-3 flex items-center justify-between border-b border-white/10 select-none">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-xs font-mono text-gray-300 ml-2 hidden sm:inline">
            app.earlynix.com / discovery / preview
          </span>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <span className="flex h-2 w-2 rounded-full bg-[#F47A38] animate-pulse" />
          <span className="text-gray-300 text-[11px] font-medium hidden md:inline">
            Live Signal Feed • Updated 4m ago
          </span>
          <span className="bg-[#222744] text-[#F47A38] text-[10px] font-semibold px-2 py-0.5 rounded border border-[#F47A38]/30">
            Illustrative Product Interface
          </span>
        </div>
      </div>

      {/* 2. Top Controls & Filter Navigation */}
      <div className="p-4 sm:p-5 border-b border-brand-border-light bg-brand-ivory/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Mockup */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-text-muted" />
          <input
            type="text"
            readOnly
            value="Filter: React, TypeScript | Bengaluru, Remote"
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-brand-border rounded-lg text-brand-midnight font-medium focus:outline-none cursor-default shadow-subtle"
          />
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center space-x-1 bg-brand-ivory p-1 rounded-lg border border-brand-border text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${
              activeTab === 'all'
                ? 'bg-[#171B35] text-white shadow-sm'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white'
            }`}
          >
            All Stream (14)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('jobs')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${
              activeTab === 'jobs'
                ? 'bg-[#171B35] text-white shadow-sm'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white'
            }`}
          >
            Confirmed Jobs (6)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('signals')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-150 ${
              activeTab === 'signals'
                ? 'bg-[#171B35] text-white shadow-sm'
                : 'text-brand-text-muted hover:text-brand-midnight hover:bg-white'
            }`}
          >
            Early Signals (8)
          </button>
        </div>
      </div>

      {/* 3. Main Dashboard Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (8 cols): The Discovery Feed */}
        <div className="lg:col-span-8 space-y-4">
          {/* Card A: Confirmed Job Opportunity */}
          {(activeTab === 'all' || activeTab === 'jobs') && (
            <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 hover:border-brand-deep/30 transition-all shadow-subtle">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-[#222744] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    <Building2 className="h-5 w-5 text-[#F47A38]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-brand-midnight text-sm sm:text-base">
                        Frontend Engineer (React / TypeScript)
                      </h4>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-brand-success border border-emerald-200">
                        <CheckCircle2 className="h-3 w-3" />
                        Confirmed Vacancy
                      </span>
                    </div>
                    <p className="text-xs text-brand-text-muted mt-0.5">
                      PayMesh Technologies • Series A • Bengaluru (Indiranagar / Hybrid)
                    </p>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-brand-midnight bg-brand-ivory px-2 py-1 rounded border border-brand-border whitespace-nowrap">
                  INR 8–12 LPA
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="bg-brand-ivory px-2.5 py-0.5 rounded text-brand-midnight font-medium border border-brand-border">
                  React 18+
                </span>
                <span className="bg-brand-ivory px-2.5 py-0.5 rounded text-brand-midnight font-medium border border-brand-border">
                  TypeScript
                </span>
                <span className="bg-brand-ivory px-2.5 py-0.5 rounded text-brand-midnight font-medium border border-brand-border">
                  Next.js
                </span>
                <span className="bg-brand-ivory px-2.5 py-0.5 rounded text-brand-midnight font-medium border border-brand-border">
                  0–2 YOE
                </span>
              </div>

              <div className="mt-3.5 pt-3 border-t border-brand-border-light flex flex-wrap items-center justify-between gap-2 text-[11px] text-brand-text-muted">
                <div className="flex items-center space-x-1.5">
                  <Clock className="h-3.5 w-3.5 text-gray-400" />
                  <span>Posted 2 days ago • Verified company ATS</span>
                </div>
                <div className="flex items-center space-x-1 text-brand-tangerine font-semibold">
                  <span>Contact: Engineering Director identified</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          )}

          {/* Card B: Potential Early Hiring Signal */}
          {(activeTab === 'all' || activeTab === 'signals') && (
            <div className="rounded-xl border border-brand-tangerine/30 bg-brand-tangerine-light/30 p-4 sm:p-5 hover:border-brand-tangerine/50 transition-all shadow-subtle relative">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-[#F47A38] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-bold text-brand-midnight text-sm sm:text-base">
                        KubeScale Infrastructure
                      </h4>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white text-brand-tangerine border border-brand-tangerine/30">
                        <Zap className="h-3 w-3" />
                        Early Hiring Signal
                      </span>
                    </div>
                    <p className="text-xs text-brand-text-muted mt-0.5">
                      Cloud DevTools • Seed Stage ($2.8M) • Pune / Remote
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono font-bold uppercase tracking-wide text-brand-tangerine bg-white px-2 py-1 rounded border border-brand-tangerine/20 whitespace-nowrap">
                  Pre-Vacancy Window
                </span>
              </div>

              {/* Signal Evidence Breakdown */}
              <div className="mt-3 rounded-lg bg-white/80 p-3 border border-brand-tangerine/20 text-xs space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-brand-midnight">
                  <GitCommit className="h-3.5 w-3.5 text-brand-tangerine" />
                  <span>Verified Signal Evidence:</span>
                </div>
                <p className="text-brand-text leading-relaxed text-[11px]">
                  • New Head of Engineering appointed 3 weeks ago (ex-Postman).<br />
                  • Public GitHub activity indicates active development of new Developer Console UI in React + Tailwind.<br />
                  • <em>No public job vacancy advertised yet.</em>
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-brand-tangerine/20 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="text-brand-text-muted">
                  Timing advantage: ~2–3 weeks before public vacancy
                </span>
                <span className="text-brand-midnight font-semibold underline decoration-brand-tangerine">
                  View Founder &amp; EM profile &rarr;
                </span>
              </div>
            </div>
          )}

          {/* Card C: Company Discovery Card */}
          {activeTab === 'all' && (
            <div className="rounded-xl border border-brand-border bg-white p-4 sm:p-5 hover:border-brand-deep/30 transition-all shadow-subtle">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-lg bg-[#171B35] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-brand-midnight text-sm sm:text-base">
                        DataOrbit Systems
                      </h4>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        Fast Headcount +42%
                      </span>
                    </div>
                    <p className="text-xs text-brand-text-muted">
                      AI Analytics Platform • Series A • Gurugram &amp; Remote
                    </p>
                  </div>
                </div>
                <Badge variant="navy">Growing Team</Badge>
              </div>
              <p className="mt-2.5 text-xs text-brand-text leading-relaxed">
                Building distributed telemetry infrastructure for modern enterprises. Engineering team expanded from 14 to 28 members over the past quarter.
              </p>
            </div>
          )}
        </div>

        {/* Right Column (4 cols): Candidate Fit & Context Panel */}
        <div className="lg:col-span-4 space-y-4">
          {/* Candidate Alignment Summary */}
          <div className="rounded-xl border border-brand-border bg-brand-ivory p-4 text-left shadow-subtle">
            <div className="flex items-center justify-between pb-3 border-b border-brand-border">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-midnight font-heading">
                Your Opportunity Match
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                94% Alignment
              </span>
            </div>

            <div className="mt-3 space-y-2.5 text-xs">
              <div>
                <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                  <span>Stack Alignment (React, TS)</span>
                  <span className="font-semibold text-brand-midnight">95%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-brand-tangerine h-1.5 rounded-full" style={{ width: '95%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                  <span>Experience Fit (0–2 YOE)</span>
                  <span className="font-semibold text-brand-midnight">100%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-brand-success h-1.5 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-brand-text-muted text-[11px] mb-1">
                  <span>Location Match (India / Remote)</span>
                  <span className="font-semibold text-brand-midnight">90%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-brand-deep h-1.5 rounded-full" style={{ width: '90%' }} />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-brand-border text-[11px] text-brand-text-muted flex items-start gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-brand-tangerine shrink-0 mt-0.5" />
              <span>Calculated from your developer profile preferences and skills.</span>
            </div>
          </div>

          {/* Quick Outreach Copilot Preview */}
          <div className="rounded-xl border border-brand-border bg-white p-4 text-left shadow-subtle">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-midnight font-heading block mb-2">
              Outreach Assistant
            </span>
            <p className="text-xs text-brand-text-muted leading-relaxed">
              &quot;Hi Rohit, saw PayMesh&apos;s recent expansion into merchant APIs and your team&apos;s migration to Next.js. I recently built...&quot;
            </p>
            <div className="mt-3 pt-2.5 border-t border-brand-border-light flex items-center justify-between text-[11px]">
              <span className="text-brand-success font-medium flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Context-rich
              </span>
              <span className="text-brand-text-muted font-mono">140 words</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Clarification Bar */}
      <div className="px-5 py-3 bg-brand-ivory/80 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-brand-text-muted gap-2">
        <span>
          <strong>Ethical Disclosure:</strong> Confirmed vacancies are verified public listings; hiring signals represent observable data patterns.
        </span>
        <span className="text-brand-midnight font-mono font-medium">
          Zero scraping of confidential records
        </span>
      </div>
    </div>
  );
};
