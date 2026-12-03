import React, { useState, useEffect } from 'react';
import {
  Send,
  Copy,
  Check,
  Bookmark,
  Users,
  Sparkles,
  ExternalLink,
  RotateCcw,
  Info,
} from 'lucide-react';
import { ProfessionalContact, SAMPLE_PROFESSIONAL_CONTACTS } from './heroPreviewData';

interface OutreachEditorViewProps {
  initialContact?: ProfessionalContact;
  onNavigateToTracker?: () => void;
  onViewContacts?: () => void;
}

type OutreachTone = 'technical' | 'growth' | 'product';

const OUTREACH_TEMPLATES: Record<
  OutreachTone,
  { subject: string; body: string; hook: string }
> = {
  technical: {
    subject: 'Interested in the engineering work at KubeScale',
    hook: 'Telemetry monorepo & optimistic WebSocket state',
    body: `Hi Tanya,

I came across KubeScale while researching teams working on cloud telemetry infrastructure, and noticed your recent appointment as Head of Engineering as well as the active development on your new telemetry frontend package (+31 commits this week).

Having built production web interfaces with React 18, TypeScript, and real-time state synchronization, I would love to explore if my technical background aligns with your upcoming console squad.

Would you be open to a brief 5-minute conversation sometime this week?

Best regards,
Shekhar Thakur
Bengaluru, India`,
  },
  growth: {
    subject: 'Founding console engineering squad at KubeScale',
    hook: 'Seed funding momentum & developer tooling',
    body: `Hi Tanya,

Congratulations on KubeScale's $2.8M Seed round led by Surge. As you assemble the founding engineering team for your developer console, maintaining sub-second UI responsiveness is critical.

I recently engineered an interactive developer console with Next.js 14, Tailwind, and WebSockets. I'd welcome the chance to share my work and see if there is potential alignment with your team's expansion.

Open to a brief conversation this Thursday or Friday?

Best regards,
Shekhar Thakur`,
  },
  product: {
    subject: 'Telemetry console UI polish & developer experience',
    hook: 'Console DX & design-to-code precision',
    body: `Hi Tanya,

Observability and developer tools require interfaces with exceptional polish. Having built production TypeScript interfaces with Tailwind and component libraries, I would love to explore how I could contribute to KubeScale's console UI.

Would you be open to a 10-minute chat regarding your engineering roadmap?

Best regards,
Shekhar Thakur`,
  },
};

export const OutreachEditorView: React.FC<OutreachEditorViewProps> = ({
  initialContact = SAMPLE_PROFESSIONAL_CONTACTS[0],
  onNavigateToTracker,
  onViewContacts,
}) => {
  const [selectedContact, setSelectedContact] = useState<ProfessionalContact>(initialContact);
  const [tone, setTone] = useState<OutreachTone>('technical');
  const [subject, setSubject] = useState<string>(OUTREACH_TEMPLATES.technical.subject);
  const [body, setBody] = useState<string>(OUTREACH_TEMPLATES.technical.body);
  const [copiedSubject, setCopiedSubject] = useState<boolean>(false);
  const [copiedBody, setCopiedBody] = useState<boolean>(false);
  const [copiedFullPitch, setCopiedFullPitch] = useState<boolean>(false);
  const [status, setStatus] = useState<'Draft' | 'Ready to Send' | 'Sent'>('Ready to Send');
  const [savedToast, setSavedToast] = useState<boolean>(false);
  const [regeneratedToast, setRegeneratedToast] = useState<boolean>(false);

  useEffect(() => {
    if (initialContact) {
      setSelectedContact(initialContact);
    }
  }, [initialContact]);

  const handleToneChange = (newTone: OutreachTone) => {
    setTone(newTone);
    setSubject(OUTREACH_TEMPLATES[newTone].subject);
    setBody(OUTREACH_TEMPLATES[newTone].body);
  };

  const handleRegenerateDraft = () => {
    setSubject(OUTREACH_TEMPLATES[tone].subject);
    setBody(OUTREACH_TEMPLATES[tone].body);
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

  // Live word and char count
  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;
  const charCount = body.length;

  return (
    <div className="space-y-3 font-sans text-xs text-left">
      {/* 1. COMPACT CONTACT HEADER */}
      <div className="rounded-xl p-3 bg-gradient-to-b from-[#181818] to-[#121212] border border-white/10 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`size-8 rounded-lg ${selectedContact.avatarColor} text-white font-bold text-xs flex items-center justify-center shrink-0 border border-white/10 shadow-xs`}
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
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-mono mt-0.5">
              <span>{selectedContact.publicBusinessEmail}</span>
              <a
                href={selectedContact.publicProfileUrl}
                target="_blank"
                rel="noreferrer"
                className="text-site-blue-400 hover:text-white flex items-center gap-0.5 transition-colors"
                title="View Public Profile"
              >
                <span>Profile</span>
                <ExternalLink className="size-2.5" />
              </a>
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
                  ? 'bg-site-blue-400 animate-pulse'
                  : 'bg-amber-400'
              }`}
            />
            <span>{status}</span>
          </div>
        </div>
      </div>

      {/* 2. OUTREACH TONE SWITCHER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#121212] p-2 rounded-lg border border-white/5">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono text-muted-foreground mr-1">Approach Tone:</span>
          {(['technical', 'growth', 'product'] as OutreachTone[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => handleToneChange(t)}
              className={`px-3 py-1 rounded-md text-[10px] font-medium capitalize transition-all cursor-pointer ${
                tone === t
                  ? 'bg-site-blue-600 text-white font-semibold ring-1 ring-site-blue-400/50 shadow-xs'
                  : 'bg-[#181818] text-muted-foreground hover:text-white border border-white/5'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="text-[10px] text-site-blue-300 font-mono flex items-center gap-1 truncate">
          <Sparkles className="size-2.5 text-site-blue-400 shrink-0" />
          <span className="truncate">Hook: {OUTREACH_TEMPLATES[tone].hook}</span>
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

      {/* 4. EMAIL EDITOR (Spacious, editable, without nested scroll issues) */}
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
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={8}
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
        {/* Left actions: Regenerate & Save Draft */}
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
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1c1c1c] hover:bg-[#252525] text-muted-foreground hover:text-white text-[11px] font-medium border border-white/10 transition-colors cursor-pointer"
          >
            <Bookmark className="size-3 text-site-blue-400" />
            <span>{savedToast ? 'Saved ✓' : 'Save Draft'}</span>
          </button>
        </div>

        {/* Right actions: Copy Full Pitch & Mark as Sent */}
        <div className="flex items-center gap-2">
          <button
            type="button"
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
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-white text-[11px] font-medium transition-all cursor-pointer shadow-md ${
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
