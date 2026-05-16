import { useMemo } from "react";

type Variant = "stars" | "tulips" | "sparkles" | "mixed";

export function ParticleField({ variant = "mixed", density = 40 }: { variant?: Variant; density?: number }) {
  const items = useMemo(() => {
    return Array.from({ length: density }).map((_, i) => {
      const r = Math.random();
      const kind: "star" | "tulip" | "sparkle" =
        variant === "stars" ? "star" :
        variant === "tulips" ? "tulip" :
        variant === "sparkles" ? "sparkle" :
        r < 0.55 ? "star" : r < 0.85 ? "sparkle" : "tulip";
      return {
        id: i,
        kind,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 6 + Math.random() * 18,
        delay: Math.random() * 6,
        dur: 6 + Math.random() * 8,
        opacity: 0.3 + Math.random() * 0.7,
      };
    });
  }, [variant, density]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((p) => {
        if (p.kind === "star") {
          return (
            <div
              key={p.id}
              className="absolute twinkle rounded-full bg-white"
              style={{
                left: `${p.left}%`, top: `${p.top}%`,
                width: p.size / 3, height: p.size / 3,
                animationDelay: `${p.delay}s`,
                opacity: p.opacity,
                boxShadow: `0 0 ${p.size}px oklch(0.95 0.05 80 / 0.7)`,
              }}
            />
          );
        }
        if (p.kind === "sparkle") {
          return (
            <div
              key={p.id}
              className="absolute twinkle"
              style={{
                left: `${p.left}%`, top: `${p.top}%`,
                animationDelay: `${p.delay}s`,
                fontSize: p.size,
                opacity: p.opacity,
              }}
            >✦</div>
          );
        }
        return (
          <div
            key={p.id}
            className="absolute float-up"
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur + 6}s`,
              fontSize: p.size + 6,
              opacity: 0.7,
            }}
          >🌷</div>
        );
      })}
    </div>
  );
}
