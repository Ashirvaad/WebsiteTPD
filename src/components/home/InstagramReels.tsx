import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getInstagramReels } from "@/lib/instagram";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ReelsFilmStrip } from "@/components/instagram/ReelsFilmStrip";

/** Home page reels showcase on a moving film strip: local videos first, then Instagram reels when connected. */
export async function InstagramReels() {
  const { reels } = await getInstagramReels();
  if (reels.length === 0) return null;
  const { handle, url } = siteConfig.instagram;

  return (
    <section aria-labelledby="reels-title" className="section-y overflow-hidden">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={`On Instagram · @${handle}`}
            title={
              <span id="reels-title">
                Fresh from <span className="accent-italic">the feed.</span>
              </span>
            }
            intro="Reels from our latest shoots: interiors, styling and behind the scenes."
          />
          <Reveal>
            <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Follow on Instagram <ArrowUpRight size={16} aria-hidden />
            </a>
          </Reveal>
        </div>
        <ReelsFilmStrip reels={reels} />
      </div>
    </section>
  );
}
