import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../content/siteContent';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#FFFDF9] border border-[#E3EAE5] rounded-2xl divide-y divide-[#E3EAE5]">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={`faq-btn-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => toggle(item.id)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150 hover:bg-[#F2F7F4] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#059669]"
              >
                <span className="text-base font-semibold text-[#166534] leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#059669] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              role="region"
              aria-labelledby={`faq-btn-${item.id}`}
              hidden={!isOpen}
              className="px-6 pb-5 pt-0.5 text-[15px] leading-relaxed text-[#2A332E]"
            >
              <p className="max-w-3xl">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
