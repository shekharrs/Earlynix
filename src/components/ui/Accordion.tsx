import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string | React.ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  className?: string;
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  className,
  allowMultiple = false,
}) => {
  const [openItems, setOpenItems] = useState<string[]>([items[0]?.id || '']);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenItems((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={cn('space-y-3.5', className)}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.id);
        const headerId = `faq-head-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              'rounded-2xl border bg-white transition-all duration-200 overflow-hidden text-left',
              isOpen
                ? 'border-[#F47A38]/40 shadow-card ring-1 ring-[#F47A38]/10'
                : 'border-brand-border hover:border-gray-300'
            )}
          >
            <button
              type="button"
              id={headerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between p-4 sm:p-6 text-left font-bold font-heading text-brand-midnight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine group"
            >
              <span className={cn('text-base sm:text-lg pr-4 transition-colors', isOpen && 'text-brand-midnight')}>
                {item.question}
              </span>
              <div
                className={cn(
                  'h-8 w-8 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                  isOpen
                    ? 'bg-[#FDF2EC] text-[#F47A38]'
                    : 'bg-brand-ivory text-brand-text-muted group-hover:text-brand-midnight'
                )}
              >
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </div>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className={cn(
                'px-5 sm:px-6 pb-6 pt-0 text-sm text-brand-text-muted leading-relaxed font-sans border-t border-brand-border-light/60 transition-all duration-200',
                isOpen ? 'block' : 'hidden'
              )}
            >
              <div className="pt-3">{item.answer}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
