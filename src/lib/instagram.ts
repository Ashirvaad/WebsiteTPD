import "server-only";
import type { GalleryItem } from "@/types";
import { siteConfig } from "@/data/site-config";
import { workItems } from "@/data/work";

/**
 * Latest reels from the agency's Instagram professional account, via the
 * official Instagram API (Instagram Login). Needs INSTAGRAM_ACCESS_TOKEN.
 *
 * The token stays on the server. Results are cached and refreshed hourly.
 * The site's own videos from Our Work always lead the slider; Instagram reels
 * follow when a token is set and the API responds, so the section never breaks.
 */

interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_product_type?: "FEED" | "REELS" | "STORY" | "AD";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
}

export interface ReelsFeed {
  source: "instagram" | "fallback";
  reels: GalleryItem[];
}

const FIELDS = "id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp";

/** First line of a caption, without hashtags, kept short. */
function tidyCaption(caption?: string) {
  const line = (caption ?? "").split("\n")[0]!.replace(/#[\p{L}\p{N}_]+/gu, "").replace(/\s+/g, " ").trim();
  if (!line) return "Reel on Instagram";
  return line.length > 90 ? `${line.slice(0, 87).trimEnd()}…` : line;
}

function localReels(): GalleryItem[] {
  return workItems
    .filter((w) => w.media.type === "video")
    .map((w) => ({ ...w, link: { href: siteConfig.instagram.url, label: "More on Instagram" } }));
}

export async function getInstagramReels(limit = 12): Promise<ReelsFeed> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return { source: "fallback", reels: localReels() };

  try {
    const url = `https://graph.instagram.com/me/media?fields=${FIELDS}&limit=40&access_token=${encodeURIComponent(token)}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Instagram API responded ${res.status}`);
    const json = (await res.json()) as { data?: InstagramMedia[] };

    const reels = (json.data ?? [])
      .filter((m) => m.media_type === "VIDEO" && m.media_url && (m.media_product_type ?? "REELS") === "REELS")
      .slice(0, limit)
      .map<GalleryItem>((m) => ({
        id: `ig-${m.id}`,
        category: "bts",
        caption: tidyCaption(m.caption),
        media: {
          type: "video",
          src: m.media_url,
          poster: m.thumbnail_url,
          width: 9,
          height: 16,
          alt: tidyCaption(m.caption),
          artwork: "film",
        },
        link: { href: m.permalink, label: "View on Instagram" },
      }));

    return reels.length > 0
      ? { source: "instagram", reels: [...localReels(), ...reels] }
      : { source: "fallback", reels: localReels() };
  } catch (error) {
    // Never log the token; the message above contains only the status code.
    console.error("[instagram] Falling back to local reels:", error instanceof Error ? error.message : "unknown error");
    return { source: "fallback", reels: localReels() };
  }
}
