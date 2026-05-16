import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export function MoonNav() {
  const navigate = useNavigate();
  const [count, setCount] = useState(() => {
    if (typeof window === "undefined") return 0;
    return Number(sessionStorage.getItem("moonClicks") ?? 0);
  });

  const click = () => {
    const next = count + 1;
    setCount(next);
    sessionStorage.setItem("moonClicks", String(next));
    if (next >= 5) {
      sessionStorage.setItem("letterUnlocked", "1");
      navigate({ to: "/letter" });
    }
  };

  return (
    <button
      onClick={click}
      className="fixed top-4 left-4 z-50 text-3xl transition-transform hover:scale-125 hover:rotate-12"
      style={{ filter: "drop-shadow(0 0 12px oklch(0.92 0.08 90 / 0.8))" }}
      aria-label="Moon"
      title="Hmm... I wonder what happens if you click me a few times."
    >
      🌙
    </button>
  );
}
