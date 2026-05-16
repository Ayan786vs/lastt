import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Soft royalty-free ambient loop
const SRC = "https://cdn.pixabay.com/audio/2022/10/30/audio_347b2ab06f.mp3";

export function AmbientAudio() {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const a = new Audio(SRC);
    a.loop = true; a.volume = 0.25;
    ref.current = a;
    return () => { a.pause(); ref.current = null; };
  }, []);

  const toggle = () => {
    const a = ref.current; if (!a) return;
    if (on) { a.pause(); setOn(false); }
    else { a.play().catch(() => {}); setOn(true); }
  };

  return (
    <button
      onClick={toggle}
      className="glass fixed top-4 right-4 z-50 rounded-full p-3 transition-transform hover:scale-110"
      aria-label={on ? "Mute ambient music" : "Play ambient music"}
    >
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
