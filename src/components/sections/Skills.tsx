"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              A toolkit built across the{" "}
              <span className="text-gradient">whole stack.</span>
            </>
          }
          description="From low-level C++ and computer vision to cloud-native backends and cross-platform mobile — here's where I'm most effective."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-2xl glass p-6 card-spotlight"
              >
                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-50"
                  style={{ background: cat.accent }}
                />
                <div className="relative flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10"
                    style={{
                      background: `${cat.accent}1a`,
                      color: cat.accent,
                    }}
                  >
                    <cat.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-ink">{cat.title}</h3>
                </div>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-ink-soft transition-colors duration-200 group-hover:border-white/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
