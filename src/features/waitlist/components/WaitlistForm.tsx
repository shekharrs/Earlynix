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
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { ArrowRight, AlertCircle, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WaitlistFormProps {
  className?: string;
  variant?: 'inline' | 'card';
  initialEmail?: string;
  onSuccess?: () => void;
}

export const WaitlistForm: React.FC<WaitlistFormProps> = ({
  className,
  variant = 'card',
  initialEmail,
  onSuccess,
}) => {
  const [submissionState, setSubmissionState] = useState<{
    isSubmitted: boolean;
    isDuplicate: boolean;
    message: string;
    submittedEmail?: string;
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

  const currentExperience = watch('experience');
  const currentPreferredRole = watch('preferredRole');

  const onSubmit = async (data: WaitlistInput) => {
    setServerError(null);
    try {
      const result = await submitWaitlistRegistration(data);

      if (result.success) {
        setSubmissionState({
          isSubmitted: true,
          isDuplicate: !!result.isDuplicate,
          message: result.message,
          submittedEmail: result.registeredEmail,
        });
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
        isDuplicate={submissionState.isDuplicate}
        message={submissionState.message}
        onReset={handleResetForm}
      />
    );
  }

  const expSelectOptions = experienceOptions.map((opt) => ({
    value: opt,
    label: opt,
  }));

  const roleSelectOptions = roleOptions.map((opt) => ({
    value: opt,
    label: opt,
  }));

  return (
    <div
      className={cn(
        variant === 'card' &&
        'bg-white rounded-2xl border border-brand-border p-5 sm:p-8 shadow-card text-left',
        className
      )}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4 text-left" noValidate>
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
            className="rounded-lg bg-red-50 border border-brand-error/20 p-3.5 flex items-start gap-2.5 text-xs text-brand-error"
          >
            <AlertCircle className="h-4 w-4 text-brand-error shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Required Email */}
        <Input
          label="Email Address"
          type="email"
          required
          placeholder="you@domain.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        {/* Optional Full Name */}
        <Input
          label="Full Name (optional)"
          type="text"
          placeholder="e.g. Alex Sharma"
          autoComplete="name"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        {/* Optional Experience & Role Grid - Single column on mobile (< 640px) to prevent cramped labels, 2 columns on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <Select
            label="Experience (optional)"
            placeholderOption="Select experience"
            options={expSelectOptions}
            error={errors.experience?.message}
            value={currentExperience || ''}
            onValueChange={(val) =>
              setValue('experience', (val || undefined) as any, { shouldValidate: true })
            }
            {...register('experience')}
          />

          <Select
            label="Preferred Role (optional)"
            placeholderOption="Select role"
            options={roleSelectOptions}
            error={errors.preferredRole?.message}
            value={currentPreferredRole || ''}
            onValueChange={(val) =>
              setValue('preferredRole', (val || undefined) as any, { shouldValidate: true })
            }
            {...register('preferredRole')}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            className="w-full text-base font-semibold group shadow-sm"
          >
            <span>Join the Founding Waitlist</span>
            {!isSubmitting && (
              <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
            )}
          </Button>
        </div>

        {/* Privacy Note */}
        <div className="pt-2 text-center">
          <p className="text-xs text-brand-text-muted leading-relaxed [text-wrap:balance] max-w-sm mx-auto">
            <Shield className="inline-block h-3.5 w-3.5 text-brand-text-muted mr-1.5 -mt-0.5 align-middle shrink-0" />
            <span>By joining, you agree to receive beta updates.</span>{' '}
            <span className="inline-block">We won&apos;t sell your personal information.</span>
          </p>
        </div>
      </form>
    </div>
  );
};
