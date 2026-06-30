"use client";

import { motion } from "framer-motion";
import { achievements } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Achievements & Leadership"
          title={
            <>
              Recognition, awards &{" "}
              <span className="text-gradient">the teams I lead.</span>
            </>
          }
          description="Beyond shipping code — competing nationally and driving communities at IIT Jodhpur."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-2xl glass p-6 card-spotlight"
              >
                <div
                  className="absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                  style={{ background: a.accent }}
                />
                <div className="relative flex items-start justify-between">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-xl border border-white/10"
                    style={{ background: `${a.accent}1a`, color: a.accent }}
                  >
                    <a.icon className="h-6 w-6" />
                  </span>
                  <span
                    className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                    style={{ borderColor: `${a.accent}40`, color: a.accent }}
                  >
                    {a.kind}
                  </span>
                </div>
                <h3 className="relative mt-5 text-lg font-semibold text-ink">{a.title}</h3>
                <p className="relative text-sm font-medium" style={{ color: a.accent }}>
                  {a.org}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-muted">{a.detail}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
