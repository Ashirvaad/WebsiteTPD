import type { GalleryCategory } from "@/types";

/** Category labels used by the photo grid on Our Work. */
export const galleryCategories: { id: GalleryCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bts", label: "Behind the Scenes" },
  { id: "interiors", label: "Interior Shoots" },
  { id: "commercial", label: "Commercial Shoots" },
];

