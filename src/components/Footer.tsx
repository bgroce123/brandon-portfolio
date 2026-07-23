"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Footer() {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <footer id="contact" className="relative px-6 md:px-10 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1400px] mx-auto rounded-3xl border border-[var(--line)] bg-bg-raised px-8 md:px-16 py-20 md:py-28"
      >
        <div className="grid md:grid-cols-2 gap-14 items-end">
          <div>
            <p className="eyebrow mb-6">Start a partnership</p>
            <h2 className="font-display text-[10vw] md:text-[4.2vw] leading-[0.95] tracking-tight">
              Let&apos;s build your
              <br />
              growth system.
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              name="name"
              placeholder="Your name"
              className="bg-transparent border-b border-[var(--line)] py-3 outline-none focus:border-accent transition-colors placeholder:text-ink-dim"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="bg-transparent border-b border-[var(--line)] py-3 outline-none focus:border-accent transition-colors placeholder:text-ink-dim"
            />
            <textarea
              name="message"
              placeholder="What are you working on?"
              rows={3}
              className="bg-transparent border-b border-[var(--line)] py-3 outline-none focus:border-accent transition-colors placeholder:text-ink-dim resize-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-2 group inline-flex items-center justify-center gap-3 eyebrow border border-[var(--line)] rounded-full px-6 py-3.5 hover:border-accent hover:text-accent transition-colors disabled:opacity-50"
            >
              {status === "sent"
                ? "Message sent"
                : status === "loading"
                ? "Sending..."
                : "Send message"}
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
            {status === "error" && (
              <p className="eyebrow text-accent-warm">
                Something went wrong. Try again or email hello@brandongroce.me.
              </p>
            )}
          </form>
        </div>
      </motion.div>

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 pt-10 eyebrow">
        <span>© {new Date().getFullYear()} Brandon Groce</span>
        <div className="flex items-center gap-6">
          <a href="https://www.instagram.com/brand0ngr0ce/" className="hover:text-ink transition-colors">Instagram</a>
          <a href="https://www.youtube.com/c/brandongroce" className="hover:text-ink transition-colors">YouTube</a>
          <a href="https://www.newform.community/" className="hover:text-ink transition-colors">Newform</a>
        </div>
      </div>
    </footer>
  );
}
