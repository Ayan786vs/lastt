import { useEffect, useState } from "react";

export function TypewriterText({
  text,
  speed = 60,
  className,
  onDone,
}: {
  text: string;
  speed?: number;
  className?: string;
  onDone?: () => void;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= text.length) {
      onDone?.();
      return;
    }
    const t = setTimeout(() => setI(i + 1), speed);
    return () => clearTimeout(t);
  }, [i, text, speed, onDone]);
  return <span className={`caret ${className ?? ""}`}>{text.slice(0, i)}</span>;
}
