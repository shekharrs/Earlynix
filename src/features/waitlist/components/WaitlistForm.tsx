import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  waitlistSchema,
  WaitlistInput,
  experienceOptions,
  roleOptions,
} from '../schemas/waitlist.schema';
import { submitWaitlistRegistration } from '../services/waitlist.service';
import { WaitlistSuccess } from './WaitlistSuccess';
import { dispatchWaitlistJoined } from './WaitlistNotificationPopup';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { ArrowRight, AlertCircle, Lock, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WaitlistFormProps {
  className?: string;
  variant?: 'inline' | 'card';
  initialEmail?: string;
  autoFocusEmail?: boolean;
  onSuccess?: () => void;
  onClose?: () => void;
}

const EMAIL_CHECK_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const WaitlistForm: React.FC<WaitlistFormProps> = ({
  className,
  variant = 'card',
  initialEmail,
  autoFocusEmail = false,
  onSuccess,
  onClose,
}) => {
  const [submissionState, setSubmissionState] = useState<{
    isSubmitted: boolean;
    isDuplicate: boolean;
    message: string;
    submittedEmail?: string;
    submittedName?: string;
    submittedExperience?: string;
    submittedRole?: string;
  }>({
    isSubmitted: false,
    isDuplicate: false,
    message: '',
  });

  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
    defaultValues: {
      email: initialEmail || '',
      fullName: '',
      experience: undefined,
      preferredRole: undefined,
      hp_field: '',
    },
  });

  useEffect(() => {
    if (initialEmail) {
      setValue('email', initialEmail, { shouldValidate: true });
    }
  }, [initialEmail, setValue]);

  const currentEmail = watch('email');
  const currentExperience = watch('experience');
  const currentPreferredRole = watch('preferredRole');
  const isEmailValid = EMAIL_CHECK_REGEX.test((currentEmail || '').trim());

  const onSubmit = async (data: WaitlistInput) => {
    setServerError(null);
    try {
      const result = await submitWaitlistRegistration(data);

      if (result.success) {
        const submittedDetail = {
          email: result.registeredEmail || data.email,
          fullName: data.fullName?.trim() || undefined,
          experience: data.experience || undefined,
          preferredRole: data.preferredRole || undefined,
          isDuplicate: !!result.isDuplicate,
        };

        setSubmissionState({
          isSubmitted: true,
          isDuplicate: submittedDetail.isDuplicate,
          message: result.message,
          submittedEmail: submittedDetail.email,
          submittedName: submittedDetail.fullName,
          submittedExperience: submittedDetail.experience,
          submittedRole: submittedDetail.preferredRole,
        });

        dispatchWaitlistJoined(submittedDetail);
        reset();
        if (onSuccess) {
          onSuccess();
        }
      } else {
        setServerError(result.message);
      }
    } catch {
      setServerError(
        'An unexpected error occurred while submitting your registration. Please try again.'
      );
    }
  };

  const handleResetForm = () => {
    setSubmissionState({
      isSubmitted: false,
      isDuplicate: false,
      message: '',
    });
    setServerError(null);
  };

  if (submissionState.isSubmitted) {
    return (
      <WaitlistSuccess
        email={submissionState.submittedEmail}
        fullName={submissionState.submittedName}
        experience={submissionState.submittedExperience}
        preferredRole={submissionState.submittedRole}
        isDuplicate={submissionState.isDuplicate}
        message={submissionState.message}
        onReset={handleResetForm}
        onClose={onClose}
      />
    );
  }

  const roleSelectOptions = roleOptions.map((opt) => ({
    value: opt,
    label: opt,
  }));

  return (
    <div
      className={cn(
        variant === 'card' &&
          'bg-[#121212] text-foreground rounded-2xl border border-white/[0.1] p-5 sm:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-left',
        className
      )}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left" noValidate>
        {/* Honeypot field - visually hidden to trap bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="hp_field">Leave this field empty</label>
          <input
            id="hp_field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('hp_field')}
          />
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-xl bg-red-950/50 border border-red-500/30 p-3.5 flex items-start gap-2.5 text-xs text-red-300"
          >
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Email & Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="relative">
            <Input
              label="Email Address"
              type="email"
              required
              autoFocus={autoFocusEmail}
              placeholder="you@domain.com"
              autoComplete="email"
              error={errors.email?.message}
              className={cn(
                'bg-[#17171a] border-white/[0.1] hover:border-white/[0.2] focus:border-white/45 focus:ring-white/10',
                isEmailValid && 'pr-9 border-emerald-500/40'
              )}
              {...register('email')}
            />
            {isEmailValid && !errors.email && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-[31px] sm:top-[34px] size-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center"
              >
                <Check className="size-2.5 stroke-[3]" />
              </span>
            )}
          </div>

          <div className="space-y-1 sm:space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="waitlist-full-name" className="block text-xs font-[510] text-foreground">
                Full Name
              </label>
              <span className="text-[10.5px] text-zinc-500">Optional</span>
            </div>
            <Input
              id="waitlist-full-name"
              type="text"
              placeholder="Alex Sharma"
              autoComplete="name"
              error={errors.fullName?.message}
              className="bg-[#17171a] border-white/[0.1] hover:border-white/[0.2] focus:border-white/45 focus:ring-white/10"
              {...register('fullName')}
            />
          </div>
        </div>

        {/* Experience Level: 1-Click Inclusive Pills (All Levels) */}
        <div className="space-y-2 text-left">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-xs font-[510] text-foreground">
              Experience Level
            </span>
            <span className="text-[10.5px] text-zinc-500">Optional · All levels welcome</span>
          </div>

          <div
            role="group"
            aria-label="Experience Level"
            className="flex flex-wrap gap-1.5"
          >
            {experienceOptions.map((opt) => {
              const isSelected = currentExperience === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setValue('experience', isSelected ? undefined : opt, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                  className={cn(
                    'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11.5px] sm:text-xs font-medium transition-all duration-150 border cursor-pointer',
                    isSelected
                      ? 'bg-white text-black border-white shadow-xs font-[560]'
                      : 'bg-[#17171a] text-zinc-300 border-white/[0.1] hover:border-white/[0.24] hover:text-white hover:bg-[#1e1e22]'
                  )}
                >
                  {isSelected && <Check className="size-3 stroke-[2.6] shrink-0" aria-hidden="true" />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {errors.experience?.message && (
            <p className="text-xs text-destructive font-medium" role="alert">
              {errors.experience.message}
            </p>
          )}
        </div>

        {/* Preferred Role */}
        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="block text-xs font-[510] text-foreground">
              Primary Role
            </span>
            <span className="text-[10.5px] text-zinc-500">Optional</span>
          </div>
          <Select
            aria-label="Primary Role"
            placeholderOption="Select your primary role"
            options={roleSelectOptions}
            error={errors.preferredRole?.message}
            value={currentPreferredRole || ''}
            onValueChange={(val) =>
              setValue('preferredRole', (val || undefined) as WaitlistInput['preferredRole'], {
                shouldValidate: true,
                shouldDirty: true,
              })
            }
            className="bg-[#17171a] border-white/[0.1] hover:border-white/[0.2] focus:border-white/45 focus:ring-white/10"
            {...register('preferredRole')}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-1.5">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            className="w-full h-11 text-sm font-[560] group shadow-[0_1px_2px_rgba(0,0,0,0.4),0_0_24px_rgba(255,255,255,0.12)] hover:shadow-[0_4px_28px_rgba(255,255,255,0.2)]"
          >
            <span>{isSubmitting ? 'Reserving your spot...' : 'Join the First 50'}</span>
            {!isSubmitting && (
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            )}
          </Button>
        </div>

        {/* Privacy Note */}
        <div className="pt-0.5 text-center">
          <p className="text-[11.5px] text-zinc-500 inline-flex items-center justify-center gap-1.5">
            <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Early access updates only. We never share or sell your data.</span>
          </p>
        </div>
      </form>
    </div>
  );
};
