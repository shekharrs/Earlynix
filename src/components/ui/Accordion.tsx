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
              'rounded-xl border border-brand-border bg-white transition-all duration-200 overflow-hidden text-left',
              isOpen ? 'border-brand-deep/30 shadow-subtle ring-1 ring-brand-deep/5' : 'hover:border-gray-300'
            )}
          >
            <button
              type="button"
              id={headerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between p-5 text-left font-bold font-heading text-brand-midnight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-tangerine"
            >
              <span className="text-base sm:text-lg pr-4">{item.question}</span>
              <ChevronDown
                className={cn(
                  'h-5 w-5 shrink-0 text-brand-text-muted transition-transform duration-200',
                  isOpen && 'rotate-180 text-brand-tangerine'
                )}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={cn(
                'px-5 pb-5 text-sm sm:text-base text-brand-text-muted leading-relaxed',
                !isOpen && 'hidden'
              )}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
};
