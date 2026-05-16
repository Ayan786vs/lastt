import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  "Reminder: I'm proudd of uhh mah cutooo.🫂 🤍",
  "Take a deep breath bachuuu.🫂",
  "Ayyu believes in uhh.🫂",
  "Your effort matters.🫂",
  "Sip some water 🍵🫂",
  "You’re doing better than you think eshii.🫂",
  "Rest is productive too eshuu.🫂",
  "One thing at a time cutooo.🫂",
];

export function FloatingReminders() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    const show = () => {
      setMsg(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
      setTimeout(() => setMsg(null), 5500);
    };
    const t1 = setTimeout(show, 12000);
    const t2 = setInterval(show, 45000);
    return () => { clearTimeout(t1); clearInterval(t2); };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-50 max-w-xs">
      <AnimatePresence>
        {msg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="glass rounded-2xl px-5 py-3 font-hand text-lg"
          >
            {msg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
