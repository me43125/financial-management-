import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAppStore } from "../../store/appStore";
import { PROJECT_CONFIG } from "../../data/projectConfig";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const LOGS = [
  "> project.initialize()",
  "[ OK ] Loading application modules",
  "[ OK ] Checking runtime environment",
  "[ OK ] Mounting local experience",
  "[ OK ] Loading content manifest",
  "[ OK ] Preparing interactive scene",
  "[ OK ] Initializing rendering engine",
  "[ OK ] Verifying local storage",
  "[ OK ] All systems ready",
  "",
  "Process completed successfully.",
];

export default function TerminalSequence() {
  const { setScreen } = useAppStore();
  const reducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const total = LOGS.length;
    const duration = PROJECT_CONFIG.terminalDurationMs;
    const interval = duration / total;
    let i = 0;

    const tick = () => {
      if (i < total) {
        setVisibleCount(i + 1);
        i++;
      } else {
        setDone(true);
        clearInterval(timer);
      }
    };

    tick();
    const timer = setInterval(tick, interval);
    const finishTimer = setTimeout(() => {
      setDone(true);
      clearInterval(timer);
    }, duration + 500);
    const advanceTimer = setTimeout(() => {
      setScreen("galaxy");
    }, duration + 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(finishTimer);
      clearTimeout(advanceTimer);
    };
  }, []);

  const handleSkip = () => {
    setScreen("galaxy");
  };

  return (
    <div className="min-h-screen w-full bg-[#0d1117] text-[#c9d1d9] flex flex-col overflow-hidden">
      <div className="flex flex-col h-full w-full border-b border-slate-700 bg-[#161b22]">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-slate-700 bg-[#161b22]">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <div className="ml-auto text-[10px] font-mono text-slate-500">
            project.initialize() &bull; v1.0.0
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4 md:p-6 font-mono text-sm leading-relaxed">
          {LOGS.slice(0, visibleCount).map((line, i) => {
            const isOk = line.startsWith("[ OK ]");
            const isCmd = line.startsWith(">");
            const isDone = line === "Process completed successfully.";
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: reducedMotion ? 0 : 0.15 }}
                className={`mb-2 ${
                  isCmd
                    ? "text-[#58a6ff]"
                    : isOk
                    ? "text-[#3fb950]"
                    : isDone
                    ? "text-[#ff7b72]"
                    : ""
                }`}
              >
                {line}
              </motion.div>
            );
          })}
          <div className="mt-4 flex items-center gap-2 text-[#58a6ff] animate-blink">
            <span className="w-1 h-1 rounded-full bg-[#58a6ff]" /> &gt; _
          </div>
        </div>
      </div>
      <div className="px-4 py-3 border-t border-slate-700 bg-[#161b22] flex justify-between items-center">
        <span className="text-xs text-slate-500 font-mono">
          Local experience &bull; {PROJECT_CONFIG.releaseDate}
        </span>
        {!done ? (
          <button
            onClick={handleSkip}
            className="text-xs text-slate-400 hover:text-white underline transition-colors font-mono"
            aria-label="Skip initialization"
          >
            Skip
          </button>
        ) : null}
      </div>
    </div>
  );
}
