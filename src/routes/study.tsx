import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/ambient/PageTransition";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { Play, Pause, RotateCcw, Plus, Check, Trash2 } from "lucide-react";

export const Route = createFileRoute("/study")({
  head: () => ({ meta: [{ title: "Study Mode 📚 · Eshi’s Space" }] }),
  component: Study,
});

const POPUPS = [
  "Drink water mahh para bachhaw 🍵",
  "Proud of you for focusing, mahh eshiiii.",
  "Slow progress still counts, mahh eshiiii.",
  "Stretch your shoulders ✨",
  "You’re doing amazing, mahh eshiiii.",
];

function useLocalStorage<T>(key: string, initial: T) {
  const [v, setV] = useState<T>(() => {
    if (typeof window === "undefined") return initial;
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) as T : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { } }, [key, v]);
  return [v, setV] as const;
}

type Task = { id: number; text: string; done: boolean };

function Study() {
  const [secs, setSecs] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [tasks, setTasks] = useLocalStorage<Task[]>("eshi-tasks", []);
  const [draft, setDraft] = useState("");
  const [popup, setPopup] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingMusic, setPlayingMusic] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs((s) => (s <= 1 ? switchMode() : s - 1)), 1000);
    return () => clearInterval(t);
    // eslint-disable-next-line
  }, [running]);

  useEffect(() => {
    const t = setInterval(() => {
      setPopup(POPUPS[Math.floor(Math.random() * POPUPS.length)]);
      setTimeout(() => setPopup(null), 4500);
    }, 25000);
    return () => clearInterval(t);
  }, []);

  function switchMode() {
    const next = mode === "focus" ? "break" : "focus";
    setMode(next);
    return next === "focus" ? 25 * 60 : 5 * 60;
  }

  const min = String(Math.floor(secs / 60)).padStart(2, "0");
  const sec = String(secs % 60).padStart(2, "0");

  const toggleMusic = () => {
    if (!audioRef.current) {
      const a = new Audio("https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3");
      a.loop = true; a.volume = 0.35;
      audioRef.current = a;
    }
    if (playingMusic) { audioRef.current.pause(); setPlayingMusic(false); }
    else { audioRef.current.play().catch(() => { }); setPlayingMusic(true); }
  };

  const addTask = () => {
    if (!draft.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: draft.trim(), done: false }]);
    setDraft("");
  };

  return (
    <PageTransition>
      <div className="relative min-h-screen px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="font-hand text-xl opacity-70">cozy desk · lamp on · vibes loaded</p>
            <h1 className="font-serif italic text-5xl md:text-6xl">study mode 🕯️</h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <GlassCard className="text-center">
              <p className="font-hand text-2xl opacity-80">{mode === "focus" ? "focus 🌷" : "soft break ☕"}</p>
              <div
                className="my-6 font-serif text-8xl tabular-nums"
                style={{ textShadow: "0 0 30px oklch(0.85 0.10 320 / 0.4)" }}
              >{min}:{sec}</div>
              <div className="flex justify-center gap-3 flex-wrap">
                <GlowButton onClick={() => setRunning(!running)}>
                  {running ? <Pause className="inline mr-2" size={18} /> : <Play className="inline mr-2" size={18} />}
                  {running ? "pause" : "start"}
                </GlowButton>
                <GlowButton variant="ghost" onClick={() => { setRunning(false); setSecs(mode === "focus" ? 1500 : 300); }}>
                  <RotateCcw className="inline mr-2" size={18} />reset
                </GlowButton>
                <GlowButton variant="warm" onClick={toggleMusic}>
                  {playingMusic ? "🔇 mute lofi" : "🎵 play lofi"}
                </GlowButton>
              </div>
            </GlassCard>

            <GlassCard>
              <p className="font-hand text-2xl mb-4">tonight’s tiny list 📝</p>
              <div className="flex gap-2 mb-4">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTask()}
                  placeholder="one small thing…"
                  className="flex-1 rounded-full bg-white/10 px-4 py-2 outline-none placeholder:opacity-50 border border-white/15"
                />
                <button onClick={addTask} className="rounded-full bg-white/15 p-2 hover:bg-white/25">
                  <Plus size={18} />
                </button>
              </div>
              <ul className="space-y-2 max-h-72 overflow-auto">
                {tasks.length === 0 && <li className="font-hand opacity-60">empty — that’s okay too.</li>}
                {tasks.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2">
                    <button
                      onClick={() => setTasks(tasks.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}
                      className={`h-6 w-6 rounded-full border border-white/30 flex items-center justify-center ${t.done ? "bg-[color:var(--pink-soft)]" : ""}`}
                    >
                      {t.done && <Check size={14} className="text-[color:var(--night)]" />}
                    </button>
                    <span className={`flex-1 font-hand text-lg ${t.done ? "line-through opacity-50" : ""}`}>{t.text}</span>
                    <button onClick={() => setTasks(tasks.filter(x => x.id !== t.id))} className="opacity-50 hover:opacity-100">
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          <div className="mt-10 text-center">
            <Link to="/welcome"><GlowButton variant="ghost">← home</GlowButton></Link>
          </div>
        </div>

        <AnimatePresence>
          {popup && (
            <motion.div
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}
              className="glass fixed bottom-24 right-6 rounded-2xl px-5 py-3 font-hand text-lg z-50"
            >{popup}</motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
