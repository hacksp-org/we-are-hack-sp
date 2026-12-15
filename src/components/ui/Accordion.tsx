import { useId, useState } from 'react';

/** Questions and answers; one open at a time. Used by the home and event FAQs. */
export function Accordion({ items, initiallyOpen = 0 }: { items: { question: string; answer: string }[]; initiallyOpen?: number }) {
  const [open, setOpen] = useState(initiallyOpen);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-${i}`;
        return (
          <div key={item.question} className={`rounded-[18px] border ${isOpen ? 'border-red bg-[#1a0b0d]' : 'border-line bg-card'}`}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex min-h-[58px] w-full items-center justify-between gap-3 px-[22px] py-3.5 text-left text-[17px] max-md:min-h-[52px] max-md:px-4 max-md:text-base font-bold text-white"
            >
              {item.question}
              <span aria-hidden="true" className="font-mono text-[22px] text-red">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <p id={panelId} className="px-[22px] pb-[18px] text-base leading-[1.55] text-muted">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
