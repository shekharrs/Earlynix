import React, { useState, useEffect } from 'react';
import {
  Send,
  Copy,
  Check,
  Bookmark,
  Users,
  Sparkles,
  RotateCcw,
  Info,
} from 'lucide-react';
import {
  ProfessionalContact,
  SAMPLE_PROFESSIONAL_CONTACTS,
  UserCareerProfile,
  DEFAULT_USER_PROFILE,
} from './heroPreviewData';

interface OutreachEditorViewProps {
  initialContact?: ProfessionalContact;
  profile?: UserCareerProfile;
  externalSaveTick?: number;
  externalEditTick?: number;
  externalCopyTick?: number;
  onNavigateToTracker?: () => void;
  onViewContacts?: () => void;
}

type OutreachTone = 'technical' | 'growth' | 'product';

function buildDraftForContact(
  contact: ProfessionalContact,
  profile: UserCareerProfile,
  tone: OutreachTone
): { subject: string; body: string; hook: string } {
  const firstName = contact.name.split(' ')[0];
  const topSkills = profile.skills.primary.slice(0, 3).join(', ');
  const primaryLocation = profile.preferredLocations[0] ?? 'Bengaluru';

  if (tone === 'technical') {
    return {
      subject: `Following ${contact.company}'s engineering work`,
      hook: `Evidence-backed alignment (${topSkills})`,
      body: `Hi ${firstName},

I came across ${contact.company} while researching engineering teams and noticed the recent technical updates around your platform.

Having built production web interfaces with ${topSkills} and real-time state handling, I wanted to reach out directly and see if my background aligns with what your engineering team is building next.

Would you be open to a brief 10-minute conversation sometime this week?

Best regards,
${profile.name}
${primaryLocation}`,
    };
  }

  if (tone === 'growth') {
    return {
      subject: `Engineering team growth at ${contact.company}`,
      hook: `Team roadmap & ${profile.preferredRoles[0]} alignment`,
      body: `Hi ${firstName},

I have been following ${contact.company}'s recent product and engineering momentum. As your team scales its core architecture, keeping frontend and platform workflows reliable is critical.

With ${profile.experience.years} years of experience in ${topSkills}, I'd welcome the opportunity to share relevant projects and learn where your team is focusing next.

Open to a quick introductory chat later this week?

Best regards,
${profile.name}`,
    };
  }

  return {
    subject: `Developer experience & frontend craft at ${contact.company}`,
    hook: `Product polish & ${topSkills} execution`,
    body: `Hi ${firstName},

Developer-facing products demand interfaces with clarity and low-latency responsiveness. Having shipped production ${topSkills} workflows, I would love to explore how I could contribute to ${contact.company}'s product engineering efforts.

Would you be open to a short chat regarding your upcoming roadmap?

Best regards,
${profile.name}`,
  };
}

