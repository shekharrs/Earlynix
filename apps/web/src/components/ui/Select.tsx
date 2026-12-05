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
    const [openUpward, setOpenUpward] = useState(false);
    const [menuMaxHeight, setMenuMaxHeight] = useState<number>(240);
    const [internalValue, setInternalValue] = useState<string>(
      controlledValue !== undefined
        ? controlledValue
        : (defaultValue as string) || ''
    );
    const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const nativeSelectRef = useRef<HTMLSelectElement | null>(null);

    useEffect(() => {
      if (controlledValue !== undefined) {
        setInternalValue(controlledValue);
      }
    }, [controlledValue]);

    useEffect(() => {
      if (!isOpen || !containerRef.current) return;

      const updatePlacement = () => {
        const containerEl = containerRef.current;
        if (!containerEl) return;

        // Find nearest clipping/scroll container (such as WaitlistModal card)
        let scrollParent: HTMLElement | null = containerEl.parentElement;
        while (scrollParent) {
          const style = window.getComputedStyle(scrollParent);
          if (
            style.overflowY === 'auto' ||
            style.overflowY === 'scroll' ||
            style.overflowY === 'hidden'
          ) {
            break;
          }
          scrollParent = scrollParent.parentElement;
        }

        const triggerRect = (triggerRef.current ?? containerEl).getBoundingClientRect();
        const boundsTop = scrollParent
          ? Math.max(8, scrollParent.getBoundingClientRect().top + 8)
          : 8;
        const boundsBottom = scrollParent
          ? Math.min(window.innerHeight - 8, scrollParent.getBoundingClientRect().bottom - 8)
          : window.innerHeight - 8;

        const spaceBelow = boundsBottom - triggerRect.bottom;
        const spaceAbove = triggerRect.top - boundsTop;
        const shouldOpenUpward = spaceBelow < 220 && spaceAbove > spaceBelow;
        const available = (shouldOpenUpward ? spaceAbove : spaceBelow) - 10;

        setOpenUpward(shouldOpenUpward);
        setMenuMaxHeight(Math.max(120, Math.min(240, Math.floor(available))));
      };

      updatePlacement();
      window.addEventListener('resize', updatePlacement);
      return () => window.removeEventListener('resize', updatePlacement);
    }, [isOpen]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isOpen]);

    const currentValue = controlledValue !== undefined ? controlledValue : internalValue;
    const selectedOption = options.find((opt) => opt.value === currentValue);

    const handleSelect = (val: string) => {
      setInternalValue(val);
      setIsOpen(false);
      onValueChange?.(val);
      onChange?.({ target: { value: val, name } });
      if (nativeSelectRef.current) {
        nativeSelectRef.current.value = val;
        const event = new Event('change', { bubbles: true });
        nativeSelectRef.current.dispatchEvent(event);
      }
      triggerRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (disabled) return;
      switch (e.key) {
        case 'Enter':
        case ' ': {
          e.preventDefault();
          if (isOpen && highlightedIndex >= 0 && highlightedIndex < options.length) {
            handleSelect(options[highlightedIndex].value);
          } else {
            setIsOpen((prev) => !prev);
          }
          break;
        }
        case 'ArrowDown': {
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
            setHighlightedIndex(0);
          } else {
            setHighlightedIndex((prev) =>
              prev < options.length - 1 ? prev + 1 : 0
            );
          }
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
            setHighlightedIndex(options.length - 1);
          } else {
            setHighlightedIndex((prev) =>
              prev > 0 ? prev - 1 : options.length - 1
            );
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
            className="block text-xs font-[510] text-foreground mb-1 sm:mb-1.5"
            onClick={() => triggerRef.current?.focus()}
          >
            {label}
            {required && <span className="text-site-blue-400 ml-1">*</span>}
          </label>
        )}

        {/* Hidden native select */}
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

        {/* Custom Trigger */}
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
              'w-full min-h-[44px] sm:min-h-[40px] flex items-center justify-between px-3.5 py-2.5 sm:py-2 text-base sm:text-sm rounded-xl bg-[#141414] border transition-all duration-150 text-left outline-none',
              isOpen
                ? 'border-site-blue-500 ring-2 ring-site-blue-500/20'
                : 'border-border hover:border-white/20 focus:border-site-blue-500 focus:ring-2 focus:ring-site-blue-500/20',
              disabled && 'bg-secondary text-muted-foreground cursor-not-allowed border-border',
              error && 'border-destructive focus:ring-destructive/20 focus:border-destructive',
              className
            )}
          >
            <span
              className={cn(
                'truncate',
                selectedOption
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground font-normal'
              )}
            >
              {selectedOption ? selectedOption.label : placeholderOption}
            </span>
            <ChevronDown
              className={cn(
                'size-4 ml-2 shrink-0 text-muted-foreground transition-transform duration-200',
                isOpen && 'rotate-180 text-site-blue-400'
              )}
              aria-hidden="true"
            />
          </button>

          {/* Floating Dropdown Popover */}
          {isOpen && (
            <div
              id={listboxId}
              role="listbox"
              tabIndex={-1}
              style={{ maxHeight: `${menuMaxHeight}px` }}
              className={cn(
                'absolute left-0 right-0 z-50 bg-card rounded-xl border border-border shadow-popover p-1.5 overflow-y-auto outline-none animate-fadeIn',
                openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
              )}
            >
              {placeholderOption && (
                <div
                  role="option"
                  aria-selected={!currentValue}
                  onClick={() => handleSelect('')}
                  className={cn(
                    'min-h-[38px] px-3 py-2 text-xs rounded-lg cursor-pointer transition-colors flex items-center justify-between mb-1 border-b border-border/60 font-medium',
                    !currentValue
                      ? 'bg-secondary text-foreground'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  )}
                >
                  <span>{placeholderOption}</span>
                  {!currentValue && (
                    <Check className="size-3.5 text-muted-foreground shrink-0" />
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
                      'min-h-[38px] px-3 py-2 text-[13px] sm:text-sm rounded-lg cursor-pointer transition-colors flex items-center justify-between',
                      isSelected
                        ? 'bg-site-blue-950/60 text-site-blue-300 font-semibold'
                        : isHighlighted
                        ? 'bg-secondary text-foreground font-medium'
                        : 'text-foreground/90 hover:bg-secondary hover:text-foreground'
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <Check className="size-4 text-site-blue-400 shrink-0 ml-2" />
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
            className="mt-1.5 text-xs text-destructive font-medium"
            role="alert"
          >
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

Select.displayName = 'Select';
