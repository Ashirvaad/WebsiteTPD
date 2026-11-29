"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { GalleryItem } from "@/types";
import { Lightbox } from "@/components/gallery/Lightbox";

/** Sprocket holes along a film edge (pure CSS, no images). */
const sprockets =
  "h-4 bg-[repeating-linear-gradient(90deg,transparent_0_14px,rgba(255,255,255,0.14)_14px_30px,transparent_30px_44px)] [mask-image:linear-gradient(transparent_25%,#000_25%,#000_75%,transparent_75%)]";

/**
 * Reels on a slightly tilted, endlessly scrolling film strip. Pauses on hover;
 * hovering a frame plays a silent preview, clicking opens it with sound.
 * With reduced motion it becomes a still, swipeable row.
 */
export function ReelsFilmStrip({ reels }: { reels: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  // Enough copies to fill wide screens, doubled so the -50% loop is seamless.
  const base = reels.length < 6 ? [...reels, ...reels] : reels;
  const loop = [...base, ...base];
  const duration = `${Math.max(30, base.length * 6)}s`;

  const preview = (e: React.MouseEvent<HTMLButtonElement>, play: boolean) => {
    const video = e.currentTarget.querySelector("video");
    if (!video) return;
    if (play) video.play().catch(() => {});
    else {
      video.pause();
      video.currentTime = 0;
    }
  };

  const frame = (reel: GalleryItem, i: number, hidden: boolean) => (
    <li key={`${reel.id}-${i}`} className="w-[clamp(9.5rem,16vw,13rem)] shrink-0" aria-hidden={hidden || undefined}>
      <button
        type="button"
        tabIndex={hidden ? -1 : undefined}
        onClick={() => setOpen(reels.indexOf(reel))}
        onMouseEnter={(e) => preview(e, true)}
        onMouseLeave={(e) => preview(e, false)}
        className="group relative block aspect-[9/16] w-full overflow-hidden rounded-md bg-surface ring-1 ring-white/10 transition-transform duration-500 hover:-translate-y-1 hover:ring-accent"
        aria-label={`Play reel: ${reel.caption}`}
      >
        {reel.media.poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={reel.media.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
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
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 inline-flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-opacity group-hover:opacity-0"
        >
          <Play size={16} className="ml-0.5" fill="currentColor" />
        </span>
        <span className="absolute inset-x-0 bottom-0 line-clamp-2 p-3 text-xs leading-snug text-white">{reel.caption}</span>
      </button>
    </li>
  );

  return (
    <>
      <div className="relative -mx-[var(--gutter)] -rotate-2 py-6 sm:-rotate-[1.5deg]">
        <div className="marquee bg-[#0d0a12] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/5">
          <div className={sprockets} aria-hidden />
          {/* Moving strip (motion allowed) */}
          <div className="overflow-hidden py-3 motion-reduce:hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
            <ul className="marquee-track flex w-max gap-3 px-3" style={{ animationDuration: duration }}>
              {/* Only the first copy of each reel is focusable; the repeats exist just for the loop. */}
              {loop.map((reel, i) => frame(reel, i, i >= reels.length))}
            </ul>
          </div>
          {/* Still, swipeable row (reduced motion) */}
          <div className="hidden overflow-x-auto py-3 motion-reduce:block">
            <ul className="flex w-max gap-3 px-3">{reels.map((reel, i) => frame(reel, i, false))}</ul>
          </div>
          <div className={sprockets} aria-hidden />
        </div>
      </div>

      {open !== null && open >= 0 && reels[open] && (
        <Lightbox items={reels} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
