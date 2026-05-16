import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";

export const Route = createFileRoute("/goodnight")({
  head: () => ({ meta: [{ title: "Goodnight 🌙 · Eshi’s Space" }] }),
  component: Goodnight,
});

function Goodnight() {
  const [fade, setFade] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFade(true), 10000);
    return () => clearTimeout(t);
  }, []);

  return (
    <PageTransition>
      <motion.div
        animate={{ opacity: fade ? 0.15 : 1, filter: fade ? "blur(4px)" : "blur(0)" }}
        transition={{ duration: 4 }}
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="text-8xl"
          style={{ filter: "drop-shadow(0 0 30px oklch(0.92 0.08 90 / 0.9))" }}
        >🌙</motion.div>
        <h1 className="mt-8 font-serif italic text-5xl md:text-6xl">Chhoo jaaoo achhe se 🌙</h1>
        <p className="mt-6 font-hand text-3xl text-[color:var(--pink-soft)]">
          mahh eshiiiii 🫂🌷
        </p>
        <p className="mt-10 font-hand text-lg opacity-60">Don't take stress🫂.</p>

        {fade && (
          <Link to="/welcome" className="mt-12 font-hand text-sm opacity-40 hover:opacity-100 underline">
            (come back)
          </Link>
        )}
      </motion.div>
    </PageTransition>
  );
}
