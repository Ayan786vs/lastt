import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";

export const Route = createFileRoute("/mood/anxious")({
  head: () => ({ meta: [{ title: "Ground yourself · Eshi’s Space" }] }),
  component: Anxious,
});

const STEPS = [
  { n: 5, label: "things you can see", emoji: "👀" },
  { n: 4, label: "things you can touch", emoji: "🤲" },
  { n: 3, label: "things you can hear", emoji: "👂" },
  { n: 2, label: "things you can smell", emoji: "🌸" },
  { n: 1, label: "thing you can taste", emoji: "🍵" },
];

function Anxious() {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  return (
    <PageTransition>
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <p className="font-hand text-xl opacity-70">the 5-4-3-2-1 grounding trick</p>
        <h1 className="mt-2 font-serif italic text-5xl md:text-6xl">come back to right now</h1>

        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.7 }}
            className="mt-12"
          >
            <GlassCard className="px-12 py-10">
              <div className="text-6xl">{step.emoji}</div>
              <p className="mt-4 font-serif text-7xl text-[color:var(--pink-soft)]">{step.n}</p>
              <p className="mt-2 font-hand text-2xl">{step.label}</p>
            </GlassCard>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex gap-3">
          {i < STEPS.length - 1 ? (
            <GlowButton onClick={() => setI(i + 1)}>next</GlowButton>
          ) : (
            <>
              <Link to="/safe-corner"><GlowButton variant="warm">i feel a little better</GlowButton></Link>
              <GlowButton variant="ghost" onClick={() => setI(0)}>again</GlowButton>
            </>
          )}
          <Link to="/mood"><GlowButton variant="ghost">back</GlowButton></Link>
        </div>
      </div>
    </PageTransition>
  );
}
