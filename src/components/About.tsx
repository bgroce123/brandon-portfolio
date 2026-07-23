"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "6M+", label: "Monthly creative reach" },
  { value: "84K", label: "Instagram community" },
  { value: "12M+", label: "Newform yearly reach" },
  { value: "20K+", label: "YouTube subscribers" },
];

const reveal = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  return (
    <section id="about" className="relative px-6 md:px-10 py-32 md:py-44">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-12 gap-12">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7"
        >
          <p className="eyebrow mb-6">About</p>
          <h2 className="font-display text-3xl md:text-5xl leading-tight tracking-tight mb-8 max-w-xl">
            Founder of GroceMedia and Newform. BJJ black belt. Building the
            systems that turn creative attention into product growth.
          </h2>
          <p className="text-ink-dim text-lg leading-relaxed max-w-xl">
            I run GroceMedia, a marketing consultancy for design and creative
            SaaS brands, and founded Newform, a global design community, and
            Daily Web Designs, a faceless design media brand. Right now I&apos;m
            building Newform Studio, an AI mockup generation tool — connecting
            attention, traffic, community, and conversion into one growth
            engine.
          </p>
        </motion.div>

        <div className="md:col-span-5 grid grid-cols-2 gap-x-8 gap-y-12 content-start">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t border-[var(--line)] pt-5"
            >
              <div className="font-display text-4xl md:text-5xl tracking-tight">
                {s.value}
              </div>
              <div className="eyebrow mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
