"use client";

import { ArrowUp, Heart } from "lucide-react";
import { profile, socials, navItems } from "@/lib/data";

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="section-shell">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm text-center md:text-left">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-cyan text-sm font-bold text-white">
                {profile.initials}
              </span>
              <span className="text-sm font-semibold text-ink">{profile.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Software engineer building full-stack, cloud, and ML products that ship
              measurable impact. {profile.availability}.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 md:items-end">
            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-end">
              {navItems.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-muted transition-colors hover:text-ink"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. Built with
            <Heart className="h-3.5 w-3.5 text-accent-pink" /> using Next.js, Tailwind & Framer Motion.
          </p>
          <button
            onClick={toTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
