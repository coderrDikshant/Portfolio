"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkle } from "lucide-react";
import { experiences } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve shipped{" "}
              <span className="text-gradient">real work.</span>
            </>
          }
          description="Internships, national competitions, and mentorship — each one delivered something that shipped or scaled."
        />

        <div className="relative mt-16 pl-2">
          {/* Timeline line */}
          <div className="absolute left-[14px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent-cyan to-transparent sm:left-[18px]" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.05}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Node */}
                  <span className="absolute left-0 top-1.5 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-base-900 sm:h-9 sm:w-9">
                    <motion.span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: exp.accent }}
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
                    />
                  </span>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="group rounded-2xl glass p-6 card-spotlight"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-ink">{exp.role}</h3>
                        <p className="text-sm font-medium" style={{ color: exp.accent }}>
                          {exp.company}
                        </p>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted">{exp.summary}</p>

                    <ul className="mt-4 space-y-2">
                      {exp.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-2.5 text-sm text-ink-soft">
                          <Sparkle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: exp.accent }} />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {exp.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                      {exp.link && (
                        <a
                          href={exp.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-accent-cyan hover:underline"
                        >
                          {exp.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
