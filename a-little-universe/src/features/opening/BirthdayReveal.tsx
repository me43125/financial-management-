import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "../../store/appStore";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const WELCOME =
  "To my beautiful Sugar, Happy Birthday! Thank you for existing. Today, I present you with a little world filled with love, made especially for you.";

export default function BirthdayReveal() {
  const { setScreen, setRevealSeen } = useAppStore();
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"title" | "welcome" | "galaxy">("title");

  useEffect(() => {
    const t = setTimeout(() => {
      setStage("welcome");
    }, reducedMotion ? 400 : 1200);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  useEffect(() => {
    const t = setTimeout(() => {
      setRevealSeen(true);
      setStage("galaxy");
    }, reducedMotion ? 800 : 3000);
    return () => clearTimeout(t);
  }, [stage === "welcome", reducedMotion, setRevealSeen]);

  if (stage === "galaxy") {
    setScreen("galaxy");
    return null;
  }

  return (
    <div className="min-h-screen w-full bg-galaxy-950 text-text-primary flex flex-col items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full"
        />
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.3 : 0.8 }}
        className="text-center px-6 z-10"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: reducedMotion ? 0.3 : 0.8 }}
          className="text-4xl md:text-6xl font-bold text-text-primary tracking-tight mb-6"
        >
          Happy Birthday, Yasmine!
        </motion.h1>
        {stage === "welcome" && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: reducedMotion ? 0.3 : 0.8 }}
            className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed italic"
          >
            {WELCOME}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
