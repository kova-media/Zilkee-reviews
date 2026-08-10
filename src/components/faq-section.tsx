"use client";

import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProvenanceBadge } from "@/components/provenance";
import { faqCategories, faqCopy } from "@content/faq";
import type { FaqItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type CategoryId = (typeof faqCategories)[number]["id"];

export function FaqSection({
  items,
  className,
  showCategories = true,
}: {
  items: FaqItem[];
  className?: string;
  showCategories?: boolean;
}) {
  const [category, setCategory] = React.useState<CategoryId>("all");

  const visible = React.useMemo(
    () =>
      category === "all"
        ? items
        : items.filter((item) => item.category === category),
    [items, category],
  );

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      {showCategories ? (
        <div className="fade-x no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:overflow-visible sm:px-0">
          <div
            role="group"
            aria-label={faqCopy.filterGroupLabel}
            className="flex w-max items-center justify-center gap-2 sm:w-auto sm:flex-wrap"
          >
            {faqCategories.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setCategory(option.id)}
                aria-pressed={category === option.id}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  category === option.id
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-canvas text-body hover:border-line-strong hover:text-ink",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <Accordion type="single" collapsible className="border-t border-line">
        {visible.map((item) => (
          <AccordionItem key={item.id} value={item.id}>
            <AccordionTrigger>
              <span className="flex flex-wrap items-center gap-2.5">
                {item.question}
                <ProvenanceBadge provenance={item.provenance} />
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <p>{item.answer}</p>

              {item.bullets?.length ? (
                <ul className="mt-4 flex flex-col gap-2">
                  {item.bullets.map((bullet, index) => (
                    <li key={index} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {item.footnote ? (
                <p className="mt-4 border-l-2 border-line pl-4 text-sm text-muted">
                  {item.footnote}
                </p>
              ) : null}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
