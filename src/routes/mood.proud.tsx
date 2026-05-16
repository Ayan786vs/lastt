import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlowButton } from "@/components/ui/GlowButton";
import { GlassCard } from "@/components/ui/GlassCard";

export const Route = createFileRoute("/mood/proud")({
  head: () => ({ meta: [{ title: "Proud of you · Eshi’s Space" }] }),
  component: Proud,
});

const WINS = [
  "you showed up today.",
  "you kept going when it was hard.",
  "you cared, even when it cost you.",
  "you finished something.",
  "you tried again.",
  "you stayed kind.",
];

function Proud() {
  return (
    <PageTransition>
      <div className="relative min-h-screen px-6 py-24 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-7xl"
        >🌷</motion.div>
        <h1 className="mt-4 font-serif italic text-5xl md:text-6xl">i’m so proud of you.</h1>
        <p className="mt-3 font-hand text-2xl opacity-80">even if no one said it today — i will.</p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {WINS.map((w, i) => (
            <motion.div
              key={w}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i, duration: 0.7 }}
            >
              <GlassCard>
                <p className="font-hand text-xl">⭐ {w}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 font-hand text-2xl text-[color:var(--pink-soft)]">
          now go rest. you’ve earned it.
        </p>

        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <Link to="/goodnight"><GlowButton variant="warm">soft goodnight 🌙</GlowButton></Link>
          <Link to="/mood"><GlowButton variant="ghost">back</GlowButton></Link>
        </div>
      </div>
    </PageTransition>
  );
}
