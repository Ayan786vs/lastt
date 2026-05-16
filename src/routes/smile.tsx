import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

export const Route = createFileRoute("/smile")({
  head: () => ({ meta: [{ title: "Make Me Smile 🌼 · Eshi’s Space" }] }),
  component: Smile,
});

const GOOFY = [
  "Breaking news: Eshi smiled today and somehow the whole day felt lighter 🚨",
  "Daily reminder: you look unfairly pretty even while stressed.",
  "Your voice has a weird talent of calming my brain down instantly.",
  "Proud of you for surviving another academic boss battle btw 🤍",
  "Tiny reminder: you don’t always have to carry everything alone.",
  "You’re genuinely one of the softest people i’ve ever met.",
  "Current mood: wanting to protect your peace from literally everything.",
  "Somehow your random texts always end up becoming my favorite part of the day.",
  "Hot take: the world feels nicer when you’re happy.",
  "You deserve slow mornings, warm coffee, and less pressure on your heart 🌷",
  "Plot twist: maybe the universe made you this lovable on purpose.",
  "Your smile deserves its own national holiday honestly.",
  "Every time you overthink, i just wanna sit beside you and tell you it’ll be okay.",
  "The stars are pretty and all… but have you seen Eshi when she laughs?",
  "Ayan’s daily task: remind Eshi she means a lot more than she realizes 🤍",
];

const CATS = ["🐱", "😻", "🐈", "🐈‍⬛", "😽", "🙀", "😹"];

function Smile() {
  const [msg, setMsg] = useState(GOOFY[0]);
  const [cat, setCat] = useState("🐱");
  const [shake, setShake] = useState(0);

  const roll = () => {
    setMsg(GOOFY[Math.floor(Math.random() * GOOFY.length)]);
    setCat(CATS[Math.floor(Math.random() * CATS.length)]);
    setShake((s) => s + 1);
  };

  return (
    <PageTransition>
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="font-serif italic text-5xl md:text-6xl">tiny serotonin generator</h1>
        <p className="mt-3 font-hand text-xl opacity-70">press the button. trust me.</p>

        <GlassCard className="mt-10 max-w-xl w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={shake}
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <div className="text-7xl">{cat}</div>
              <p className="mt-6 font-hand text-3xl text-[color:var(--cream)]">{msg}</p>
            </motion.div>
          </AnimatePresence>
        </GlassCard>

        <div className="mt-8 flex flex-wrap gap-3 justify-center">
          <GlowButton onClick={roll}>another one 🎲</GlowButton>
          <Link to="/safe-corner"><GlowButton variant="warm">that was cute, hug me</GlowButton></Link>
          <Link to="/welcome"><GlowButton variant="ghost">home</GlowButton></Link>
        </div>

        <p className="mt-10 font-hand text-lg opacity-60">(disclaimer: 0% science, 100% silliness)</p>
      </div>
    </PageTransition>
  );
}
