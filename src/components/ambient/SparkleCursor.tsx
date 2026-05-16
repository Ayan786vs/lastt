import { useEffect, useRef, useState } from "react";

interface Sparkle { id: number; x: number; y: number; }

export function SparkleCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<Sparkle[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let last = 0;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const now = performance.now();
      if (now - last < 40) return;
      last = now;
      const id = ++idRef.current;
      setTrail((t) => [...t.slice(-12), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setTrail((t) => t.filter((s) => s.id !== id)), 800);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform"
        style={{ left: pos.x, top: pos.y }}
      >
        <div className="h-5 w-5 rounded-full border border-white/70 bg-white/10 backdrop-blur-sm" />
      </div>
      {trail.map((s) => (
        <div
          key={s.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 text-[color:var(--moon)]"
          style={{
            left: s.x, top: s.y,
            animation: "twinkle 0.8s ease-out forwards",
            textShadow: "0 0 8px oklch(0.92 0.08 90 / 0.9)",
            fontSize: 12,
          }}
        >✦</div>
      ))}
    </div>
  );
}
