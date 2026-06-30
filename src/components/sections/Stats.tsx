"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

export default function Stats() {
  return (
    <section className="relative py-16">
      <div className="section-shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl glass-strong p-8 sm:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_120%_at_50%_0%,rgba(124,92,255,0.12),transparent_60%)]" />
            <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  <span className="mb-3 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-accent-cyan">
                    <stat.icon className="h-6 w-6" />
                  </span>
                  <div className="text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
                    <Counter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
