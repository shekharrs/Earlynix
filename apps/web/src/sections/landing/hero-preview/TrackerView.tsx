import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  Send,
  Calendar,
  Clock,
  Briefcase,
  ChevronDown,
  Bookmark,
  BellRing,
} from 'lucide-react';
import {
  ApplicationStageStatus,
  OutreachActivityStatus,
  CareerTrackerRecord,
  ApplicationTrackerItem,
  OutreachTrackerItem,
  ActivityTimelineItem,
  INITIAL_CAREER_TRACKER_RECORDS,
  INITIAL_APPLICATION_TRACKER,
  INITIAL_OUTREACH_TRACKER,
  INITIAL_ACTIVITY_TIMELINE,
} from './heroPreviewData';

export type TrackerSubTab = 'overview' | 'applications' | 'outreach' | 'timeline';

interface TrackerViewProps {
  onOpenOutreach?: () => void;
  onExploreRadar?: () => void;
  savedOpportunitiesCount?: number;
  highlightedRecordId?: string | null;
  activeSubTab?: TrackerSubTab;
  onSubTabChange?: (tab: TrackerSubTab) => void;
  externalAppStatusTick?: number;
}

const APP_STAGES: readonly ApplicationStageStatus[] = [
  'Saved',
  'Applied',
  'Assessment',
  'Interviewing',
  'Offer',
  'Rejected',
  'Withdrawn',
];

const OUTREACH_STATUSES: readonly OutreachActivityStatus[] = [
  'Not started',
  'Draft created',
  'Manually marked as sent',
  'Awaiting response',
  'Follow-up due',
  'Reply manually recorded',
];

