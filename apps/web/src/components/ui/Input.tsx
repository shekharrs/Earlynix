import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="w-full text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-[510] text-foreground mb-1 sm:mb-1.5"
          >
            {label}
            {props.required && <span className="text-site-blue-400 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          <input
            id={inputId}
            ref={ref}
            className={cn(
              'w-full min-h-[44px] sm:min-h-[40px] px-3.5 py-2.5 sm:py-2 text-base sm:text-sm rounded-xl bg-[#141414] border border-border text-foreground placeholder:text-muted-foreground transition-colors duration-150',
              'focus:outline-none focus:ring-2 focus:ring-site-blue-500/30 focus:border-site-blue-500',
              'disabled:bg-secondary disabled:text-muted-foreground disabled:cursor-not-allowed',
              error && 'border-destructive focus:ring-destructive/20 focus:border-destructive',
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-xs text-destructive font-medium" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-xs text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