export const OutreachEditorView: React.FC<OutreachEditorViewProps> = ({
  initialContact = SAMPLE_PROFESSIONAL_CONTACTS[0],
  profile = DEFAULT_USER_PROFILE,
  externalSaveTick = 0,
  externalEditTick = 0,
  externalCopyTick = 0,
  onNavigateToTracker,
  onViewContacts,
}) => {
  const [selectedContact, setSelectedContact] = useState<ProfessionalContact>(initialContact);
  const [tone, setTone] = useState<OutreachTone>('technical');
  const initialDraft = buildDraftForContact(initialContact, profile, 'technical');
  const [subject, setSubject] = useState<string>(initialDraft.subject);
  const [body, setBody] = useState<string>(initialDraft.body);
  const [copiedSubject, setCopiedSubject] = useState<boolean>(false);
  const [copiedBody, setCopiedBody] = useState<boolean>(false);
  const [copiedFullPitch, setCopiedFullPitch] = useState<boolean>(false);
  const [status, setStatus] = useState<'Draft' | 'Ready to Send' | 'Sent'>('Ready to Send');
  const [savedToast, setSavedToast] = useState<boolean>(false);
  const [regeneratedToast, setRegeneratedToast] = useState<boolean>(false);

  useEffect(() => {
    if (initialContact) {
      setSelectedContact(initialContact);
      const nextDraft = buildDraftForContact(initialContact, profile, tone);
      setSubject(nextDraft.subject);
      setBody(nextDraft.body);
      setStatus('Ready to Send');
    }
  }, [initialContact, profile]);

  useEffect(() => {
    if (externalSaveTick > 0) {
      setStatus('Draft');
      setSavedToast(true);
      const id = setTimeout(() => setSavedToast(false), 2000);
      return () => clearTimeout(id);
    }
  }, [externalSaveTick]);

  useEffect(() => {
    if (externalEditTick > 0) {
      setBody((prev) =>
        prev.includes('Happy to share a short walkthrough')
          ? prev
          : prev.replace(
              'Best regards,',
              'Happy to share a short walkthrough of my recent React and TypeScript work.\n\nBest regards,'
            )
      );
    }
  }, [externalEditTick]);

  useEffect(() => {
    if (externalCopyTick > 0) {
      setCopiedFullPitch(true);
      const id = setTimeout(() => setCopiedFullPitch(false), 1800);
      return () => clearTimeout(id);
    }
  }, [externalCopyTick]);

  const currentHook = buildDraftForContact(selectedContact, profile, tone).hook;

  const handleToneChange = (newTone: OutreachTone) => {
    setTone(newTone);
    const nextDraft = buildDraftForContact(selectedContact, profile, newTone);
    setSubject(nextDraft.subject);
    setBody(nextDraft.body);
  };

  const handleRegenerateDraft = () => {
    const nextDraft = buildDraftForContact(selectedContact, profile, tone);
    setSubject(nextDraft.subject);
    setBody(nextDraft.body);
    setRegeneratedToast(true);
    setTimeout(() => setRegeneratedToast(false), 2000);
  };

  const handleCopySubject = () => {
    navigator.clipboard?.writeText(subject);
    setCopiedSubject(true);
    setTimeout(() => setCopiedSubject(false), 2000);
  };

  const handleCopyBody = () => {
    navigator.clipboard?.writeText(body);
    setCopiedBody(true);
    setTimeout(() => setCopiedBody(false), 2000);
  };

  const handleCopyFullPitch = () => {
    const fullPitch = `Subject: ${subject}\n\n${body}`;
    navigator.clipboard?.writeText(fullPitch);
    setCopiedFullPitch(true);
    setTimeout(() => setCopiedFullPitch(false), 2000);
  };

  const handleSaveDraft = () => {
    setStatus('Draft');
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleMarkAsSent = () => {
    setStatus('Sent');
    if (onNavigateToTracker) {
      setTimeout(() => {
        onNavigateToTracker();
      }, 900);
    }
  };

  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;
  const charCount = body.length;

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* 1. COMPACT CONTACT HEADER */}
      <div className="rounded-xl p-3 bg-[#141414] border border-white/10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`size-8 rounded-lg ${selectedContact.avatarColor} text-white font-bold text-xs flex items-center justify-center shrink-0 border border-white/10`}
          >
            {selectedContact.avatarInitials}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-white text-xs tracking-tight">
                {selectedContact.name}
              </span>
              <span className="text-[10px] text-site-blue-300 font-medium">
                {selectedContact.role}
              </span>
              <span className="text-[10px] text-muted-foreground hidden sm:inline">
                • {selectedContact.company}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono mt-0.5 flex-wrap">
              <span>{selectedContact.publicBusinessEmail}</span>
              <span className="text-white/20">•</span>
              <span className="truncate">{selectedContact.publicProfileLabel}</span>
            </div>
          </div>
        </div>

        {/* Switch Contact & Status Indicator */}
        <div className="flex items-center gap-2 shrink-0">
          {onViewContacts && (
            <button
              type="button"
              onClick={onViewContacts}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#202020] hover:bg-[#282828] text-white text-[10px] font-medium border border-white/10 transition-colors cursor-pointer"
            >
              <Users className="size-3 text-site-blue-400" />
              <span>Switch Contact</span>
            </button>
          )}

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium border bg-[#141414] border-white/10 text-white">
            <span
              className={`size-1.5 rounded-full ${
                status === 'Sent'
                  ? 'bg-emerald-400'
                  : status === 'Ready to Send'
                  ? 'bg-site-blue-400'
                  : 'bg-amber-400'
              }`}
            />
            <span>{status}</span>
          </div>
        </div>
      </div>

      {/* 2. OUTREACH TONE SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#121212] p-2 rounded-lg border border-white/5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-mono text-muted-foreground mr-1">Approach Tone:</span>
          {(['technical', 'growth', 'product'] as OutreachTone[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleToneChange(t)}
              className={`px-3 py-1 rounded-md text-[10px] font-medium capitalize transition-colors cursor-pointer ${
                tone === t
                  ? 'bg-site-blue-600 text-white font-semibold'
                  : 'bg-[#181818] text-muted-foreground hover:text-white border border-white/5'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="text-[10px] text-site-blue-300 font-mono flex items-center gap-1 truncate">
          <Sparkles className="size-2.5 text-site-blue-400 shrink-0" />
          <span className="truncate">Hook: {currentHook}</span>
        </div>
      </div>

      {/* 3. SUBJECT EDITOR */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-mono font-medium text-gray-300">
            Subject Line
          </label>
          <button
            type="button"
            onClick={handleCopySubject}
            className="text-[10px] text-muted-foreground hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            {copiedSubject ? (
              <>
                <Check className="size-3 text-emerald-400" />
                <span className="text-emerald-400">Subject Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3 text-site-blue-400" />
                <span>Copy Subject</span>
              </>
            )}
          </button>
        </div>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Enter outreach subject..."
          className="w-full bg-[#141414] border border-white/10 focus:border-site-blue-500 rounded-lg px-3 py-2 text-white text-xs outline-none font-medium transition-colors"
        />
      </div>

      {/* 4. EMAIL EDITOR */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-mono font-medium text-gray-300">
            Email Body
          </label>
          <div className="flex items-center gap-3">
            <span className="text-[9px] font-mono text-muted-foreground">
              {wordCount} words • {charCount} characters
            </span>
            <button
              type="button"
              onClick={handleCopyBody}
              className="text-[10px] text-muted-foreground hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              {copiedBody ? (
                <>
                  <Check className="size-3 text-emerald-400" />
                  <span className="text-emerald-400">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3 text-site-blue-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
        <textarea
          data-walkthrough-target="outreach-body-input"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={7}
          placeholder="Write your personalized outreach..."
          className="w-full bg-[#141414] border border-white/10 focus:border-site-blue-500 rounded-lg p-3 text-gray-200 text-xs outline-none leading-relaxed font-sans transition-colors resize-none"
        />
      </div>

      {/* 5. SHORT MANUAL SENDING NOTICE */}
      <div className="p-2 rounded-lg bg-[#121212] border border-white/5 flex items-center gap-2 text-[10px] text-muted-foreground leading-normal">
        <Info className="size-3.5 text-site-blue-400 shrink-0" />
        <span>
          Review and edit your message before sending. Earlynix prepares the draft; you remain in control of sending it.
        </span>
      </div>

      {/* 6. CLEAR ACTION HIERARCHY */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRegenerateDraft}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-muted-foreground hover:text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
            title="Reset draft to original tone template"
          >
            <RotateCcw className="size-3" />
            <span>{regeneratedToast ? 'Reset ✓' : 'Regenerate Draft'}</span>
          </button>
          <button
            type="button"
            data-walkthrough-target="outreach-save-btn"
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-muted-foreground hover:text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
          >
            <Bookmark className="size-3 text-site-blue-400" />
            <span>{savedToast ? 'Saved ✓' : 'Save Draft'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            data-walkthrough-target="outreach-copy-btn"
            onClick={handleCopyFullPitch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#222222] hover:bg-[#2c2c2c] text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
          >
            {copiedFullPitch ? (
              <>
                <Check className="size-3 text-emerald-400" />
                <span className="text-emerald-400">Pitch Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3 text-site-blue-400" />
                <span>Copy Full Pitch</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleMarkAsSent}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-white text-[11px] font-medium transition-colors cursor-pointer ${
              status === 'Sent'
                ? 'bg-emerald-600 hover:bg-emerald-500'
                : 'bg-site-blue-600 hover:bg-site-blue-500'
            }`}
          >
            <Send className="size-3" />
            <span>{status === 'Sent' ? 'Marked as Sent ✓' : 'Mark as Sent'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
