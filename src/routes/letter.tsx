import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

export const Route = createFileRoute("/letter")({
  head: () => ({ meta: [{ title: "A letter for you 🌷 · Eshi’s Space" }] }),
  component: Letter,
});

function Letter() {
  const [unlocked, setUnlocked] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("letterUnlocked") === "1") setUnlocked(true);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pw.trim().toLowerCase() === "ayan") {
      sessionStorage.setItem("letterUnlocked", "1");
      setUnlocked(true);
    } else { setErr(true); setTimeout(() => setErr(false), 1500); }
  };

  if (!unlocked) {
    return (
      <PageTransition>
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <div className="text-6xl">🔒</div>
          <h1 className="mt-4 font-serif italic text-4xl">a letter, hidden for you</h1>
          <p className="mt-3 font-hand text-lg opacity-70">
            click the 🌙 five times — or whisper the password.
          </p>
          <form onSubmit={submit} className="mt-8 flex gap-2">
            <input
              value={pw} onChange={(e) => setPw(e.target.value)}
              placeholder="password…"
              className={`rounded-full bg-white/10 px-5 py-2 outline-none border ${err ? "border-red-400 animate-pulse" : "border-white/20"}`}
            />
            <GlowButton size="sm">open</GlowButton>
          </form>
          <Link to="/welcome" className="mt-8 font-hand opacity-60 underline">back home</Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen px-6 py-20 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 1.2 }}
          className="max-w-2xl w-full"
        >
          <GlassCard
            warm
            className="px-10 py-14"
            style={{ background: "oklch(0.95 0.04 80 / 0.92)", color: "oklch(0.22 0.06 295)" }}
          >
            <p className="font-hand text-xl opacity-70">dear eshi,</p>
            <div className="mt-6 space-y-4 font-hand text-2xl leading-relaxed">
              <p>i know you’re tired. i know it’s been a lot. i see it.</p>
              <p>
                you carry so much without ever putting it down your studies, your people,
                your own quiet weather  and you still find time to be kind. that’s a soft
                kind of strength most people will never have.
              </p>
              <p>
                you don’t have to be the smartest, the fastest, the most put-together version
                of you tonight. you just have to be here. and you are. that’s enough.
              </p>
              <p>
                proud of you for the parts no one claps for. the small wins. the times you
                got up. the times you stayed up. the times you didn’t give up on yourself.
              </p>
              <p>if it ever gets too heavy, this little corner is yours. always.orr aapka ayyu to haii hii😁</p>
            </div>
            {/* <p className="mt-10 font-hand text-2xl">,<br />— Aapka Ayyu😁 🤍</p> */}
            <p className="mt-2 font-hand opacity-60">p.s. drink some water, mahh para bachhaw🫂.</p>
          </GlassCard>

          <div className="mt-10 flex justify-center gap-3">
            <Link to="/goodnight"><GlowButton variant="warm">goodnight 🌙</GlowButton></Link>
            <Link to="/welcome"><GlowButton variant="ghost">home</GlowButton></Link>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
