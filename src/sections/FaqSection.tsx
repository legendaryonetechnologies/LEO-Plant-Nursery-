import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/catalogue';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#FAF8F3] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A8583B]">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-2 text-3xl font-medium tracking-tight text-[#1A3124] sm:text-4xl"
          >
            Practical notes on this demo
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#566159]">
            Clear answers about what the fictional nursery showcase includes, how the shortlist
            works, and how local enquiry previews handle your input.
          </p>
        </div>

        <div className="divide-y divide-[#DAD3C5] rounded-2xl border border-[#DAD3C5] bg-[#F7F3EB] lg:col-span-8">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#EFE9DC]/60"
                  >
                    <span className="font-display text-lg font-medium text-[#1A3124]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#A8583B] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 text-sm leading-relaxed text-[#465249]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
