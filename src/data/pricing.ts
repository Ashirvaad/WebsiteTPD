import type { EnquiryServiceId, PricingCategory, PricingPackage } from "@/types";

/**
 * Pricing.
 *
 * Set `pricingConfirmed` to false to show an "indicative pricing" notice on the
 * page. Set `price: null` to display "Quote on request".
 */
export const pricingConfirmed = true;

export const pricingNote =
  "Prices shown are indicative placeholders and will be confirmed by our team. Every project is scoped individually — get in touch for a tailored quote.";

const socialPackages: PricingPackage[] = [
  {
    id: "social-essential",
    name: "Essential",
    tagline: "A steady mix of reels and posts every month.",
    price: 10000,
    billing: "/ month",
    deliverables: ["7 reels", "6 posts", "Content strategy", "Monthly shoot", "Content cycle"],
    exclusions: [],
    addOns: [],
    enquiryService: "social-media",
  },
  {
    id: "social-growth",
    name: "Growth",
    tagline: "Reel-first content for maximum reach.",
    price: 20000,
    billing: "/ month",
    deliverables: ["15 reels", "Content strategy", "Monthly shoot", "Content cycle"],
    exclusions: [],
    addOns: [],
    enquiryService: "social-media",
  },
  {
    id: "social-premium",
    name: "Premium",
    tagline: "More reels and posts for a fuller feed.",
    price: 25000,
    billing: "/ month",
    deliverables: ["12 reels", "8 posts", "Content strategy", "Monthly shoot", "Content cycle"],
    exclusions: [],
    addOns: [],
    enquiryService: "social-media",
  },
];

/** Interior shoot sizes; the same deliverables apply with and without styling. */
const interiorSizes: { bhk: 1 | 2 | 3 | 4; reels: number; images: number; price: number; styledPrice: number }[] = [
  { bhk: 1, reels: 3, images: 15, price: 7999, styledPrice: 9999 },
  { bhk: 2, reels: 4, images: 20, price: 8999, styledPrice: 10999 },
  { bhk: 3, reels: 5, images: 25, price: 9999, styledPrice: 11999 },
  { bhk: 4, reels: 5, images: 30, price: 10999, styledPrice: 12999 },
];

function interiorPackages(styled: boolean): PricingPackage[] {
  return interiorSizes.map((s) => ({
    id: `interior-${s.bhk}bhk${styled ? "-styled" : ""}`,
    name: `${s.bhk} BHK`,
    tagline: styled ? "Shoot with styling by our team." : "Shoot of the space as it is.",
    price: styled ? s.styledPrice : s.price,
    deliverables: [
      `${s.reels} reels`,
      `${s.images} edited images`,
      "Raw files",
      ...(styled ? ["Styling included"] : []),
    ],
    exclusions: styled ? [] : ["Styling"],
    addOns: [],
    enquiryService: `interior-${s.bhk}bhk` as EnquiryServiceId,
  }));
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "social-media",
    label: "Social Media Management",
    intro: "Monthly packages for brands that want consistent, strategic content.",
    packages: socialPackages,
  },
  {
    id: "interior-shoots",
    label: "Interior Shoots",
    intro: "Photography and reels for homes of every size, with or without styling.",
    packages: [],
    variants: [
      {
        id: "without-styling",
        label: "Without styling",
        enquiryLabel: "Interior Shoot (without styling)",
        intro: "We shoot the space as it is.",
        packages: interiorPackages(false),
      },
      {
        id: "with-styling",
        label: "With styling",
        enquiryLabel: "Interior Shoot (with styling)",
        intro: "Our team styles the space before the shoot.",
        packages: interiorPackages(true),
      },
    ],
    addOns: [
      "Drone shoot",
      "Landscape",
      "Testimonial",
      "Extra reel",
      "Extra image",
      "Portrait + landscape",
      "Cinematic reel",
    ],
  },
  {
    id: "commercial-shoots",
    label: "Commercial Shoots",
    intro: "Product, brand and corporate productions scoped to your brief.",
    packages: [
      {
        id: "commercial-product",
        name: "Product Shoot",
        tagline: "Studio product photography for e-commerce and campaigns.",
        price: null,
        deliverables: ["Shot list & lighting plan", "Edited product images", "Web-ready exports"],
        exclusions: ["Models & props unless agreed"],
        addOns: ["Product reels", "Lifestyle set-ups"],
        enquiryService: "product-shoot",
      },
      {
        id: "commercial-brand",
        name: "Commercial Shoot",
        tagline: "On-location photography and film for businesses.",
        price: null,
        highlighted: true,
        deliverables: ["Creative direction", "Photography & video coverage", "Edited deliverables"],
        exclusions: ["Location fees", "Talent fees"],
        addOns: ["Social cutdowns", "Behind-the-scenes content"],
        enquiryService: "commercial-shoot",
      },
      {
        id: "commercial-film",
        name: "Brand Film",
        tagline: "Concept-to-delivery brand storytelling.",
        price: null,
        deliverables: ["Concept & script", "Production", "Edit, grade & sound"],
        exclusions: ["Licensed music unless agreed"],
        addOns: ["Multiple aspect-ratio cuts", "Subtitles"],
        enquiryService: "commercial-shoot",
      },
    ],
  },
];

/** Every package with the label used in enquiries (category, or category + variant). */
export const allPackages = pricingCategories.flatMap((c) => [
  ...c.packages.map((p) => ({ ...p, category: c.label })),
  ...(c.variants ?? []).flatMap((v) => v.packages.map((p) => ({ ...p, category: v.enquiryLabel }))),
]);

export function getPackage(id: string | undefined) {
  return id ? allPackages.find((p) => p.id === id) : undefined;
}

export function formatPrice(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
}
