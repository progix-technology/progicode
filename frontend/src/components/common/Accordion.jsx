import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const AccordionItem = ({ title, children, defaultOpen = false, className = '' }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`border border-progix-navy/10 rounded-xl overflow-hidden ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left focus:outline-none focus:ring-2 focus:ring-progix-purple focus:ring-inset"
        aria-expanded={isOpen}
      >
        <span className="text-body font-medium text-progix-navy">{title}</span>
        <ChevronDown
          className={`
            w-5 h-5 text-progix-muted flex-shrink-0 transition-transform duration-300
            ${isOpen ? 'rotate-180' : ''}
          `}
          aria-hidden="true"
        />
      </button>
      <div
        className={`
          overflow-hidden transition-all duration-300 ease-out
          ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
        aria-hidden={!isOpen}
      >
        <div className="px-6 pb-6 text-progix-body border-t border-progix-navy/10">
          {children}
        </div>
      </div>
    </div>
  );
};

const Accordion = ({ items, className = '', allowMultiple = false }) => {
  const [openItems, setOpenItems] = useState(
    items
      .map((item, index) => (item.defaultOpen ? index : -1))
      .filter(index => index !== -1)
  );

  const toggleItem = (index) => {
    setOpenItems(prev => {
      if (allowMultiple) {
        if (prev.includes(index)) {
          return prev.filter(i => i !== index);
        }
        return [...prev, index];
      }
      return prev.includes(index) ? [] : [index];
    });
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          defaultOpen={openItems.includes(index)}
          onToggle={() => toggleItem(index)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

Accordion.Item = AccordionItem;

export default Accordion;