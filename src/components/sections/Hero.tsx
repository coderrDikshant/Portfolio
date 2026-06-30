"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile, socials, education } from "@/lib/data";
import TypingText from "@/components/ui/TypingText";
import MagneticButton from "@/components/ui/MagneticButton";
import { EASE_OUT } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center pt-28 pb-16"
    >
      <div className="section-shell grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: intro */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-ink-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="text-ink">Hi, I&apos;m </span>
            <span className="text-gradient animate-gradient">{profile.firstName}</span>
            <br />
            <span className="text-gradient animate-gradient">{profile.lastName}.</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 flex items-center gap-2 text-xl font-medium text-ink-soft sm:text-2xl"
          >
            <span className="font-mono text-accent-cyan">{"<"}</span>
            <TypingText words={[...profile.roles]} className="text-ink" />
            <span className="font-mono text-accent-cyan">{"/>"}</span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-muted" />
              {education.degree}, {education.institution.split(",")[0]}
            </span>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-cyan px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-shadow hover:shadow-xl hover:shadow-accent/40"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="group grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-muted transition-all hover:-translate-y-1 hover:border-accent/40 hover:text-ink"
              >
                <s.icon size={18} className="transition-colors" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: terminal / profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 via-transparent to-accent-cyan/20 blur-2xl" />
          <div className="relative animate-float overflow-hidden rounded-2xl glass-strong shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-xs text-muted">developer.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
              <code>
                <span className="text-accent-pink">const</span>{" "}
                <span className="text-accent-cyan">engineer</span>{" "}
                <span className="text-muted">=</span>{" "}
                <span className="text-ink-soft">{"{"}</span>
                {"\n"}
                {"  "}
                <span className="text-accent">name</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-accent-emerald">&quot;{profile.name}&quot;</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent">focus</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-ink-soft">[</span>
                <span className="text-accent-emerald">&quot;full-stack&quot;</span>
                <span className="text-muted">, </span>
                <span className="text-accent-emerald">&quot;cloud&quot;</span>
                <span className="text-muted">, </span>
                <span className="text-accent-emerald">&quot;ml&quot;</span>
                <span className="text-ink-soft">]</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent">stack</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-ink-soft">[</span>
                <span className="text-accent-emerald">&quot;Flutter&quot;</span>
                <span className="text-muted">, </span>
                <span className="text-accent-emerald">&quot;AWS&quot;</span>
                <span className="text-muted">, </span>
                <span className="text-accent-emerald">&quot;React&quot;</span>
                <span className="text-ink-soft">]</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent">shipped</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-accent-amber">true</span>
                <span className="text-muted">,</span>
                {"\n"}
                {"  "}
                <span className="text-accent">openToWork</span>
                <span className="text-muted">:</span>{" "}
                <span className="text-accent-amber">true</span>
                <span className="text-muted">,</span>
                {"\n"}
                <span className="text-ink-soft">{"}"}</span>
                <span className="text-muted">;</span>
              </code>
            </pre>
          </div>

          {/* Floating stat chips */}
          <motion.div
            className="absolute -left-6 top-10 rounded-xl glass px-4 py-3 shadow-xl shadow-black/30"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-lg font-bold text-gradient">Top 10</p>
            <p className="text-[11px] text-muted">of 23 IITs · Inter-IIT</p>
          </motion.div>
          <motion.div
            className="absolute -right-5 bottom-10 rounded-xl glass px-4 py-3 shadow-xl shadow-black/30"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <p className="text-lg font-bold text-gradient">700+</p>
            <p className="text-[11px] text-muted">app installs shipped</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-accent-cyan"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
