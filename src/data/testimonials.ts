import type { ClientLogo, Testimonial } from "@/types";

/**
 * Testimonials. Only entries with `verified: true` are shown publicly.
 * Add real, approved client feedback here.
 */
export const testimonials: Testimonial[] = [
  // Example shape — replace with genuine, approved feedback and set verified: true.
  // { quote: "…", name: "Client Name", company: "Company", service: "Interior Shoot", verified: true },
];

export const verifiedTestimonials = testimonials.filter((t) => t.verified);

/**
 * Client logos. Add ONLY logos the client has approved, as files in /public/logos.
 * When this list is empty, the Proven Partners section shows client names
 * from the portfolio instead (set `showClientNames` to false to hide them).
 */
export const clientLogos: ClientLogo[] = [
  // White-on-transparent versions of the logos supplied by the agency.
  { name: "People's Choice Interior", src: "/logos/partners/peoples-choice-interior.webp", width: 312, height: 260 },
  { name: "Elcasa – The Design Studio", src: "/logos/partners/elcasa-design-studio.webp", width: 881, height: 260 },
  { name: "AIBoomi", src: "/logos/partners/aiboomi.webp", width: 578, height: 260 },
  { name: "Epic Infocus", src: "/logos/partners/epic-infocus.webp", width: 277, height: 260 },
  { name: "TrustConnect Network", src: "/logos/partners/trustconnect-network.webp", width: 351, height: 260 },
  { name: "RTC Logistics", src: "/logos/partners/rtc-logistics.webp", width: 277, height: 260 },
  { name: "Poojaa Mehhtaa – Interior Designers & Consultants", src: "/logos/partners/poojaa-mehhtaa.webp", width: 206, height: 260 },
  { name: "Radhika Mahajan Architects", src: "/logos/partners/radhika-mahajan-architects.webp", width: 726, height: 260 },
  { name: "Jainam Vora Architects", src: "/logos/partners/jainam-vora-architects.webp", width: 325, height: 260 },
];

export const showClientNames = true;
