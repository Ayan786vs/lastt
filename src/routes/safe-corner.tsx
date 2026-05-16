import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlowButton } from "@/components/ui/GlowButton";

export const Route = createFileRoute("/safe-corner")({
  head: () => ({ meta: [{ title: "Safe Corner 🫂 · Eshi’s Space" }] }),
  component: SafeCorner,
});

function SafeCorner() {
  const [hugged, setHugged] = useState(false);
  const hearts = Array.from({ length: 18 });

  return (
    <PageTransition>
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden">
        <AnimatePresence mode="wait">
          {!hugged ? (
            <motion.div
              key="before"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.2 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center"
            >
              <p className="font-hand text-2xl opacity-70">when nothing else helps —</p>
              <h1 className="mt-2 font-serif italic text-5xl">press the button.</h1>
              <button
                onClick={() => setHugged(true)}
                className="mt-16 group relative h-72 w-72 rounded-full soft-pulse bg-gradient-to-br from-[color:var(--pink-soft)] via-[color:var(--lavender)] to-[color:var(--cream)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-3 rounded-full bg-white/15 backdrop-blur-md" />
                <span className="relative font-hand text-4xl text-[color:var(--night)]">Emergency Hug 🫂</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-9xl"
                style={{ filter: "drop-shadow(0 0 50px oklch(0.85 0.15 350 / 0.8))" }}
              >🫂</motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 1 }}
                className="mt-6 font-hand text-5xl md:text-6xl text-[color:var(--pink-soft)]"
              >Aaoo pachh mee🫂</motion.h1>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-4 font-serif italic text-3xl text-[color:var(--cream)]"
              >You’re gonna be okay.</motion.p>

              {/* heart burst */}
              <div className="pointer-events-none absolute inset-0">
                {hearts.map((_, i) => (
                  <span
                    key={i}
                    className="absolute text-3xl"
                    style={{
                      left: `${10 + Math.random() * 80}%`,
                      bottom: 0,
                      animation: `heart-rise ${3 + Math.random() * 3}s ease-out ${Math.random() * 2}s infinite`,
                    }}
                  >{i % 2 ? "🤍" : "💗"}</span>
                ))}
              </div>

              <div className="mt-12 flex gap-3 flex-wrap justify-center relative z-10">
                <GlowButton variant="primary" onClick={() => setHugged(false)}>one more hug</GlowButton>
                <Link to="/goodnight"><GlowButton variant="warm">soft goodnight</GlowButton></Link>
                <Link to="/welcome"><GlowButton variant="ghost">home</GlowButton></Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
