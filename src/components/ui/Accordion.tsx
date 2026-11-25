import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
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
    <div className={cn('divide-y divide-gray-200 border-y border-gray-200', className)}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.id);
        const headerId = `faq-head-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className="py-4 text-left transition-colors">
            <button
              type="button"
              id={headerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="w-full flex items-center justify-between text-left font-sans font-medium text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded py-1"
            >
              <span className="text-base sm:text-lg pr-6 text-gray-900">{item.question}</span>
              <span className="shrink-0 text-gray-400 hover:text-gray-900 transition-colors">
                {isOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Plus className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className={cn(
                'pt-3 pb-2 text-sm sm:text-base text-gray-600 leading-relaxed font-sans pr-8',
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
