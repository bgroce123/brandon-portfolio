"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const projects = [
  {
    tag: "01 — Partnership",
    title: "Wix Studio",
    desc: "Ongoing brand partnership: product education, no-code web design content, and campaign creative reaching hundreds of thousands of designers.",
    accent: "var(--accent)",
  },
  {
    tag: "02 — Case Study",
    title: "Salesforce",
    desc: "UX strategy and content direction for award-recognized product launches and campaign work.",
    accent: "var(--accent-warm)",
  },
  {
    tag: "03 — Case Study",
    title: "Hilton Honors",
    desc: "Design and messaging strategy for a major loyalty-program campaign, translating brand goals into product-level experience.",
    accent: "var(--accent)",
  },
  {
    tag: "04 — Systems",
    title: "GEICO",
    desc: "Led the redesign of GEICO's internal design system, raising efficiency and consistency across teams.",
    accent: "var(--accent-warm)",
  },
  {
    tag: "05 — Community",
    title: "Newform",
    desc: "Founded and grew a global design community to 12M+ creatives yearly, with 300+ resources and 60+ live events.",
    accent: "var(--accent)",
  },
];

export default function HorizontalWork() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-82%"]);

  return (
    <section id="work" ref={targetRef} className="relative h-[320vh] bg-bg">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="px-6 md:px-10 max-w-[1400px] mx-auto w-full mb-10">
          <p className="eyebrow mb-3">Selected work</p>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-2xl">
            Brand systems that turned attention into growth.
          </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-6 pl-6 md:pl-10">
          {projects.map((p) => (
            <article
              key={p.title}
              className="relative shrink-0 w-[82vw] md:w-[36vw] h-[56vh] rounded-2xl border border-[var(--line)] bg-bg-raised p-8 md:p-10 flex flex-col justify-between overflow-hidden group"
            >
              <div
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl opacity-20 transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: p.accent }}
              />
              <p className="eyebrow relative z-10">{p.tag}</p>
              <div className="relative z-10">
                <h3 className="font-display text-4xl md:text-5xl mb-4 tracking-tight">
                  {p.title}
                </h3>
                <p className="text-ink-dim leading-relaxed max-w-[38ch]">
                  {p.desc}
                </p>
              </div>
            </article>
          ))}
          <div className="shrink-0 w-[10vw]" />
        </motion.div>
      </div>
    </section>
  );
}
