"use client";

import { useState } from "react";
import { Send, Check, Copy, ArrowUpRight } from "lucide-react";
import { profile, socials, contactChannels } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "someone"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="text-gradient">worth shipping.</span>
            </>
          }
          description="Open to SDE internships, new-grad roles, and ambitious side projects. Drop a line — I reply fast."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: info */}
          <div className="space-y-4">
            <Reveal>
              <div className="rounded-2xl glass p-6 card-spotlight">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-accent-emerald" />
                  </span>
                  <span className="text-sm font-medium text-ink">Available for opportunities</span>
                </div>
                <p className="mt-2 text-sm text-muted">{profile.availability}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-2.5">
                {contactChannels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl glass px-4 py-3 transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-accent-cyan">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-muted">{c.label}</p>
                      <p className="truncate text-sm font-medium text-ink-soft">{c.value}</p>
                    </div>
                    <ArrowUpRight className="ml-auto h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-muted transition-all hover:-translate-y-1 hover:text-ink"
                  >
                    <s.icon size={18} />
                  </a>
                ))}
                <button
                  onClick={copyEmail}
                  className="ml-auto inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-accent-emerald" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Copy email
                    </>
                  )}
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl glass-strong p-6 sm:p-8 card-spotlight"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="input"
                  />
                </Field>
                <Field label="Email">
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Your email"
                    className="input"
                  />
                </Field>
              </div>
              <div className="mt-5">
                <Field label="Message">
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the role or project…"
                    className="input resize-none"
                  />
                </Field>
              </div>

              <MagneticButton className="mt-6 w-full sm:w-auto">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-cyan px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-shadow hover:shadow-xl hover:shadow-accent/40 sm:w-auto"
                >
                  {sent ? (
                    <>
                      <Check className="h-4 w-4" /> Opening your mail app…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Message
                    </>
                  )}
                </button>
              </MagneticButton>

              <p className="mt-4 text-xs text-muted">
                This opens your email client pre-filled. Prefer direct?{" "}
                <a href={`mailto:${profile.email}`} className="text-accent-cyan hover:underline">
                  {profile.email}
                </a>
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}