export const TrackerView: React.FC<TrackerViewProps> = ({
  onOpenOutreach,
  savedOpportunitiesCount = 6,
  highlightedRecordId = null,
  activeSubTab: controlledSubTab,
  onSubTabChange,
  externalAppStatusTick = 0,
}) => {
  const [internalSubTab, setInternalSubTab] = useState<TrackerSubTab>('overview');
  const activeSubTab = controlledSubTab ?? internalSubTab;
  const setActiveSubTab = (next: TrackerSubTab) => {
    setInternalSubTab(next);
    onSubTabChange?.(next);
  };
  const [records, setRecords] = useState<CareerTrackerRecord[]>(
    INITIAL_CAREER_TRACKER_RECORDS
  );
  const [applications, setApplications] = useState<ApplicationTrackerItem[]>(
    INITIAL_APPLICATION_TRACKER
  );
  const [outreachItems, setOutreachItems] = useState<OutreachTrackerItem[]>(
    INITIAL_OUTREACH_TRACKER
  );
  const [timelineItems] = useState<ActivityTimelineItem[]>(INITIAL_ACTIVITY_TIMELINE);

  useEffect(() => {
    if (externalAppStatusTick > 0) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === 'app-2' ? { ...app, status: 'Applied' } : app
        )
      );
    }
  }, [externalAppStatusTick]);

  const handleUpdateRecordAppStatus = (
    id: string,
    newStatus: ApplicationStageStatus
  ) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === id ? { ...rec, applicationStatus: newStatus } : rec
      )
    );
  };

  const handleUpdateRecordOutreach = (
    id: string,
    newOutreach: OutreachActivityStatus
  ) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === id ? { ...rec, outreachActivity: newOutreach } : rec
      )
    );
  };

  const handleUpdateAppStatus = (
    id: string,
    newStatus: ApplicationStageStatus
  ) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
  };

  const handleUpdateOutreachStatus = (
    id: string,
    newStatus: OutreachActivityStatus
  ) => {
    setOutreachItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const followUpDueCount = records.filter(
    (r) => r.outreachActivity === 'Follow-up due'
  ).length;

  const formatTwoDigits = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* Header */}
      <div className="flex flex-col gap-2.5 pb-2.5 border-b border-white/5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-site-blue-400 shrink-0" />
            <h3 className="text-sm font-semibold text-white">
              My Career Tracker
            </h3>
          </div>
          <p className="text-[10.5px] text-muted-foreground mt-0.5">
            Keep track of opportunities, applications and outreach activity in one place.
          </p>
        </div>

        {/* Overview Metrics: 3 Compact Summary Cards */}
        <div
          data-walkthrough-target="tracker-metrics"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2"
        >
          <div className="rounded-lg p-2.5 bg-[#131313] border border-white/10 flex items-center justify-between sm:block">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Bookmark className="size-3 text-amber-300 shrink-0" />
              <span>Saved Opportunities</span>
            </div>
            <p className="text-sm font-semibold font-mono text-white sm:mt-1">
              {formatTwoDigits(Math.max(savedOpportunitiesCount, 6))}
            </p>
          </div>

          <div className="rounded-lg p-2.5 bg-[#131313] border border-white/10 flex items-center justify-between sm:block">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <Briefcase className="size-3 text-emerald-400 shrink-0" />
              <span>Applications</span>
            </div>
            <p className="text-sm font-semibold font-mono text-white sm:mt-1">
              {formatTwoDigits(applications.length)}
            </p>
          </div>

          <div className="rounded-lg p-2.5 bg-[#131313] border border-white/10 flex items-center justify-between sm:block">
            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <BellRing className="size-3 text-site-blue-400 shrink-0" />
              <span>Follow-ups</span>
            </div>
            <p className="text-sm font-semibold font-mono text-white sm:mt-1">
              {formatTwoDigits(followUpDueCount)}{' '}
              <span className="text-[10px] font-sans font-normal text-site-blue-300">
                Follow-up Due
              </span>
            </p>
          </div>
        </div>

        {/* Sub-tab navigation */}
        <div className="inline-flex items-center gap-1 bg-[#141414] p-1 rounded-lg border border-white/5 self-start overflow-x-auto max-w-full scrollbar-none">
          <button
            type="button"
            data-walkthrough-target="tracker-tab-overview"
            onClick={() => setActiveSubTab('overview')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeSubTab === 'overview'
                ? 'bg-[#252525] text-white'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <TrendingUp className="size-3 shrink-0" />
            <span>Overview ({records.length})</span>
          </button>
          <button
            type="button"
            data-walkthrough-target="tracker-tab-applications"
            onClick={() => setActiveSubTab('applications')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeSubTab === 'applications'
                ? 'bg-site-blue-600 text-white'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Briefcase className="size-3 shrink-0" />
            <span>Applications ({applications.length})</span>
          </button>
          <button
            type="button"
            data-walkthrough-target="tracker-tab-outreach"
            onClick={() => setActiveSubTab('outreach')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeSubTab === 'outreach'
                ? 'bg-site-blue-600 text-white'
                : 'text-muted-foreground hover:text-white'
            }`}
          >
            <Send className="size-3 shrink-0" />
            <span>Outreach ({outreachItems.length})</span>
          </button>
          <button
            type="button"
            data-walkthrough-target="tracker-tab-timeline"
            onClick={() => setActiveSubTab('timeline')}
            className={`px-2.5 py-1 rounded-md text-[10px] font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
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

      {/* SUB-TAB 1: UNIFIED OVERVIEW (Application Status & Outreach Activity kept distinct) */}
      {activeSubTab === 'overview' && (
        <div className="space-y-3">
          <div className="space-y-2">
            {records.map((rec) => {
              const isHighlighted = highlightedRecordId === rec.id;
              return (
                <div
                  key={rec.id}
                  data-walkthrough-target={
                    rec.id === 'track-kubescale'
                      ? 'tracker-highlight-record'
                      : undefined
                  }
                  className={`rounded-xl p-3 border transition-colors space-y-2.5 ${
                    isHighlighted
                      ? 'bg-[#171b24] border-site-blue-500/50 ring-1 ring-site-blue-500/25'
                      : 'bg-[#131313] border-white/10'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-[13px] font-semibold text-white tracking-tight">
                          {rec.company}
                        </h4>
                        <span className="text-[10px] font-mono text-gray-300 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
                          {rec.role}
                        </span>
                      </div>
                      <p className="text-[10.5px] text-gray-300 mt-0.5">
                        {rec.activitySummary} ·{' '}
                        <span className="text-muted-foreground font-mono text-[9.5px]">
                          {rec.updatedDate}
                        </span>
                      </p>
                    </div>

                    <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                      {rec.sourceLabel}
                    </span>
                  </div>

                  {/* Separated Application Status & Outreach Activity Controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-white/5">
                    <div className="flex items-center justify-between gap-2 bg-[#0d0d0d] px-2.5 py-1.5 rounded-lg border border-white/5">
                      <span className="text-[9.5px] font-mono text-muted-foreground">
                        Application Status
                      </span>
                      <div className="relative">
                        <select
                          value={rec.applicationStatus}
                          onChange={(e) =>
                            handleUpdateRecordAppStatus(
                              rec.id,
                              e.target.value as ApplicationStageStatus
                            )
                          }
                          aria-label={`Application status for ${rec.company}`}
                          className="appearance-none bg-[#1c1c1c] hover:bg-[#242424] text-white border border-white/10 rounded px-2 py-0.5 pr-5 text-[10px] font-mono outline-none cursor-pointer"
                        >
                          {APP_STAGES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="size-2.5 text-muted-foreground absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-[#0d0d0d] px-2.5 py-1.5 rounded-lg border border-white/5">
                      <span className="text-[9.5px] font-mono text-muted-foreground">
                        Outreach Activity
                      </span>
                      <div className="relative">
                        <select
                          value={rec.outreachActivity}
                          onChange={(e) =>
                            handleUpdateRecordOutreach(
                              rec.id,
                              e.target.value as OutreachActivityStatus
                            )
                          }
                          aria-label={`Outreach activity for ${rec.company}`}
                          className={`appearance-none bg-[#1c1c1c] hover:bg-[#242424] border border-white/10 rounded px-2 py-0.5 pr-5 text-[10px] font-mono outline-none cursor-pointer ${
                            rec.outreachActivity === 'Follow-up due'
                              ? 'text-amber-300'
                              : rec.outreachActivity === 'Awaiting response'
                              ? 'text-site-blue-300'
                              : 'text-gray-200'
                          }`}
                        >
                          {OUTREACH_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="size-2.5 text-muted-foreground absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted-foreground">
                    <span>
                      <strong className="font-mono text-gray-400 font-normal">Next action:</strong>{' '}
                      <span className="text-gray-200">{rec.nextAction}</span>
                    </span>
                    <span className="text-[9px] font-mono text-muted-foreground/80">
                      Updated manually
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Opportunity History Timeline Preview */}
          <div className="rounded-xl p-3 bg-[#111111] border border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Opportunity History
              </span>
              <button
                type="button"
                onClick={() => setActiveSubTab('timeline')}
                className="text-[10px] text-site-blue-300 hover:text-white transition-colors cursor-pointer"
              >
                View all ({timelineItems.length})
              </button>
            </div>
            <div className="space-y-1.5">
              {timelineItems.slice(0, 4).map((act) => (
                <div
                  key={act.id}
                  className="flex items-center justify-between gap-2 text-[10.5px]"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`size-1.5 rounded-full shrink-0 ${
                        act.category === 'discovery'
                          ? 'bg-site-blue-400'
                          : act.category === 'outreach'
                          ? 'bg-sky-300'
                          : act.category === 'application' || act.category === 'status'
                          ? 'bg-emerald-400'
                          : 'bg-amber-300'
                      }`}
                    />
                    <span className="text-gray-200 truncate">
                      {act.action} — <span className="text-muted-foreground">{act.target}</span>
                    </span>
                  </div>
                  <span className="text-[9px] font-mono text-muted-foreground shrink-0">
                    {act.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: APPLICATIONS TRACKER */}
      {activeSubTab === 'applications' && (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="rounded-xl p-3.5 bg-[#141414] border border-white/10 space-y-2.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-tight">
                    {app.jobTitle}
                  </h4>
                  <p className="text-[11px] text-site-blue-300 font-medium mt-0.5">
                    {app.company} • {app.source}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground">Stage:</span>
                  <div className="relative">
                    <select
                      data-walkthrough-target={`tracker-app-status-${app.id}`}
                      value={app.status}
                      onChange={(e) =>
                        handleUpdateAppStatus(
                          app.id,
                          e.target.value as ApplicationStageStatus
                        )
                      }
                      className="appearance-none bg-[#1c1c1c] hover:bg-[#242424] text-white border border-white/10 rounded-lg px-2.5 py-1 pr-6 text-[11px] font-medium font-mono outline-none cursor-pointer transition-colors"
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

              <div className="p-2.5 rounded-lg bg-[#0e0e0e] border border-white/5 space-y-1 text-[11px]">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                  <span>Logged: {app.applicationDate}</span>
                  <span className="text-emerald-400 font-medium flex items-center gap-1">
                    <Calendar className="size-2.5" /> Follow-up: {app.nextFollowUpDate}
                  </span>
                </div>
                <p className="text-gray-200 italic">&ldquo;{app.notes}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 3: OUTREACH TRACKER */}
      {activeSubTab === 'outreach' && (
        <div className="space-y-3">
          {outreachItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl p-3.5 bg-[#141414] border border-white/10 space-y-2.5"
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

                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground">Activity:</span>
                  <div className="relative">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleUpdateOutreachStatus(
                          item.id,
                          e.target.value as OutreachActivityStatus
                        )
                      }
                      className="appearance-none bg-[#1c1c1c] hover:bg-[#242424] text-white border border-white/10 rounded-lg px-2.5 py-1 pr-6 text-[11px] font-medium font-mono outline-none cursor-pointer transition-colors"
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

              <div className="p-2.5 rounded-lg bg-[#0e0e0e] border border-white/5 space-y-1 text-[11px]">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                  <span>Updated: {item.dateSent}</span>
                  <span className="text-site-blue-300 font-medium flex items-center gap-1">
                    <Clock className="size-2.5" /> Follow-up: {item.followUpDate}
                  </span>
                </div>
                <p className="text-gray-200">
                  <strong className="text-muted-foreground font-mono">Subject: </strong>
                  {item.subject}
                </p>
              </div>

              {onOpenOutreach && (
                <div className="flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={onOpenOutreach}
                    className="inline-flex items-center gap-1 text-[10px] text-site-blue-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Open in Outreach Editor</span>
                    <Send className="size-2.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 4: ACTIVITY TIMELINE */}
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
                      ? 'bg-sky-300'
                      : act.category === 'application' || act.category === 'status'
                      ? 'bg-emerald-400'
                      : 'bg-amber-300'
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
