import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlowButton } from "@/components/ui/GlowButton";

export const Route = createFileRoute("/mood/tired")({
  head: () => ({ meta: [{ title: "Rest · Eshi’s Space" }] }),
  component: Tired,
});

function Tired() {
  return (
    <PageTransition>
      <div
        className="fixed inset-0 z-0"
        style={{ background: "var(--grad-warm)" }}
      />
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        {/* Lamp glow */}
        <div
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full"
          style={{ background: "radial-gradient(circle, oklch(0.85 0.15 70 / 0.4), transparent 60%)" }}
        />

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="text-9xl"
          style={{ filter: "drop-shadow(0 0 30px oklch(0.85 0.15 70 / 0.6))" }}
        >🐈‍⬛</motion.div>

        <p className="mt-2 font-hand text-xl opacity-70">(she’s asleep. please be quiet.)</p>

        <div className="mt-10 space-y-3 max-w-md">
          {["No pressure right now.", "You survived today.", "That’s enough for tonight."].map((m, i) => (
            <motion.p
              key={m}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + i * 1.2, duration: 1.4 }}
              className="font-serif italic text-3xl text-[color:var(--cream)]"
            >{m}</motion.p>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3 justify-center">
          <Link to="/goodnight"><GlowButton variant="warm">tuck me in 🌙</GlowButton></Link>
          <Link to="/mood"><GlowButton variant="ghost">back</GlowButton></Link>
        </div>
      </div>
    </PageTransition>
  );
}
