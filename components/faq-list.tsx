"use client";

import { useId, useState } from "react";

export type FaqEntry = { q: string; a: string };

type FaqListProps = {
  items: FaqEntry[];
  className?: string;
};

/**
 * Accordéon minimal : séparateurs horizontaux, + / − à droite, réponse en corps gris.
 * Style proche des FAQ marketing deux colonnes (intro | liste).
 */
export function FaqList({ items, className = "" }: FaqListProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <ul
      className={`border-t border-zinc-200/90 ${className}`}
      role="list"
    >
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `${baseId}-panel-${i}`;
        const questionId = `${baseId}-q-${i}`;

        return (
          <li
            key={`${item.q}-${i}`}
            className="border-b border-zinc-200/90"
          >
            <h3 className="font-heading text-base font-semibold text-zinc-950 sm:text-lg">
              <button
                type="button"
                id={questionId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-zinc-800 sm:py-6 sm:pr-1"
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className="min-w-0 flex-1 leading-snug">{item.q}</span>
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center text-lg font-light leading-none text-zinc-400 tabular-nums sm:h-8 sm:w-8"
                  aria-hidden
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={questionId}
              hidden={!isOpen}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-5 pt-0 text-ds-prose leading-relaxed text-zinc-600 sm:pb-6">
                {item.a}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
