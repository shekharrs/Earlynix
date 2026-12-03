import React, { useState } from 'react';
import {
  TrendingUp,
  Send,
  Calendar,
  Clock,
  Briefcase,
  ChevronDown,
} from 'lucide-react';
import {
  ApplicationTrackerItem,
  OutreachTrackerItem,
  ActivityTimelineItem,
  INITIAL_APPLICATION_TRACKER,
  INITIAL_OUTREACH_TRACKER,
  INITIAL_ACTIVITY_TIMELINE,
} from './heroPreviewData';

interface TrackerViewProps {
  onOpenOutreach?: () => void;
  onExploreSignal?: () => void;
}

const APP_STAGES = [
  'Interested',
  'Applied',
  'Assessment',
  'Interview',
  'Offer',
  'Rejected',
  'Withdrawn',
] as const;

const OUTREACH_STATUSES = [
  'Draft',
  'Ready to Send',
  'Sent',
  'Replied',
  'Follow-up Required',
  'Closed',
] as const;

export const TrackerView: React.FC<TrackerViewProps> = ({
  onOpenOutreach,
  onExploreSignal,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'applications' | 'outreach' | 'timeline'>('applications');
  const [applications, setApplications] = useState<ApplicationTrackerItem[]>(INITIAL_APPLICATION_TRACKER);
  const [outreachItems, setOutreachItems] = useState<OutreachTrackerItem[]>(INITIAL_OUTREACH_TRACKER);
  const [timelineItems] = useState<ActivityTimelineItem[]>(INITIAL_ACTIVITY_TIMELINE);
  void onExploreSignal;

  const handleUpdateAppStatus = (id: string, newStatus: ApplicationTrackerItem['status']) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const handleUpdateOutreachStatus = (id: string, newStatus: OutreachTrackerItem['status']) => {
    setOutreachItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Top Header & Tracker Sub-tabs */}
      <div className="flex flex-col gap-2.5 pb-2.5 border-b border-white/5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-site-blue-400 shrink-0" />
            <h3 className="text-sm font-semibold text-white">
              Application & Outreach Tracker
            </h3>
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Monitor active ATS applications, outreach correspondence, and career milestones
          </p>
        </div>

        {/* Sub-tab navigation */}
        <div className="inline-flex items-center gap-1 bg-[#141414] p-1 rounded-lg border border-white/5 self-start overflow-x-auto max-w-full scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveSubTab('applications')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeSubTab === 'applications'
                ? 'bg-site-blue-600 text-white shadow-xs'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Briefcase className="size-3 shrink-0" />
            <span>Applications ({applications.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('outreach')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeSubTab === 'outreach'
                ? 'bg-site-blue-600 text-white shadow-xs'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Send className="size-3 shrink-0" />
            <span>Outreach ({outreachItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSubTab('timeline')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeSubTab === 'timeline'
                ? 'bg-[#252525] text-white'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Clock className="size-3 shrink-0" />
            <span>Activity Log</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: APPLICATIONS TRACKER */}
      {activeSubTab === 'applications' && (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="rounded-xl p-3.5 bg-gradient-to-b from-[#161616] to-[#111111] border border-white/10 space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-white tracking-tight">
                      {app.jobTitle}
                    </h4>
                  </div>
                  <p className="text-[11px] text-site-blue-300 font-medium mt-0.5">
                    {app.company} • Source: {app.source}
                  </p>
                </div>

                {/* Interactive Status Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground">Stage:</span>
                  <div className="relative">
                    <select
                      value={app.status}
                      onChange={(e) =>
                        handleUpdateAppStatus(
                          app.id,
                          e.target.value as ApplicationTrackerItem['status']
                        )
                      }
                      className="appearance-none bg-[#1c1c1c] hover:bg-[#242424] text-white border border-white/10 rounded-lg px-2.5 py-1 pr-6 text-[11px] font-medium font-mono outline-none cursor-pointer shadow-xs transition-colors"
                    >
                      {APP_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="size-3 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Notes and Dates */}
              <div className="p-2.5 rounded-lg bg-[#0e0e0e] border border-white/5 space-y-1 text-[11px]">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                  <span>Applied: {app.applicationDate}</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <Calendar className="size-2.5" /> Next Follow-up: {app.nextFollowUpDate}
                  </span>
                </div>
                <p className="text-gray-200 font-sans italic">
                  &ldquo;{app.notes}&rdquo;
                </p>
              </div>
            </div>
          ))}

          {/* Quick Info Callout */}
          <div className="p-2.5 rounded-lg bg-site-blue-950/20 border border-site-blue-500/20 text-[10px] text-gray-300 flex items-center justify-between">
            <span>Tracking 2 active opportunities across ATS workflows</span>
            <span className="text-site-blue-300 font-mono">Auto-synced with pipeline</span>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: OUTREACH TRACKER */}
      {activeSubTab === 'outreach' && (
        <div className="space-y-3">
          {outreachItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl p-3.5 bg-gradient-to-b from-[#161616] to-[#111111] border border-site-blue-500/30 space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-tight">
                    {item.company}
                  </h4>
                  <p className="text-[11px] text-site-blue-300 font-medium mt-0.5">
                    Contact: {item.contactName} ({item.contactRole})
                  </p>
                </div>

                {/* Interactive Outreach Status Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground">Status:</span>
                  <div className="relative">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleUpdateOutreachStatus(
                          item.id,
                          e.target.value as OutreachTrackerItem['status']
                        )
                      }
                      className="appearance-none bg-[#1c1c1c] hover:bg-[#242424] text-white border border-white/10 rounded-lg px-2.5 py-1 pr-6 text-[11px] font-medium font-mono outline-none cursor-pointer shadow-xs transition-colors"
                    >
                      {OUTREACH_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="size-3 text-muted-foreground absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Outreach Subject & Follow-up */}
              <div className="p-2.5 rounded-lg bg-[#0e0e0e] border border-white/5 space-y-1 text-[11px]">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                  <span>Sent: {item.dateSent}</span>
                  <span className="text-site-blue-300 font-medium flex items-center gap-1">
                    <Clock className="size-2.5" /> Next Follow-up: {item.followUpDate}
                  </span>
                </div>
                <p className="text-gray-200 font-sans">
                  <strong className="text-muted-foreground font-mono">Subject: </strong>
                  {item.subject}
                </p>
              </div>

              {/* Action row */}
              <div className="flex items-center justify-end gap-2 pt-1">
                {onOpenOutreach && (
                  <button
                    type="button"
                    onClick={onOpenOutreach}
                    className="inline-flex items-center gap-1 text-[10px] text-site-blue-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Open in Editor</span>
                    <Send className="size-2.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 3: ACTIVITY TIMELINE */}
      {activeSubTab === 'timeline' && (
        <div className="space-y-2 font-mono text-[11px]">
          {timelineItems.map((act) => (
            <div
              key={act.id}
              className="p-2.5 rounded-lg bg-[#141414] border border-white/5 flex items-start justify-between gap-3 font-sans"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className={`size-2 rounded-full mt-1.5 shrink-0 ${
                    act.category === 'discovery'
                      ? 'bg-site-blue-400'
                      : act.category === 'outreach'
                      ? 'bg-purple-400'
                      : act.category === 'application'
                      ? 'bg-emerald-400'
                      : 'bg-amber-400'
                  }`}
                />
                <div>
                  <p className="text-white font-medium text-xs">{act.action}</p>
                  <p className="text-[10px] text-muted-foreground font-mono mt-0.5">
                    {act.target}
                  </p>
                </div>
              </div>

              <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                {act.timestamp}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
