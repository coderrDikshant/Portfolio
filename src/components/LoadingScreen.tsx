"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data";
import { EASE_IN_OUT } from "@/lib/utils";

/**
 * Animated boot screen: logo mark draws in, a progress meter fills, then the
 * whole overlay curtains away. Shows once per browser session.
 */
export default function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("dj_booted");

    if (seen || reduced) {
      setProgress(100);
      setDone(true);
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    let val = 0;
    const interval = setInterval(() => {
      val += Math.random() * 18 + 6;
      if (val >= 100) {
        val = 100;
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("dj_booted", "1");
          document.body.style.overflow = "";
        }, 380);
      }
      setProgress(Math.min(val, 100));
    }, 160);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-base-950"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: EASE_IN_OUT }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(124,92,255,0.18),transparent_70%)]" />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="relative grid h-20 w-20 place-items-center rounded-2xl glass-strong">
              <span className="text-2xl font-semibold text-gradient">
                {profile.initials}
              </span>
              <motion.div
                className="absolute inset-0 rounded-2xl border border-accent/40"
                animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.08, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            <div className="flex flex-col items-center gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.35em] text-muted">
                {profile.name}
              </p>
              <div className="h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-accent via-accent-cyan to-accent-pink"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="font-mono text-xs tabular-nums text-muted">
                {Math.round(progress)}%
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
