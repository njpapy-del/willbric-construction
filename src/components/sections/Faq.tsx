"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

type FaqItem = { question: string; answer: string };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      {items.map((item, i) => (
        <Reveal key={item.question} delay={i * 0.05} className="overflow-hidden rounded-xl border border-navy-900/8 bg-white">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
          >
            <span className="text-sm font-semibold text-navy-950 sm:text-base">{item.question}</span>
            <ChevronDown
              size={18}
              className={`shrink-0 text-gold-600 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}
            />
          </button>
          <div
            className="grid transition-all duration-300"
            style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
          >
            <div className="overflow-hidden">
              <p className="px-6 pb-5 text-sm leading-relaxed text-navy-700/80">{item.answer}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
