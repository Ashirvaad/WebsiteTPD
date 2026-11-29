import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getInstagramReels } from "@/lib/instagram";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import { ReelsSlider } from "@/components/instagram/ReelsSlider";

/** Contact page Instagram section: heading, follow button and the reel card slider. */
export async function InstagramFeed() {
  const { reels } = await getInstagramReels();
  if (reels.length === 0) return null;
  const { handle, url } = siteConfig.instagram;

  return (
    <section aria-label="Instagram" className="overflow-hidden border-t border-line pb-[var(--section)] pt-[clamp(4rem,8vw,7rem)]">
      <div className="container-x">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">@{handle}</p>
            </Reveal>
            <TextReveal as="h2" lines={["Follow the story", "on Instagram."]} accentLine={1} className="display-m" />
          </div>
          <Reveal className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-xs text-sm text-muted md:text-right">
              Reels from our shoots, styling sessions and behind the scenes.
            </p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Follow @{handle} <ArrowUpRight size={16} aria-hidden />
            </a>
          </Reveal>
        </div>
        <ReelsSlider reels={reels} />
      </div>
    </section>
  );
}
