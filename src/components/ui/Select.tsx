import React, { useState, useRef, useEffect, useId } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  placeholderOption?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: { target: { value: string; name?: string } }) => void;
  onValueChange?: (value: string) => void;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      label,
      options,
      error,
      helperText,
      placeholderOption = 'Select an option',
      id,
      value: controlledValue,
      defaultValue,
      onChange,
      onValueChange,
      name,
      disabled,
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id || generatedId;
    const listboxId = `${selectId}-listbox`;

    const [isOpen, setIsOpen] = useState(false);
    const [internalValue, setInternalValue] = useState<string>(
      controlledValue !== undefined
        ? controlledValue
        : (defaultValue as string) || ''
    );
    const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const nativeSelectRef = useRef<HTMLSelectElement | null>(null);

    // Synchronize when controlledValue changes from outside (e.g. form reset or watch)
    useEffect(() => {
      if (controlledValue !== undefined) {
        setInternalValue(controlledValue);
      }
    }, [controlledValue]);

    const currentValue = controlledValue !== undefined ? controlledValue : internalValue;

    // Find the currently selected option object
    const selectedOption = options.find((opt) => opt.value === currentValue);

    // Close on click outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent | TouchEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('touchstart', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('touchstart', handleClickOutside);
      };
    }, [isOpen]);

    // Handle selecting an option
    const handleSelect = (val: string) => {
      if (disabled) return;
      setInternalValue(val);
      setIsOpen(false);

      // Trigger synthetic change on hidden native select for React Hook Form / native form listeners
      if (nativeSelectRef.current) {
        const nativeSetter = Object.getOwnPropertyDescriptor(
          window.HTMLSelectElement.prototype,
          'value'
        )?.set;
        nativeSetter?.call(nativeSelectRef.current, val);
        nativeSelectRef.current.dispatchEvent(new Event('change', { bubbles: true }));
      }

      onChange?.({ target: { value: val, name } });
      onValueChange?.(val);
      triggerRef.current?.focus();
    };

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      if (!isOpen) {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
          e.preventDefault();
          setIsOpen(true);
          const currentIndex = options.findIndex((opt) => opt.value === currentValue);
          setHighlightedIndex(currentIndex >= 0 ? currentIndex : 0);
        }
        return;
      }

      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          setHighlightedIndex((prev) => (prev < options.length - 1 ? prev + 1 : 0));
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : options.length - 1));
          break;
        }
        case 'Enter':
        case ' ': {
          e.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < options.length) {
            handleSelect(options[highlightedIndex].value);
          }
          break;
        }
        case 'Escape': {
          e.preventDefault();
          setIsOpen(false);
          triggerRef.current?.focus();
          break;
        }
        case 'Tab': {
          setIsOpen(false);
          break;
        }
      }
    };

    // Merge forwarded ref with nativeSelectRef
    const setRefs = (element: HTMLSelectElement | null) => {
      nativeSelectRef.current = element;
      if (typeof ref === 'function') {
        ref(element);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLSelectElement | null>).current = element;
      }
    };

    return (
      <div ref={containerRef} className="w-full text-left relative">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-xs font-semibold text-brand-midnight mb-1 sm:mb-1.5"
            onClick={() => triggerRef.current?.focus()}
          >
            {label}
            {required && <span className="text-brand-tangerine ml-1">*</span>}
          </label>
        )}

        {/* Hidden native select to preserve form submission, a11y, and react-hook-form refs */}
        <select
          id={selectId}
          ref={setRefs}
          name={name}
          value={currentValue}
          tabIndex={-1}
          aria-hidden="true"
          required={required}
          disabled={disabled}
          className="sr-only pointer-events-none absolute h-0 w-0 opacity-0 overflow-hidden"
          onChange={(e) => {
            setInternalValue(e.target.value);
            onChange?.({ target: { value: e.target.value, name } });
          }}
          {...props}
        >
          {placeholderOption && <option value="">{placeholderOption}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Custom SaaS Trigger Button */}
        <div className="relative">
          <button
            type="button"
            ref={triggerRef}
            onClick={() => !disabled && setIsOpen((prev) => !prev)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={listboxId}
            aria-label={label || placeholderOption}
            className={cn(
              'w-full flex items-center justify-between px-3 sm:px-3.5 py-2 sm:py-2.5 text-sm rounded-lg bg-white border transition-all duration-150 text-left outline-none',
              isOpen
                ? 'border-brand-tangerine ring-2 ring-brand-tangerine/20'
                : 'border-brand-border hover:border-gray-300 focus:border-brand-tangerine focus:ring-2 focus:ring-brand-tangerine/20',
              disabled && 'bg-gray-50 text-gray-400 cursor-not-allowed border-brand-border',
              error && 'border-brand-error focus:ring-brand-error/20 focus:border-brand-error',
              className
            )}
          >
            <span
              className={cn(
                'truncate',
                selectedOption
                  ? 'text-brand-midnight font-medium'
                  : 'text-brand-text-muted font-normal'
              )}
            >
              {selectedOption ? selectedOption.label : placeholderOption}
            </span>
            <ChevronDown
              className={cn(
                'h-4 w-4 ml-2 shrink-0 text-brand-text-muted transition-transform duration-200',
                isOpen && 'rotate-180 text-brand-tangerine'
              )}
              aria-hidden="true"
            />
          </button>

          {/* Custom SaaS Floating Popover Menu */}
          {isOpen && (
            <div
              id={listboxId}
              role="listbox"
              tabIndex={-1}
              className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-xl border border-brand-border shadow-popover p-1.5 max-h-60 overflow-y-auto outline-none animate-in fade-in zoom-in-95 duration-100"
            >
              {placeholderOption && (
                <div
                  role="option"
                  aria-selected={!currentValue}
                  onClick={() => handleSelect('')}
                  className={cn(
                    'px-3 py-2 text-xs rounded-lg cursor-pointer transition-colors flex items-center justify-between mb-1 border-b border-brand-border-light font-medium',
                    !currentValue
                      ? 'bg-brand-ivory text-brand-midnight'
                      : 'text-brand-text-muted hover:bg-brand-ivory hover:text-brand-midnight'
                  )}
                >
                  <span>{placeholderOption}</span>
                  {!currentValue && (
                    <Check className="h-3.5 w-3.5 text-brand-text-muted shrink-0" />
                  )}
                </div>
              )}

              {options.map((opt, index) => {
                const isSelected = opt.value === currentValue;
                const isHighlighted = index === highlightedIndex;

                return (
                  <div
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    onClick={() => handleSelect(opt.value)}
                    className={cn(
                      'px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors flex items-center justify-between',
                      isSelected
                        ? 'bg-[#FDF2EC] text-[#F47A38] font-semibold'
                        : isHighlighted
                        ? 'bg-brand-ivory text-brand-midnight font-medium'
                        : 'text-brand-midnight hover:bg-[#FDF2EC] hover:text-[#F47A38]'
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <Check className="h-4 w-4 text-[#F47A38] shrink-0 ml-2" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {error && (
          <p
            id={`${selectId}-error`}
            className="mt-1.5 text-xs text-brand-error font-medium"
            role="alert"
          >
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-xs text-brand-text-muted">{helperText}</p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';
