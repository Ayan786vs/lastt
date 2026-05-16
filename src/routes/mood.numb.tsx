import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlowButton } from "@/components/ui/GlowButton";

export const Route = createFileRoute("/mood/numb")({
  head: () => ({ meta: [{ title: "Just be here · Eshi’s Space" }] }),
  component: Numb,
});

function Numb() {
  return (
    <PageTransition>
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.9, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="h-80 w-80 rounded-full"
          style={{
            background: "radial-gradient(circle, oklch(0.82 0.08 295 / 0.5), transparent 70%)",
            filter: "blur(20px)",
          }}
        />
        <div className="-mt-72 space-y-4 max-w-lg">
          <h1 className="font-serif italic text-5xl">it’s okay to feel nothing.</h1>
          <p className="font-hand text-2xl text-[color:var(--cream)]/90">
            you don’t have to perform feelings tonight.
          </p>
          <p className="font-hand text-xl opacity-80">
            just stay with me. that’s enough.
          </p>
          <p className="font-hand text-lg opacity-60">
            soft light. soft hum. soft you. 🤍
          </p>
        </div>
        <div className="mt-12 flex gap-3 flex-wrap justify-center">
          <Link to="/safe-corner"><GlowButton variant="primary">sit with me</GlowButton></Link>
          <Link to="/smile"><GlowButton variant="warm">try a tiny smile</GlowButton></Link>
          <Link to="/mood"><GlowButton variant="ghost">back</GlowButton></Link>
        </div>
      </div>
    </PageTransition>
  );
}
