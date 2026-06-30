"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  Smartphone,
  ScanEye,
  BrainCircuit,
  Cloud,
  Zap,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { GithubIcon } from "@/components/icons/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const categoryIcon: Record<Project["category"], typeof Smartphone> = {
  Mobile: Smartphone,
  "Computer Vision": ScanEye,
  "Machine Learning": BrainCircuit,
  Cloud: Cloud,
};

const filters = ["All", "Mobile", "Computer Vision", "Machine Learning", "Cloud"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = filter === "All" || p.category === filter;
      const matchQuery =
        !q ||
        `${p.title} ${p.subtitle} ${p.description} ${p.stack.join(" ")} ${p.category}`
          .toLowerCase()
          .includes(q);
      return matchCat && matchQuery;
    });
  }, [filter, query]);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <>
              Things I&apos;ve designed, built &{" "}
              <span className="text-gradient">shipped.</span>
            </>
          }
          description="Each project below solved a concrete problem — from segmentation accuracy to real-time scale — and produced a number worth remembering."
        />

        {/* Controls */}
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-all",
                  filter === f
                    ? "border-transparent bg-white text-base-950"
                    : "border-white/10 bg-white/[0.03] text-muted hover:text-ink"
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 sm:w-64">
            <Search className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              aria-label="Search projects"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => {
              const Icon = categoryIcon[p.category];
              return (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                >
                  <TiltCard className="group h-full overflow-hidden rounded-2xl glass">
                    {/* Preview */}
                    <div
                      className="relative h-44 overflow-hidden border-b border-white/10"
                      style={{
                        background: `radial-gradient(120% 120% at 20% 0%, ${p.accent}33, transparent 55%), linear-gradient(135deg, #0c0e1c, #070815)`,
                      }}
                    >
                      <div className="grid-overlay absolute inset-0 opacity-40" />
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      </div>
                      <div
                        className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium"
                        style={{ borderColor: `${p.accent}55`, color: p.accent, background: `${p.accent}14` }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {p.category}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className="text-5xl font-bold tracking-tight transition-transform duration-500 group-hover:scale-110"
                          style={{ color: `${p.accent}` }}
                        >
                          {p.title
                            .split(" ")
                            .map((w) => w[0])
                            .join("")
                            .slice(0, 3)}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                          <p className="text-sm text-muted">{p.subtitle}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-muted">
                          {p.period.split("—")[1]?.trim() ?? p.period}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {p.description}
                      </p>

                      <div className="mt-4 space-y-1.5">
                        {p.highlights.slice(0, 2).map((h) => (
                          <p key={h} className="flex items-start gap-2 text-xs text-ink-soft">
                            <span className="mt-1 h-1 w-1 shrink-0 rounded-full" style={{ background: p.accent }} />
                            {h}
                          </p>
                        ))}
                      </div>

                      <div
                        className="mt-4 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium"
                        style={{ borderColor: `${p.accent}33`, background: `${p.accent}10`, color: p.accent }}
                      >
                        <Zap className="h-3.5 w-3.5" />
                        {p.impact}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {p.stack.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                        {p.links.github && (
                          <a
                            href={p.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                          >
                            <GithubIcon size={16} />
                            Code
                          </a>
                        )}
                        {p.links.demo && (
                          <a
                            href={p.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan transition-colors hover:text-ink"
                          >
                            Live Demo
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 text-center text-sm text-muted">
            No projects match “{query}”. Try another search.
          </p>
        )}
      </div>
    </section>
  );
}
