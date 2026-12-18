"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { FAQItem } from "@/types/schema";

interface FaqAccordionProps {
  faqs: FAQItem[];
}

/** Acordeón real, no texto siempre expandido. */
export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="card-halo divide-y divide-border overflow-hidden">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={i} className="px-5">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-medium text-ink">{faq.question}</span>
              <Plus className={`h-4 w-4 shrink-0 text-primary transition-transform ${open ? "rotate-45" : ""}`} aria-hidden="true" />
            </button>
            {open && <p className="pb-4 text-sm text-muted-foreground">{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
