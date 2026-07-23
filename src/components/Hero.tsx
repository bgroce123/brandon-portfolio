"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";

const SystemsSphere = dynamic(() => import("./SystemsSphere"), {
  ssr: false,
});

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const line: Variants = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: "0%",
    transition: { duration: 0.9, delay: 0.15 + i * 0.08, ease: EASE_OUT },
  }),
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-10"
    >
      <div className="pointer-events-none absolute -right-24 top-0 h-full w-full md:w-[60%] opacity-90">
        <SystemsSphere />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto w-full pt-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="eyebrow mb-6"
        >
          Design Engineer — Educator — Founder, GroceMedia
        </motion.p>

        <h1 className="font-display font-medium text-[13vw] md:text-[6.4vw] leading-[0.95] tracking-tight max-w-[19ch]">
          {["Content, design", "and education", "into product growth."].map(
            (t, i) => (
              <span key={t} className="block overflow-hidden">
                <motion.span
                  custom={i}
                  variants={line}
                  initial="hidden"
                  animate="show"
                  className="block"
                >
                  {t}
                </motion.span>
              </span>
            )
          )}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <p className="max-w-md text-ink-dim text-base md:text-lg leading-relaxed">
            I help products turn attention into activation, adoption, and
            retention — through content, community systems, and design that
            converts. 6M+ creatives reached monthly.
          </p>
          <a
            href="#work"
            className="group inline-flex items-center gap-3 eyebrow self-start md:self-auto"
          >
            <span className="h-12 w-12 rounded-full border border-[var(--line)] flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-colors">
              <span className="block h-2 w-2 rotate-45 border-t border-r border-ink group-hover:border-accent transition-colors" />
            </span>
            View selected work
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-6 md:left-10 eyebrow flex items-center gap-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-warm animate-pulse" />
        Waynesboro, VA — available for select partnerships
      </motion.div>
    </section>
  );
}
