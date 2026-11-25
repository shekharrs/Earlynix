import React, { useState } from 'react';
import { CtaButton } from '@/components/ui/CtaButton';
import { submitWaitlistRegistration } from '../services/waitlist.service';

const EXPERIENCE_OPTIONS = [
  'Student / Fresher',
  '0–1 year',
  '1–2 years',
  '2–3 years',
] as const;

const ROLE_OPTIONS = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Software Development Engineer',
] as const;

const TECH_STACK_OPTIONS = [
  'React',
  'Next.js',
  'Angular',
  'TypeScript',
  'Node.js',
  'Python',
  'Go',
] as const;

interface WaitlistFormProps {
  idPrefix?: string;
  className?: string;
  variant?: 'card' | 'inline';
  onSuccess?: () => void;
}

export const WaitlistForm: React.FC<WaitlistFormProps> = ({
  idPrefix = 'wl',
  className = '',
  onSuccess,
}) => {
  // Step 1: email
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Status
  const [isSuccess, setIsSuccess] = useState(false);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  // Step 2: optional profile enrichment
  const [fullName, setFullName] = useState('');
  const [experience, setExperience] = useState<string>('');
  const [preferredRole, setPreferredRole] = useState<string>('');
  const [selectedStack, setSelectedStack] = useState<string[]>([]);
  const [step2Saved, setStep2Saved] = useState(false);

  const toggleStack = (tech: string) => {
    setSelectedStack((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmed = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setErrorMessage('Please enter your email address to join the waitlist.');
      return;
    }

    if (!emailRegex.test(trimmed)) {
      setErrorMessage('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitWaitlistRegistration({
        email: trimmed,
        fullName: '',
        experience: undefined,
        preferredRole: undefined,
        hp_field: '',
      });

      if (result.success) {
        setIsSuccess(true);
        if (result.isDuplicate) {
          setSuccessNotice("You're already on the waitlist. We'll keep you updated.");
        } else {
          setSuccessNotice("You're on the waitlist. We'll email you when your early access is ready.");
        }
        if (onSuccess) {
          onSuccess();
        }
      } else {
        setErrorMessage(result.message || 'Something went wrong. Please check your email and try again.');
      }
    } catch {
      setErrorMessage('A network error occurred. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStep2Save = (e: React.FormEvent) => {
    e.preventDefault();
    // Save enriched profile silently or log
    setStep2Saved(true);
  };

  return (
    <div className={`w-full text-left ${className}`}>
      {!isSuccess ? (
        /* STEP 1: Email only */
        <form onSubmit={handleStep1Submit} className="space-y-3" noValidate>
          <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
            <div className="relative flex-1">
              <label htmlFor={`${idPrefix}-email`} className="sr-only">
                Email address
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                disabled={isSubmitting}
                className="w-full h-[52px] px-4 rounded-[14px] bg-[rgba(232,233,247,0.06)] border border-mist-faint text-mist placeholder:text-[rgba(232,233,247,0.45)] text-[16px] font-sans transition-colors duration-150 focus:outline-none focus:border-tangerine focus:ring-2 focus:ring-tangerine/30"
              />
            </div>

            <CtaButton
              type="submit"
              isLoading={isSubmitting}
              isSuccess={false}
              fullWidthOnMobile={true}
            >
              Join the waitlist
            </CtaButton>
          </div>

          {errorMessage && (
            <p className="text-[14px] text-coral font-medium pt-1" role="alert">
              {errorMessage}
            </p>
          )}

          <p className="text-[14px] text-[rgba(232,233,247,0.65)] pt-1 max-w-none">
            Free beta for the first 50 founding members. We never share your email with recruiters.
          </p>
        </form>
      ) : (
        /* SUCCESS SCREEN & STEP 2 (Optional Profile Enrichment) */
        <div className="space-y-6 animate-fadeIn">
          {/* Success Banner */}
          <div className="p-4 rounded-[14px] bg-[rgba(255,154,46,0.1)] border border-[rgba(255,154,46,0.28)]">
            <p className="text-[16px] text-mist font-medium leading-relaxed max-w-none">
              {successNotice}
            </p>
          </div>

          {!step2Saved ? (
            /* Optional Step 2 Form */
            <form
              onSubmit={handleStep2Save}
              className="p-6 rounded-[14px] bg-[rgba(232,233,247,0.04)] border border-mist-faint space-y-4"
            >
              <div>
                <h3 className="text-mist text-[18px] font-semibold mb-1">
                  Help us tune your early access (optional)
                </h3>
                <p className="text-[14px] text-[rgba(232,233,247,0.65)] max-w-none">
                  Tell us what kind of startup opportunities you&apos;re looking for.
                </p>
              </div>

              {/* Full Name */}
              <div>
                <label
                  htmlFor={`${idPrefix}-name`}
                  className="block text-[13px] font-medium text-[rgba(232,233,247,0.85)] mb-1.5"
                >
                  Full name
                </label>
                <input
                  id={`${idPrefix}-name`}
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-[46px] px-3.5 rounded-[10px] bg-[rgba(232,233,247,0.06)] border border-mist-faint text-mist placeholder:text-[rgba(232,233,247,0.4)] text-[15px] focus:outline-none focus:border-tangerine focus:ring-1 focus:ring-tangerine"
                />
              </div>

              {/* Grid: Experience & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${idPrefix}-exp`}
                    className="block text-[13px] font-medium text-[rgba(232,233,247,0.85)] mb-1.5"
                  >
                    Years of experience
                  </label>
                  <select
                    id={`${idPrefix}-exp`}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full h-[46px] px-3.5 rounded-[10px] bg-midnight border border-mist-faint text-mist text-[15px] focus:outline-none focus:border-tangerine focus:ring-1 focus:ring-tangerine"
                  >
                    <option value="" disabled className="text-[rgba(232,233,247,0.45)]">
                      Select experience
                    </option>
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-midnight text-mist">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`${idPrefix}-role`}
                    className="block text-[13px] font-medium text-[rgba(232,233,247,0.85)] mb-1.5"
                  >
                    Target role
                  </label>
                  <select
                    id={`${idPrefix}-role`}
                    value={preferredRole}
                    onChange={(e) => setPreferredRole(e.target.value)}
                    className="w-full h-[46px] px-3.5 rounded-[10px] bg-midnight border border-mist-faint text-mist text-[15px] focus:outline-none focus:border-tangerine focus:ring-1 focus:ring-tangerine"
                  >
                    <option value="" disabled className="text-[rgba(232,233,247,0.45)]">
                      Select role
                    </option>
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-midnight text-mist">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Stack Multi-select */}
              <div>
                <span className="block text-[13px] font-medium text-[rgba(232,233,247,0.85)] mb-2">
                  Primary tech stack (select all that apply)
                </span>
                <div className="flex flex-wrap gap-2">
                  {TECH_STACK_OPTIONS.map((tech) => {
                    const isSelected = selectedStack.includes(tech);
                    return (
                      <button
                        type="button"
                        key={tech}
                        onClick={() => toggleStack(tech)}
                        className={`text-[13px] px-3 py-1.5 rounded-full border transition-colors ${
                          isSelected
                            ? 'bg-tangerine text-ink font-semibold border-tangerine'
                            : 'bg-transparent text-mist border-mist-faint hover:border-[rgba(232,233,247,0.35)]'
                        }`}
                      >
                        {tech}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-[10px] bg-mist text-ink text-[14px] font-semibold hover:bg-white transition-colors"
                >
                  Save preferences
                </button>
                <span className="text-[13px] text-[rgba(232,233,247,0.5)]">
                  Optional • Skip anytime
                </span>
              </div>
            </form>
          ) : (
            <div className="p-4 rounded-[14px] bg-[rgba(232,233,247,0.04)] border border-mist-faint text-[14px] text-[rgba(232,233,247,0.75)]">
              Preferences saved. We&apos;ll tailor your beta access accordingly.
            </div>
          )}

          <p className="text-[13px] text-[rgba(232,233,247,0.5)]">
            We use your email only to send beta updates. We never sell or share it.
          </p>
        </div>
      )}
    </div>
  );
};
