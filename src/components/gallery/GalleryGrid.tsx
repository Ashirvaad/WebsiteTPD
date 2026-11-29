"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { Play } from "lucide-react";
import type { GalleryItem } from "@/types";
import { galleryCategories } from "@/data/gallery";
import { Visual } from "@/components/ui/Visual";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

const sizeClass = {
  tall: "row-span-2",
  wide: "sm:col-span-2",
  regular: "",
} as const;

/** Masonry column count for the current viewport (3 on the server). */
function useColumnCount() {
  return useSyncExternalStore(
    (onChange) => {
      const queries = [window.matchMedia("(min-width: 1024px)"), window.matchMedia("(min-width: 640px)")];
      queries.forEach((q) => q.addEventListener("change", onChange));
      return () => queries.forEach((q) => q.removeEventListener("change", onChange));
    },
    () => (window.matchMedia("(min-width: 1024px)").matches ? 3 : window.matchMedia("(min-width: 640px)").matches ? 2 : 1),
    () => 3,
  );
}

/**
 * Filterable photo grid with a lightbox.
 * `layout="grid"` uses fixed rows with tall/wide spans (good for mixed placeholders);
 * `layout="masonry"` keeps every photo's natural shape, uncropped. Masonry columns
 * are built here rather than with CSS `columns`, because browsers can skip
 * lazy-loading images inside CSS multi-column layouts.
 */
type GridItem = GalleryItem & { section?: string };

export function GalleryGrid({
  items,
  layout = "grid",
  showFilters = true,
  groups,
}: {
  items: GridItem[];
  layout?: "grid" | "masonry";
  /** Hide the filter tabs entirely. */
  showFilters?: boolean;
  /**
   * Custom filter tabs that match each item's `section` (e.g. Bedroom, Kitchen).
   * Without it, tabs follow the gallery categories.
   */
  groups?: { id: string; label: string }[];
}) {
  const masonry = layout === "masonry";
  const [filter, setFilter] = useState<string>("all");
  const [open, setOpen] = useState<number | null>(null);
  const columnCount = useColumnCount();

  const groupOf = (item: GridItem): string => (groups ? (item.section ?? "") : item.category);
  const options = groups ? [{ id: "all", label: "All" }, ...groups] : galleryCategories;

  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((i) => (groups ? i.section : i.category) === filter)),
    [filter, items, groups],
  );
  // Only offer tabs that have at least one item.
  const filters = options.filter((c) => c.id === "all" || items.some((i) => groupOf(i) === c.id));
  const countFor = (id: string) => (id === "all" ? items.length : items.filter((i) => groupOf(i) === id).length);
  const labelFor = (item: GridItem) => options.find((c) => c.id === groupOf(item))?.label;

  // Each item goes to the currently shortest column (heights as height/width ratios).
  const columns = useMemo(() => {
    // Small sets use fewer, wider columns rather than leaving empty ones.
    const count = Math.max(1, Math.min(columnCount, visible.length));
    const cols = Array.from({ length: count }, () => ({ height: 0, entries: [] as { item: GridItem; index: number }[] }));
    visible.forEach((item, index) => {
      const target = cols.reduce((a, b) => (b.height < a.height ? b : a));
      target.entries.push({ item, index });
      target.height += (item.media.height ?? 3) / (item.media.width ?? 4);
    });
    return cols.map((c) => c.entries);
  }, [visible, columnCount]);

  const tile = (item: GridItem, i: number) => (
    <button
      type="button"
      onClick={() => setOpen(i)}
      className="group relative block h-full w-full text-left"
      aria-label={`${item.media.type === "video" ? "Play" : "Open"}: ${item.caption}`}
    >
      {masonry ? (
        <div style={{ aspectRatio: `${item.media.width ?? 4} / ${item.media.height ?? 3}` }}>
          <Visual
            media={item.media}
            className="h-full w-full"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            hideLabel={i > 0}
          />
        </div>
      ) : (
        <Visual
          media={item.media}
          className="h-full w-full"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          hideLabel={i > 0}
        />
      )}
      {item.media.type === "video" && (
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110"
        >
          <Play size={22} className="ml-1" fill="currentColor" />
        </span>
      )}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-sm opacity-100 transition-opacity duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
        <span className="eyebrow mb-1 block text-white/70">{labelFor(item)}</span>
        {item.caption}
      </span>
    </button>
  );

  const fade = (i: number) => ({ animationDelay: `${Math.min(i, 8) * 50}ms` });

  return (
    <>
      {showFilters && (
        <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
          {filters.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.label}
              {groups && <span className="ml-2 text-xs opacity-60">{countFor(c.id)}</span>}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {visible.length} items shown
      </p>

      {visible.length === 0 ? (
        <p className="mt-12 border border-dashed border-line p-10 text-center text-muted">Nothing here yet — check back soon.</p>
      ) : masonry ? (
        <div className={cn("flex items-start gap-3", showFilters && "mt-12")}>
          {columns.map((entries, c) => (
            <ul key={c} className="flex min-w-0 flex-1 flex-col gap-3">
              {entries.map(({ item, index }) => (
                <li key={item.id} className="animate-[fadeUp_.6s_var(--ease-out)_both]" style={fade(index)}>
                  {tile(item, index)}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ) : (
        <ul className="mt-12 grid auto-rows-[clamp(14rem,24vw,20rem)] grid-flow-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item, i) => (
            <li
              key={item.id}
              className={cn(sizeClass[item.size ?? "regular"], "animate-[fadeUp_.6s_var(--ease-out)_both]")}
              style={fade(i)}
            >
              {tile(item, i)}
            </li>
          ))}
        </ul>
      )}

      {open !== null && visible[open] && (
        <Lightbox items={visible} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
