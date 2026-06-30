"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CornerDownLeft,
  Download,
  Copy,
  Check,
  ArrowUpRight,
  Hash,
  Folder,
  Sparkles,
} from "lucide-react";
import { navItems, projects, socials, profile } from "@/lib/data";
import { cn } from "@/lib/utils";

type Cmd = {
  id: string;
  label: string;
  hint?: string;
  group: "Navigation" | "Projects" | "Actions" | "Social";
  icon: React.ReactNode;
  keywords?: string;
  run: () => void;
};

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  const go = useCallback(
    (hash: string) => {
      close();
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [close]
  );

  const commands = useMemo<Cmd[]>(() => {
    const nav: Cmd[] = navItems.map((n) => ({
      id: `nav-${n.href}`,
      label: n.label,
      hint: "Jump to section",
      group: "Navigation",
      icon: <Hash className="h-4 w-4" />,
      keywords: n.label,
      run: () => go(n.href),
    }));

    const proj: Cmd[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      hint: p.category,
      group: "Projects",
      icon: <Folder className="h-4 w-4" />,
      keywords: `${p.title} ${p.category} ${p.stack.join(" ")}`,
      run: () => go("#projects"),
    }));

    const actions: Cmd[] = [
      {
        id: "act-resume",
        label: "Download Resume",
        hint: "PDF",
        group: "Actions",
        icon: <Download className="h-4 w-4" />,
        keywords: "resume cv download pdf",
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "";
          a.click();
          close();
        },
      },
      {
        id: "act-email",
        label: "Copy Email Address",
        hint: profile.email,
        group: "Actions",
        icon: copied ? (
          <Check className="h-4 w-4 text-accent-emerald" />
        ) : (
          <Copy className="h-4 w-4" />
        ),
        keywords: "email copy contact mail",
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        },
      },
      {
        id: "act-contact",
        label: "Get in Touch",
        hint: "Contact section",
        group: "Actions",
        icon: <Sparkles className="h-4 w-4" />,
        keywords: "contact hire email message",
        run: () => go("#contact"),
      },
    ];

    const social: Cmd[] = socials.map((s) => ({
      id: `social-${s.label}`,
      label: s.label,
      hint: s.handle,
      group: "Social",
      icon: <ArrowUpRight className="h-4 w-4" />,
      keywords: `${s.label} ${s.handle}`,
      run: () => {
        window.open(s.href, s.href.startsWith("mailto") ? "_self" : "_blank");
        close();
      },
    }));

    return [...nav, ...proj, ...actions, ...social];
  }, [go, close, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.keywords ?? ""}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Group filtered while keeping a flat index for keyboard nav
  const groups = useMemo(() => {
    const order: Cmd["group"][] = ["Navigation", "Projects", "Actions", "Social"];
    const map = new Map<Cmd["group"], Cmd[]>();
    filtered.forEach((c) => {
      if (!map.has(c.group)) map.set(c.group, []);
      map.get(c.group)!.push(c);
    });
    return order
      .filter((g) => map.has(g))
      .map((g) => ({ group: g, items: map.get(g)! }));
  }, [filtered]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onToggle = () => setOpen((v) => !v);
    window.addEventListener("keydown", onKey);
    window.addEventListener("toggle-cmdk", onToggle as EventListener);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("toggle-cmdk", onToggle as EventListener);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 40);
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.run();
    }
  };

  // Scroll active item into view
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${activeIndex}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onKeyDown={onListKey}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div
            className="absolute inset-0 bg-base-950/70 backdrop-blur-md"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl glass-strong shadow-2xl shadow-black/50"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, actions…"
                className="w-full bg-transparent py-4 text-sm text-ink outline-none placeholder:text-muted"
              />
              <kbd className="hidden rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
              {groups.length === 0 && (
                <p className="px-3 py-8 text-center text-sm text-muted">
                  No results for “{query}”.
                </p>
              )}
              {groups.map(({ group, items }) => (
                <div key={group} className="mb-1">
                  <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    {group}
                  </p>
                  {items.map((cmd) => {
                    runningIndex += 1;
                    const idx = runningIndex;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={cmd.id}
                        data-idx={idx}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => cmd.run()}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                          isActive ? "bg-white/10 text-ink" : "text-ink-soft"
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-8 w-8 place-items-center rounded-lg border border-white/10",
                            isActive ? "bg-accent/20 text-accent-cyan" : "bg-white/5 text-muted"
                          )}
                        >
                          {cmd.icon}
                        </span>
                        <span className="flex-1 font-medium">{cmd.label}</span>
                        {cmd.hint && (
                          <span className="truncate text-xs text-muted">{cmd.hint}</span>
                        )}
                        {isActive && (
                          <CornerDownLeft className="h-3.5 w-3.5 text-muted" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono">↑↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono">↵</kbd>
                select
              </span>
              <span className="font-mono">{profile.name}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
