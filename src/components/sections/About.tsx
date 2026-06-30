"use client";

import { GraduationCap, MapPin, CheckCircle2 } from "lucide-react";
import { about, education, profile } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              The engineer behind the{" "}
              <span className="text-gradient">measurable impact.</span>
            </>
          }
          align="left"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* Story */}
          <Reveal>
            <div className="space-y-5">
              <h3 className="text-balance text-xl font-medium text-ink-soft sm:text-2xl">
                {about.headline}
              </h3>
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}

              <div className="flex flex-wrap gap-2 pt-2">
                {about.coursework.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-ink-soft"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Side: highlights + education */}
          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl glass p-6 card-spotlight">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-cyan">
                  Career Highlights
                </p>
                <ul className="mt-4 space-y-3">
                  {about.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rounded-2xl glass p-6 card-spotlight">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{education.institution}</p>
                    <p className="text-sm text-muted">{education.degree}</p>
                    <p className="mt-1 text-xs text-muted">{education.period}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-accent" />
                  Based in {profile.location}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
