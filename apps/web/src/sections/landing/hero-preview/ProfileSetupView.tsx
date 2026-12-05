import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Loader2,
  MapPin,
  Radar,
  Briefcase,
  User,
  Code2,
  Clock,
} from 'lucide-react';
import { UserCareerProfile } from './heroPreviewData';

interface ProfileSetupViewProps {
  profile: UserCareerProfile;
  onProfileChange: (updated: UserCareerProfile) => void;
  onActivateRadar: () => void;
  skillTypingDraft?: string;
  focusedField?: 'name' | 'skills' | 'role' | 'locations' | 'experience' | 'submit' | null;
  isActivating?: boolean;
  experienceSelected?: boolean;
}

const SETUP_SKILLS = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Python',
  'PostgreSQL',
  'Docker',
  'Tailwind CSS',
  'AWS',
  'Kubernetes',
];
const SETUP_ROLES = [
  'Frontend Engineer',
  'Full Stack Engineer',
  'Backend Engineer',
  'Software Engineer',
  'Platform Engineer',
];
const SETUP_LOCATIONS = ['Bengaluru', 'Pune', 'Hyderabad', 'Remote'];
const SETUP_EXPERIENCE_YEARS = [1, 2, 3, 5];

export const ProfileSetupView: React.FC<ProfileSetupViewProps> = ({
  profile,
  onProfileChange,
  onActivateRadar,
  skillTypingDraft = '',
  focusedField = null,
  isActivating = false,
  experienceSelected = true,
}) => {
  const [manualSkillDraft, setManualSkillDraft] = useState('');

  const displaySkillInput = skillTypingDraft || manualSkillDraft;

  const toggleSkill = (skill: string) => {
    const exists = profile.skills.primary.includes(skill);
    const nextPrimary = exists
      ? profile.skills.primary.filter((s) => s !== skill)
      : [...profile.skills.primary, skill];
    onProfileChange({
      ...profile,
      skills: {
        ...profile.skills,
        primary: nextPrimary,
      },
    });
  };

  const handleManualSkillAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = manualSkillDraft.trim();
    if (!trimmed) return;
    if (!profile.skills.primary.includes(trimmed)) {
      onProfileChange({
        ...profile,
        skills: {
          ...profile.skills,
          primary: [...profile.skills.primary, trimmed],
        },
      });
    }
    setManualSkillDraft('');
  };

  const toggleRole = (role: string) => {
    const exists = profile.preferredRoles.includes(role);
    const nextRoles = exists
      ? profile.preferredRoles.filter((r) => r !== role)
      : [...profile.preferredRoles, role];
    onProfileChange({
      ...profile,
      preferredRoles: nextRoles,
    });
  };

  const toggleLocation = (loc: string) => {
    const exists = profile.preferredLocations.includes(loc);
    const nextLocations = exists
      ? profile.preferredLocations.filter((l) => l !== loc)
      : [...profile.preferredLocations, loc];
    onProfileChange({
      ...profile,
      preferredLocations: nextLocations,
    });
  };

  const selectExperience = (years: number) => {
    onProfileChange({
      ...profile,
      experience: {
        ...profile.experience,
        years,
        level:
          years <= 1
            ? 'Entry-Level'
            : years <= 3
            ? 'Early Career'
            : years <= 5
            ? 'Mid-Level'
            : 'Senior',
      },
    });
  };

  const initialsFromName = (name: string): string => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-3 sm:p-6 bg-[#0c0c0c] text-left">
      <div className="w-full max-w-2xl rounded-xl border border-white/10 bg-[#121212] p-4 sm:p-5 space-y-4">
        {/* Onboarding Header */}
        <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-white/5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-site-blue-300 uppercase tracking-wider">
              <Radar className="size-3 text-site-blue-400" />
              <span>Career Profile Setup</span>
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
              Let&apos;s understand what you&apos;re looking for.
            </h3>
            <p className="text-[11px] sm:text-xs text-muted-foreground">
              Tell Earlynix about your skills, preferred roles and career preferences.
            </p>
          </div>

          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 shrink-0">
            Step 1 of 2
          </span>
        </div>

        {/* Form Body */}
        <div className="space-y-3.5">
          {/* Name + Experience Row */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-7 space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
                <User className="size-3 text-site-blue-400" />
                <span>Your Name</span>
              </label>
              <div
                data-walkthrough-target="profile-name-input"
                className={`rounded-lg px-3 py-2 bg-[#171717] border transition-colors flex items-center justify-between ${
                  focusedField === 'name'
                    ? 'border-site-blue-500/60 ring-1 ring-site-blue-500/25'
                    : 'border-white/10'
                }`}
              >
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      name: e.target.value,
                      initials: initialsFromName(e.target.value),
                    })
                  }
                  placeholder="Enter your name"
                  className="w-full bg-transparent text-xs text-white placeholder:text-muted-foreground/60 outline-none font-medium"
                />
                {focusedField === 'name' && (
                  <span className="w-px h-3.5 bg-site-blue-400 animate-pulse shrink-0 ml-1" />
                )}
              </div>
            </div>

            <div className="sm:col-span-5 space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
                <Clock className="size-3 text-site-blue-400" />
                <span>Experience</span>
              </label>
              <div className="grid grid-cols-4 gap-1">
                {SETUP_EXPERIENCE_YEARS.map((yrs) => {
                  const isActive = experienceSelected && profile.experience.years === yrs;
                  return (
                    <button
                      key={yrs}
                      type="button"
                      data-walkthrough-target={`profile-exp-${yrs}`}
                      onClick={() => selectExperience(yrs)}
                      className={`py-2 px-1.5 rounded-lg text-[10.5px] font-mono border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-site-blue-600/20 text-site-blue-200 border-site-blue-500/45 font-semibold'
                          : 'bg-[#171717] text-muted-foreground border-white/10 hover:text-white'
                      }`}
                    >
                      {yrs === 5 ? '5+ yrs' : `${yrs} yr${yrs === 1 ? '' : 's'}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
              <Code2 className="size-3 text-site-blue-400" />
              <span>Skills & Technologies</span>
            </label>

            <form
              onSubmit={handleManualSkillAdd}
              data-walkthrough-target="profile-skill-input"
              className={`rounded-lg px-2.5 py-1.5 bg-[#171717] border transition-colors flex flex-wrap items-center gap-1.5 min-h-[36px] ${
                focusedField === 'skills'
                  ? 'border-site-blue-500/60 ring-1 ring-site-blue-500/25'
                  : 'border-white/10'
              }`}
            >
              {profile.skills.primary.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-site-blue-950/70 text-site-blue-200 border border-site-blue-500/35 text-[10.5px] font-mono"
                >
                  <Check className="size-2.5 text-site-blue-400" />
                  <span>{skill}</span>
                </span>
              ))}
              <input
                type="text"
                value={displaySkillInput}
                onChange={(e) => setManualSkillDraft(e.target.value)}
                placeholder={
                  profile.skills.primary.length === 0 ? 'Type or select skills...' : 'Add skill...'
                }
                className="flex-1 min-w-[90px] bg-transparent text-[11px] text-white placeholder:text-muted-foreground/60 outline-none"
              />
            </form>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {SETUP_SKILLS.map((skill) => {
                const selected = profile.skills.primary.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    data-walkthrough-target={`profile-skill-chip-${skill}`}
                    onClick={() => toggleSkill(skill)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-mono border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-site-blue-600/20 text-site-blue-200 border-site-blue-500/40'
                        : 'bg-[#171717] text-muted-foreground border-white/5 hover:text-white'
                    }`}
                  >
                    {selected ? `✓ ${skill}` : `+ ${skill}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Preferred Roles + Preferred Locations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
                <Briefcase className="size-3 text-site-blue-400" />
                <span>Preferred Role</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SETUP_ROLES.map((role) => {
                  const selected = profile.preferredRoles.includes(role);
                  return (
                    <button
                      key={role}
                      type="button"
                      data-walkthrough-target={`profile-role-${role}`}
                      onClick={() => toggleRole(role)}
                      className={`px-2.5 py-1 rounded-md text-[10.5px] border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-white/10 text-white border-white/25 font-medium'
                          : 'bg-[#171717] text-muted-foreground border-white/5 hover:text-white'
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
                <MapPin className="size-3 text-site-blue-400" />
                <span>Preferred Locations</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SETUP_LOCATIONS.map((loc) => {
                  const selected = profile.preferredLocations.includes(loc);
                  return (
                    <button
                      key={loc}
                      type="button"
                      data-walkthrough-target={`profile-loc-${loc}`}
                      onClick={() => toggleLocation(loc)}
                      className={`px-2.5 py-1 rounded-md text-[10.5px] border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-emerald-950/50 text-emerald-300 border-emerald-500/35 font-medium'
                          : 'bg-[#171717] text-muted-foreground border-white/5 hover:text-white'
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Primary CTA */}
        <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono text-muted-foreground">
            Used to personalise company discovery &amp; evidence ranking
          </span>

          <button
            type="button"
            data-walkthrough-target="profile-submit-btn"
            onClick={onActivateRadar}
            disabled={isActivating}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              isActivating
                ? 'bg-site-blue-600/80 text-white'
                : 'bg-site-blue-600 hover:bg-site-blue-500 text-white'
            } ${focusedField === 'submit' ? 'ring-2 ring-site-blue-400/50' : ''}`}
          >
            {isActivating ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span>Profile saved · Personalising Radar...</span>
              </>
            ) : (
              <>
                <span>Find My Opportunities</span>
                <ArrowRight className="size-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
