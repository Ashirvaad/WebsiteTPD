import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { CtaBand } from "@/components/ui/CtaBand";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { workItems, workSections } from "@/data/work";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Films, reels and photographs from our interior shoots: bedrooms, living rooms and kitchens.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our work"
        lines={["A collection of", "stories told well."]}
        accentLine={1}
        intro="Films, reels and frames from recent interior shoots. Tap any image or video to view it full size."
      />
      <section className="container-x pb-[var(--section)]">
        {/* Tabs: All plus each section that has items (empty ones, like Testimonials for now, stay hidden). */}
        <GalleryGrid items={workItems} layout="masonry" groups={workSections.map(({ id, label }) => ({ id, label }))} />
      </section>
      <CtaBand lines={["Have a project", "in mind?"]} />
    </>
  );
}
