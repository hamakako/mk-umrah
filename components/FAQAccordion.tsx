"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQContent } from "@/components/types";

export function FAQAccordion({ items }: { items: FAQContent[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <section key={item.question} className="mk-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="focus-ring flex w-full items-center justify-between gap-4 p-5 text-right"
              aria-expanded={isOpen}
            >
              <span className="text-lg font-black text-brand-navy">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-navy transition ${isOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {isOpen ? <p className="border-t border-brand-navy/10 px-5 pb-5 pt-4 leading-8 text-brand-ink/75">{item.answer}</p> : null}
          </section>
        );
      })}
    </div>
  );
}
