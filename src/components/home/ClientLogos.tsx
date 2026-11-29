import Image from "next/image";
import { clientLogos, showClientNames } from "@/data/testimonials";
import { projects } from "@/data/projects";

/**
 * Gives every logo roughly the same visual weight: wide wordmarks get shorter,
 * square marks get taller, so no logo dominates the strip.
 */
function logoSize(width: number, height: number) {
  const ratio = width / height;
  const h = Math.round(Math.min(78, Math.max(36, Math.sqrt(9500 / ratio))));
  return { height: h, width: Math.round(h * ratio) };
}

/**
 * Proven Partners. Shows approved logos from `clientLogos`; until those are
 * supplied it falls back to client names from the portfolio (typographic, no
 * fabricated logos). The marquee pauses on hover and is static for reduced motion.
 */
export function ClientLogos() {
  const names = projects.map((p) => p.client).filter((n): n is string => Boolean(n));
  if (clientLogos.length === 0 && (!showClientNames || names.length === 0)) return null;

  const items =
    clientLogos.length > 0
      ? clientLogos.map((logo) => {
          const size = logoSize(logo.width, logo.height);
          return (
            <Image
              key={logo.name}
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              style={size}
              loading="eager"
              className="shrink-0 object-contain opacity-60 transition-opacity duration-300 hover:opacity-100"
            />
          );
        })
      : names.map((name) => (
          <span key={name} className="font-display text-[clamp(1.8rem,3vw,2.8rem)] text-fg/70 transition-colors hover:text-fg">
            {name}
          </span>
        ));

  return (
    <section aria-labelledby="partners-title" className="border-y border-line py-14">
      <div className="container-x mb-10 flex items-center gap-4">
        <h2 id="partners-title" className="eyebrow">
          Proven partners
        </h2>
        <span className="h-px flex-1 bg-line" aria-hidden />
      </div>
      <div className="marquee relative overflow-hidden motion-reduce:hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-[clamp(3rem,6vw,6rem)] pr-[clamp(3rem,6vw,6rem)]">
          {items}
          <div aria-hidden className="contents">
            {items}
          </div>
        </div>
      </div>
      {/* Static grid for reduced motion */}
      <div className="container-x hidden flex-wrap items-center gap-x-12 gap-y-8 motion-reduce:flex">{items}</div>
    </section>
  );
}
