"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

// Canvas particle field is client-only and lazy — keeps it off the critical path.
const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

/**
 * Full-screen, fixed, layered background:
 *  1. Deep radial base
 *  2. Aurora light blobs (CSS keyframe drift)
 *  3. Mouse-reactive parallax glow
 *  4. Floating geometric grid
 *  5. Particle network (canvas)
 *  6. Subtle film grain / noise
 * All layers are aria-hidden and pointer-events-none so they never block UI.
 */
export default function AnimatedBackground() {
  const glowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    const target = { x: 0.5, y: 0.4 };
    const current = { x: 0.5, y: 0.4 };

    function onMove(e: PointerEvent) {
      target.x = e.clientX / window.innerWidth;
      target.y = e.clientY / window.innerHeight;
    }

    function loop() {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(600px circle at ${
          current.x * 100
        }% ${current.y * 100}%, rgba(124,92,255,0.16), transparent 65%)`;
      }
      if (gridRef.current) {
        const px = (current.x - 0.5) * 26;
        const py = (current.y - 0.5) * 26;
        gridRef.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base-950"
    >
      {/* Base radial wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,#10122a_0%,#070815_45%,#040510_100%)]" />

      {/* Aurora blobs */}
      <div className="absolute -left-[10%] top-[-15%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.30),transparent_60%)] blur-3xl animate-aurora" />
      <div
        className="absolute right-[-15%] top-[10%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22),transparent_60%)] blur-3xl animate-aurora"
        style={{ animationDelay: "-6s", animationDuration: "22s" }}
      />
      <div
        className="absolute bottom-[-20%] left-[20%] h-[48vmax] w-[48vmax] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.16),transparent_60%)] blur-3xl animate-aurora"
        style={{ animationDelay: "-12s", animationDuration: "26s" }}
      />

      {/* Floating geometric grid w/ parallax */}
      <div ref={gridRef} className="absolute inset-[-4%] grid-overlay will-change-transform" />

      {/* Particle network */}
      <ParticleField />

      {/* Mouse-reactive parallax glow */}
      <div ref={glowRef} className="absolute inset-0" />

      {/* Vignette + noise */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_50%,transparent_55%,rgba(2,3,8,0.6)_100%)]" />
      <div className="noise-overlay absolute inset-0 opacity-[0.035] mix-blend-soft-light" />
    </div>
  );
}
