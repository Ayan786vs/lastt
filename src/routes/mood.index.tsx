import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { PageTransition } from "@/components/ambient/PageTransition";

export const Route = createFileRoute("/mood/")({
  head: () => ({ meta: [{ title: "How are you feeling? · Eshi’s Space" }] }),
  component: MoodPage,
});

const moods = [
  { to: "/mood/overwhelmed", label: "overwhelmed", emoji: "🌧️", glow: "oklch(0.75 0.10 295 / 0.6)" },
  { to: "/mood/anxious",     label: "anxious",     emoji: "🫧", glow: "oklch(0.80 0.08 240 / 0.6)" },
  { to: "/mood/tired",       label: "tired",       emoji: "🕯️", glow: "oklch(0.85 0.12 70 / 0.6)" },
  { to: "/mood/lonely",      label: "lonely",      emoji: "⭐",  glow: "oklch(0.90 0.08 90 / 0.6)" },
  { to: "/mood/numb",        label: "emotionally numb", emoji: "🌫️", glow: "oklch(0.78 0.06 280 / 0.6)" },
  { to: "/mood/proud",       label: "proud but exhausted", emoji: "🌷", glow: "oklch(0.85 0.10 350 / 0.6)" },
];

function MoodPage() {
  return (
    <PageTransition>
      <div className="relative min-h-screen px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
            className="font-serif italic text-5xl md:text-6xl text-[color:var(--warm-white)]"
          >How are you feeling right now?</motion.h1>
          <p className="mt-4 font-hand text-xl opacity-70">there’s no wrong answer.</p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {moods.map((m, i) => (
              <motion.div
                key={m.to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.8 }}
              >
                <Link to={m.to}>
                  <GlassCard
                    className="group h-44 flex flex-col items-center justify-center cursor-pointer hover:scale-105 hover:-translate-y-1"
                    style={{ ["--mood-glow" as string]: m.glow }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 60px ${m.glow}, inset 0 1px 0 oklch(1 0 0 / 0.15)`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                    }}
                  >
                    <div className="text-5xl group-hover:scale-110 transition-transform duration-500">{m.emoji}</div>
                    <p className="mt-3 font-hand text-2xl">{m.label}</p>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link to="/welcome" className="mt-12 inline-block font-hand text-lg opacity-60 hover:opacity-100">← back home</Link>
        </div>
      </div>
    </PageTransition>
  );
}
