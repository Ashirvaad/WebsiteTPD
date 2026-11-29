import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TextReveal } from "@/components/animations/TextReveal";
import { Reveal } from "@/components/animations/Reveal";
import { LogoMark } from "./Logo";

interface Props {
  eyebrow?: string;
  lines?: string[];
  copy?: string;
  href?: string;
  label?: string;
}

/** Closing conversion band used at the end of most pages. */
export function CtaBand({
  eyebrow = "Start a project",
  lines = ["Let's Make Something", "Worth Remembering."],
  copy = "Tell us what you're building. We'll come back with ideas, a plan and a clear quote.",
  href = "/contact",
  label = "Start a Project",
}: Props) {
  return (
    <section className="relative overflow-hidden border-t border-line">
      {/* The Purple Door mark in the right half (faint behind the text on phones). */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-center md:w-[50%]">
        <LogoMark className="h-[min(26rem,70%)] w-auto text-[#7b55bd] opacity-25 md:opacity-100" />
      </div>
      <div className="container-x section-y relative">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <TextReveal as="h2" lines={lines} accentLine={1} className="display-l max-w-4xl" />
        <Reveal delay={0.2}>
          <p className="lead mt-6 max-w-xl">{copy}</p>
          <Link href={href} className="btn btn-primary mt-10">
            {label} <ArrowRight size={16} aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
