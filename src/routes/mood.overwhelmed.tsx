import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { GlowButton } from "@/components/ui/GlowButton";
import { PageTransition } from "@/components/ambient/PageTransition";

export const Route = createFileRoute("/mood/overwhelmed")({
  head: () => ({ meta: [{ title: "Breathe · Eshi’s Space" }] }),
  component: Overwhelmed,
});

const MESSAGES = [
  "One thing at a time.",
  "You are not failing.",
  "Rest is productive too.",
  "Your worth isn’t measured in tasks.",
];

function RainLayer() {
  const drops = useMemo(
    () => Array.from({ length: 80 }).map((_, i) => ({
      id: i, left: Math.random() * 100,
      delay: Math.random() * 4, dur: 0.6 + Math.random() * 0.8,
    })), [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {drops.map((d) => (
        <span key={d.id} className="rain-drop"
          style={{ left: `${d.left}%`, animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }} />
      ))}
    </div>
  );
}

function Overwhelmed() {
  const [breathing, setBreathing] = useState(false);
  return (
    <PageTransition>
      <RainLayer />
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <div
          className={`relative h-64 w-64 rounded-full bg-gradient-to-br from-[color:var(--lavender)] to-[color:var(--pink-soft)] ${breathing ? "breathe" : "soft-pulse"}`}
          style={{ opacity: 0.85 }}
        >
          <div className="absolute inset-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
            <span className="font-hand text-2xl text-[color:var(--night)]">
              {breathing ? "breathe…" : "tap to breathe"}
            </span>
          </div>
        </div>

        <div className="mt-12 space-y-3 max-w-lg">
          {MESSAGES.map((m, i) => (
            <motion.p
              key={m}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 1.2, duration: 1.4 }}
              className="font-hand text-2xl md:text-3xl text-[color:var(--warm-white)]"
            >{m}</motion.p>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3 justify-center">
          <GlowButton variant="primary" onClick={() => setBreathing(true)}>breathe with me</GlowButton>
          <Link to="/safe-corner"><GlowButton variant="warm">go to safe corner</GlowButton></Link>
          <Link to="/mood"><GlowButton variant="ghost">other feelings</GlowButton></Link>
        </div>
      </div>
    </PageTransition>
  );
}
