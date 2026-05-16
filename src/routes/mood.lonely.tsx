import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlowButton } from "@/components/ui/GlowButton";

export const Route = createFileRoute("/mood/lonely")({
  head: () => ({ meta: [{ title: "You’re not alone · Eshi’s Space" }] }),
  component: Lonely,
});

const NOTES = [
  "I’m here eshuuu 🫂",
  "You matter cutooo.",
  "You don’t have to handle everything alone cutooo.",
  "Someone, somewhere, is thinking of you right now eshii.",
  // "It’s okay to need people eshuu.",
  "The world is softer because you’re in it.",
  "You can rest. The stars will keep watch.",
  // "Even on quiet nights, you’re not forgotten.",
  "Ayan believes in you alwayssss 🫂",
];

function Lonely() {
  const stars = useMemo(
    () => Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: 5 + Math.random() * 90,
      y: 10 + Math.random() * 75,
      size: 10 + Math.random() * 22,
      note: NOTES[i % NOTES.length],
      delay: Math.random() * 4,
    })), [],
  );
  const [active, setActive] = useState<{ id: number; note: string; x: number; y: number } | null>(null);

  return (
    <PageTransition>
      <div className="relative min-h-screen px-6 py-20 text-center">
        <h1 className="font-serif italic text-4xl md:text-5xl">tap the stars</h1>
        <p className="mt-3 font-hand text-xl opacity-70">each one is holding a little note for you.</p>

        <div className="relative mt-8 h-[70vh] mx-auto max-w-5xl">
          {stars.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive({ id: s.id, note: s.note, x: s.x, y: s.y })}
              className="absolute twinkle text-[color:var(--moon)] hover:scale-150 transition-transform"
              style={{
                left: `${s.x}%`, top: `${s.y}%`, fontSize: s.size,
                animationDelay: `${s.delay}s`,
                filter: "drop-shadow(0 0 10px oklch(0.92 0.08 90 / 0.9))",
              }}
              aria-label="star"
            >✦</button>
          ))}

          <AnimatePresence>
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="glass rounded-2xl px-6 py-4 absolute -translate-x-1/2"
                style={{ left: `${active.x}%`, top: `${Math.min(active.y + 8, 88)}%`, maxWidth: 280 }}
                onClick={() => setActive(null)}
              >
                <p className="font-hand text-2xl text-[color:var(--cream)]">{active.note}</p>
                <p className="mt-1 text-xs opacity-50">(tap to close)</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <Link to="/safe-corner"><GlowButton variant="primary">i need a hug</GlowButton></Link>
          <Link to="/mood"><GlowButton variant="ghost">back</GlowButton></Link>
        </div>
      </div>
    </PageTransition>
  );
}
