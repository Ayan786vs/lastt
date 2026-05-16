import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { GlowButton } from "@/components/ui/GlowButton";
import { PageTransition } from "@/components/ambient/PageTransition";

export const Route = createFileRoute("/welcome")({
  head: () => ({ meta: [{ title: "Hey Eshi 🌷" }, { name: "description", content: "Welcome home." }] }),
  component: Welcome,
});

const buttons = [
  { to: "/mood", label: "Enter Comfort Space", emoji: "🫧", variant: "primary" as const },
  { to: "/study", label: "Study Mode", emoji: "📚", variant: "warm" as const },
  { to: "/smile", label: "Make Me Smile", emoji: "🌼", variant: "primary" as const },
  { to: "/safe-corner", label: "Emergency Hug", emoji: "🫂", variant: "warm" as const },
];

function Welcome() {
  return (
    <PageTransition>
      <div className="relative min-h-screen px-6 py-20 flex flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 0.2, duration: 1.2 }}
          className="font-hand text-2xl text-[color:var(--pink-soft)]"
        >Mahh Cutoooooo —</motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}
          className="mt-2 font-serif text-7xl md:text-9xl italic text-[color:var(--warm-white)]"
          style={{ textShadow: "0 0 40px oklch(0.85 0.12 320 / 0.5)" }}
        >Hey Eshi</motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 1 }}
          className="mt-6 max-w-xl font-hand text-2xl md:text-3xl text-[color:var(--cream)]/90"
        >
          You’ve been trying really hard lately, haven’t you?
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 1 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl w-full"
        >
          {buttons.map((b) => (
            <Link key={b.to} to={b.to}>
              <GlowButton variant={b.variant} size="lg" className="w-full">
                <span className="mr-2">{b.emoji}</span>{b.label}
              </GlowButton>
            </Link>
          ))}
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 2.6, duration: 1.5 }}
          className="mt-16 font-hand text-base opacity-60"
        >psst — try clicking the moon a few times 🌙</motion.p>
      </div>
    </PageTransition>
  );
}
