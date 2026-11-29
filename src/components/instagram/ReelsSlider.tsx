"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { GalleryItem } from "@/types";
import { Lightbox } from "@/components/gallery/Lightbox";

/**
 * Horizontal reel slider: tall cards that snap into place, swipeable on touch
 * and stepped with arrows on desktop. Hovering a card plays a silent preview;
 * clicking opens the reel full size with sound and a link to the post.
 */
export function ReelsSlider({ reels }: { reels: GalleryItem[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const amount = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount * 2, behavior: "smooth" });
  };

  const preview = (e: React.MouseEvent<HTMLButtonElement>, play: boolean) => {
    const video = e.currentTarget.querySelector("video");
    if (!video) return;
    if (play) video.play().catch(() => {});
    else {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Instagram reels"
      >
        {reels.map((reel, i) => (
          <li key={reel.id} className="w-[min(68vw,17rem)] shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setOpen(i)}
              onMouseEnter={(e) => preview(e, true)}
              onMouseLeave={(e) => preview(e, false)}
              className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl border border-line bg-surface text-left"
              aria-label={`Play reel: ${reel.caption}`}
            >
              {reel.media.poster && (
                // Instagram thumbnails come from its CDN, so a plain img avoids image-optimizer config.
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={reel.media.poster}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              {reel.media.src && (
                <video
                  src={reel.media.src}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" aria-hidden />
              <span
                aria-hidden
                className="absolute left-1/2 top-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-0"
              >
                <Play size={20} className="ml-0.5" fill="currentColor" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4 text-sm leading-snug text-white">{reel.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {reels.length > 3 && (
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-fg"
            aria-label="Previous reels"
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors hover:border-fg"
            aria-label="Next reels"
          >
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>
      )}

      {open !== null && reels[open] && (
        <Lightbox items={reels} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </div>
  );
}
