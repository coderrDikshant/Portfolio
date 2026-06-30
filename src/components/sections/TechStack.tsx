"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { techStack, techCategories } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export default function TechStack() {
  const [active, setActive] = useState<(typeof techCategories)[number]>("All");

  const visible = techStack.filter(
    (t) => active === "All" || t.category === active
  );

  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              The tools I reach for{" "}
              <span className="text-gradient">first.</span>
            </>
          }
          description="Filter the stack by domain. Everything here has shipped in a real project, internship, or competition."
        />

        {/* Marquee */}
        <Reveal>
          <div className="marquee-mask mt-12 overflow-hidden">
            <div className="marquee-track flex w-max gap-3">
              {[...techStack, ...techStack].map((t, i) => (
                <span
                  key={`${t.name}-${i}`}
                  className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-sm text-ink-soft"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Filters */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {techCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
                active === cat
                  ? "border-transparent bg-gradient-to-r from-accent to-accent-cyan text-white shadow-lg shadow-accent/20"
                  : "border-white/10 bg-white/[0.03] text-muted hover:text-ink"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((t, i) => (
              <motion.div
                layout
                key={t.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.25, delay: i * 0.02 }}
                whileHover={{ y: -6, rotateX: 6, rotateY: -6 }}
                style={{ transformPerspective: 800 }}
                className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl glass p-6 text-center card-spotlight"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-white/10 to-white/[0.02] font-mono text-base font-bold text-accent-cyan transition-transform duration-300 group-hover:scale-110">
                  {t.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
                </span>
                <span className="text-sm font-medium text-ink-soft">{t.name}</span>
                <span className="text-[10px] uppercase tracking-wider text-muted">
                  {t.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
