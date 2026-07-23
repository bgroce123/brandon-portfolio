"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 120],
    ["rgba(10,10,11,0)", "rgba(10,10,11,0.85)"]
  );
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 1]);

  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute bottom-0 left-0 right-0 h-px bg-[var(--line)]"
      />
      <nav className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-10 h-20">
        <a
          href="#top"
          className="font-display text-lg tracking-tight text-ink"
        >
          Brandon Groce
        </a>
        <div className="hidden md:flex items-center gap-10 eyebrow">
          <a href="#work" className="hover:text-ink transition-colors">
            Work
          </a>
          <a href="#about" className="hover:text-ink transition-colors">
            About
          </a>
          <a href="#contact" className="hover:text-ink transition-colors">
            Contact
          </a>
        </div>
        <a
          href="#contact"
          className="eyebrow border border-[var(--line)] rounded-full px-5 py-2.5 hover:border-accent hover:text-accent transition-colors"
        >
          Let&apos;s talk
        </a>
      </nav>
    </motion.header>
  );
}
