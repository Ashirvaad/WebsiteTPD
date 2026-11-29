"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { PricingCategory } from "@/types";
import { cn } from "@/lib/utils";
import { PricingCard } from "./PricingCard";

/** Accessible tabs (arrow keys, Home/End) for pricing categories. */
export function PricingTabs({ categories }: { categories: PricingCategory[] }) {
  const [active, setActive] = useState(0);
  const [variantIndex, setVariant] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const focusTab = (i: number) => {
    const n = (i + categories.length) % categories.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const current = categories[active]!;
  const variant = current.variants?.[variantIndex] ?? current.variants?.[0];
  const packages = variant ? variant.packages : current.packages;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Pricing categories"
        className="flex gap-2 overflow-x-auto pb-2"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") focusTab(active + 1);
          else if (e.key === "ArrowLeft") focusTab(active - 1);
          else if (e.key === "Home") focusTab(0);
          else if (e.key === "End") focusTab(categories.length - 1);
          else return;
          e.preventDefault();
        }}
      >
        {categories.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`tab-${c.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`panel-${c.id}`}
            tabIndex={i === active ? 0 : -1}
            className="chip shrink-0"
            onClick={() => setActive(i)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} tabIndex={0} className="mt-10 outline-none">
        <p className="mb-8 max-w-xl text-muted">{current.intro}</p>

        {current.variants && current.variants.length > 0 && (
          <div role="radiogroup" aria-label="Package type" className="mb-10 inline-grid grid-flow-col gap-1 rounded-full border border-line bg-white/[0.03] p-1">
            {current.variants.map((v, i) => (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={i === variantIndex}
                onClick={() => setVariant(i)}
                className={cn(
                  "min-h-[2.6rem] rounded-full px-5 text-sm transition-colors",
                  i === variantIndex ? "bg-accent text-accent-ink" : "text-muted hover:text-fg",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}
        {variant?.intro && <p className="-mt-6 mb-8 text-sm text-subtle">{variant.intro}</p>}

        <div
          key={`${current.id}-${variant?.id ?? ""}`}
          className={cn("grid gap-6 sm:grid-cols-2", packages.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3")}
        >
          {packages.map((p, i) => (
            <div key={p.id} className="h-full animate-[fadeUp_.6s_var(--ease-out)_both]" style={{ animationDelay: `${i * 70}ms` }}>
              <PricingCard pkg={p} />
            </div>
          ))}
        </div>

        {current.addOns && current.addOns.length > 0 && (
          <div className="mt-10 rounded-2xl border border-line p-6 md:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="display-s">Add-ons</h3>
              <p className="text-sm text-subtle">Available with any package · priced on request</p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {current.addOns.map((a) => (
                <li key={a} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
                  <Plus size={14} className="text-accent" aria-hidden /> {a}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
