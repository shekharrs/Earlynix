import React, { useState } from 'react';
import {
  User,
  RotateCcw,
  Plus,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import {
  UserCareerProfile,
  DEFAULT_USER_PROFILE,
  STANDARD_ROLE_OPTIONS,
  STANDARD_LOCATION_OPTIONS,
  STANDARD_SKILL_OPTIONS,
  ExperienceLevel,
  WorkMode,
} from './heroPreviewData';

interface CareerProfilePanelProps {
  profile: UserCareerProfile;
  onChange: (updated: UserCareerProfile) => void;
  onClose?: () => void;
}

const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'Entry-Level',
  'Early Career',
  'Mid-Level',
  'Senior',
];

const WORK_MODES: WorkMode[] = ['On-site', 'Hybrid', 'Remote'];

export const CareerProfilePanel: React.FC<CareerProfilePanelProps> = ({
  profile,
  onChange,
  onClose,
}) => {
  const [customRole, setCustomRole] = useState('');
  const [showMorePreferences, setShowMorePreferences] = useState(false);

  const togglePrimarySkill = (skill: string) => {
    const exists = profile.skills.primary.includes(skill);
    if (exists && profile.skills.primary.length <= 1) return;
    const nextPrimary = exists
      ? profile.skills.primary.filter((s) => s !== skill)
      : [...profile.skills.primary, skill];
    onChange({
      ...profile,
      skills: {
        ...profile.skills,
        primary: nextPrimary,
      },
    });
  };

  const toggleRole = (role: string) => {
    const exists = profile.preferredRoles.includes(role);
    if (exists && profile.preferredRoles.length <= 1) return;
    const nextRoles = exists
      ? profile.preferredRoles.filter((r) => r !== role)
      : [...profile.preferredRoles, role];
    onChange({
      ...profile,
      preferredRoles: nextRoles,
    });
  };

  const handleAddCustomRole = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customRole.trim();
    if (!trimmed) return;
    if (!profile.preferredRoles.includes(trimmed)) {
      onChange({
        ...profile,
        preferredRoles: [...profile.preferredRoles, trimmed],
      });
    }
    setCustomRole('');
  };

  const toggleLocation = (loc: string) => {
    const exists = profile.preferredLocations.includes(loc);
    if (exists && profile.preferredLocations.length <= 1) return;
    const nextLocations = exists
      ? profile.preferredLocations.filter((l) => l !== loc)
      : [...profile.preferredLocations, loc];
    onChange({
      ...profile,
      preferredLocations: nextLocations,
    });
  };

  const toggleWorkMode = (mode: WorkMode) => {
    const exists = profile.preferences.workModes.includes(mode);
    if (exists && profile.preferences.workModes.length <= 1) return;
    const nextModes = exists
      ? profile.preferences.workModes.filter((m) => m !== mode)
      : [...profile.preferences.workModes, mode];
    onChange({
      ...profile,
      preferences: {
        ...profile.preferences,
        workModes: nextModes,
      },
    });
  };

  return (
    <div className="rounded-xl bg-[#121212] border border-white/10 p-3 space-y-3 text-left font-sans">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="size-6 rounded-full bg-[#222222] border border-white/10 flex items-center justify-center text-[10px] font-semibold text-white shrink-0">
            {profile.initials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <User className="size-3 text-site-blue-400 shrink-0" />
              <span className="text-xs font-semibold text-white truncate">
                Career Profile & Preferences
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground truncate">
              Radar discovery, ranking, and explanations update directly from these inputs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_USER_PROFILE)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1b1b1b] hover:bg-[#242424] text-[10px] text-muted-foreground hover:text-white border border-white/10 transition-colors cursor-pointer"
            title="Reset to default sample profile"
          >
            <RotateCcw className="size-2.5" />
            <span>Reset</span>
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1 rounded bg-[#1b1b1b] hover:bg-[#242424] text-muted-foreground hover:text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Close profile preferences"
            >
              <X className="size-3" />
            </button>
          )}
        </div>
      </div>

      {/* A. Core Skills */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
            Primary Skills (toggle to test Radar)
          </span>
          <span className="text-[9px] font-mono text-gray-400">
            Secondary: {profile.skills.secondary.join(', ')}
          </span>
        </div>
        <div className="flex flex-wrap gap-1">
          {STANDARD_SKILL_OPTIONS.map((skill) => {
            const active = profile.skills.primary.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => togglePrimarySkill(skill)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition-colors cursor-pointer border ${
                  active
                    ? 'bg-site-blue-600/20 text-site-blue-300 border-site-blue-500/40'
                    : 'bg-[#181818] text-muted-foreground border-white/5 hover:text-white'
                }`}
              >
                {skill}
              </button>
            );
          })}
        </div>
      </div>

      {/* B. Preferred Roles */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground block">
          Preferred Roles
        </span>
        <div className="flex flex-wrap gap-1">
          {Array.from(new Set([...STANDARD_ROLE_OPTIONS, ...profile.preferredRoles])).map((role) => {
            const active = profile.preferredRoles.includes(role);
            return (
              <button
                key={role}
                type="button"
                onClick={() => toggleRole(role)}
                className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer border ${
                  active
                    ? 'bg-white/10 text-white border-white/25 font-medium'
                    : 'bg-[#181818] text-muted-foreground border-white/5 hover:text-white'
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>
        <form onSubmit={handleAddCustomRole} className="flex items-center gap-1.5 pt-0.5">
          <input
            type="text"
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
            placeholder="Add another technology role..."
            className="flex-1 bg-[#181818] border border-white/10 rounded px-2 py-1 text-[10px] text-white placeholder:text-muted-foreground outline-none focus:border-site-blue-500/50"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#1f1f1f] hover:bg-[#282828] border border-white/10 text-[10px] text-gray-200 cursor-pointer"
          >
            <Plus className="size-2.5" />
            <span>Add</span>
          </button>
        </form>
      </div>

      {/* C. Preferred Locations & Experience */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground block">
            Preferred Locations
          </span>
          <div className="flex flex-wrap gap-1">
            {STANDARD_LOCATION_OPTIONS.map((loc) => {
              const active = profile.preferredLocations.includes(loc);
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => toggleLocation(loc)}
                  className={`px-2 py-0.5 rounded text-[10px] transition-colors cursor-pointer border ${
                    active
                      ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/35'
                      : 'bg-[#181818] text-muted-foreground border-white/5 hover:text-white'
                  }`}
                >
                  {loc}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground block">
            Experience Level & Years
          </span>
          <div className="flex items-center gap-1.5">
            <select
              value={profile.experience.level}
              onChange={(e) =>
                onChange({
                  ...profile,
                  experience: {
                    ...profile.experience,
                    level: e.target.value as ExperienceLevel,
                  },
                })
              }
              className="flex-1 bg-[#181818] border border-white/10 rounded px-2 py-1 text-[10px] text-white outline-none"
            >
              {EXPERIENCE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
            <select
              value={profile.experience.years}
              onChange={(e) =>
                onChange({
                  ...profile,
                  experience: {
                    ...profile.experience,
                    years: Number(e.target.value),
                  },
                })
              }
              className="w-20 bg-[#181818] border border-white/10 rounded px-2 py-1 text-[10px] text-white font-mono outline-none"
              aria-label="Years of experience"
            >
              {[0, 1, 2, 3, 4, 5, 6, 8].map((y) => (
                <option key={y} value={y}>
                  {y} yr{y === 1 ? '' : 's'}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* E. Optional Additional Preferences (kept collapsed by default to avoid overloading) */}
      <div className="pt-1 border-t border-white/5">
        <button
          type="button"
          onClick={() => setShowMorePreferences((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground hover:text-white cursor-pointer"
        >
          <SlidersHorizontal className="size-3 text-site-blue-400" />
          <span>
            {showMorePreferences
              ? 'Hide additional preferences'
              : 'Work mode, developing skills & stages'}
          </span>
        </button>

        {showMorePreferences && (
          <div className="mt-2 space-y-2 text-[10px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-muted-foreground mr-1">Work mode:</span>
              {WORK_MODES.map((mode) => {
                const active = profile.preferences.workModes.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => toggleWorkMode(mode)}
                    className={`px-2 py-0.5 rounded border cursor-pointer ${
                      active
                        ? 'bg-site-blue-600/20 text-site-blue-300 border-site-blue-500/40'
                        : 'bg-[#181818] text-muted-foreground border-white/5'
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
            <p className="text-muted-foreground font-mono text-[9px]">
              Tools: {profile.skills.tools.join(', ')} · Developing:{' '}
              {profile.skills.developing.join(', ')} · Stages:{' '}
              {profile.preferences.companyStages.join(', ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
