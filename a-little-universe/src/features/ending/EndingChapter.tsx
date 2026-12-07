import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Star as StarIcon, Heart, RotateCw } from "lucide-react";

const FINAL_LETTER =
  "And here we are, my Sugar.\n\nYou explored your universe, planted our garden, and collected little pieces of our story.\n\nBut this universe isn't finished. It has so much more waiting for us.\n\nHappy Birthday, my Yasmine.\n\nI love you, and here's to all the beautiful memories we haven't made yet. ❤️";

export default function EndingChapter() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<"intro" | "stars" | "flowers" | "constellation" | "shooting" | "letter" | "done">("intro");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("stars"), 700);
    const t2 = setTimeout(() => setPhase("flowers"), 1800);
    const t3 = setTimeout(() => setPhase("constellation"), 3000);
    const t4 = setTimeout(() => setPhase("shooting"), 4200);
    const t5 = setTimeout(() => setPhase("letter"), 5400);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  const handleReplay = () => setPhase("intro");
  const handleReturn = () => navigate("/galaxy");

  return (
    <div className="min-h-screen w-full bg-galaxy-950 text-text-primary flex flex-col items-center justify-center overflow-hidden relative p-6">
      {/* Decorative stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: Math.random() * 100,
              top: Math.random() * 100,
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              opacity: Math.random() * 0.8 + 0.2,
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {phase === "intro" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="text-6xl mb-4">✨</div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">The Birth of Our Little Universe</h1>
          </motion.div>
        )}
        {phase === "stars" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="flex gap-4 mb-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center animate-pulse">
                  <StarIcon size={16} fill="white" />
                </div>
              ))}
            </div>
            <p className="text-text-muted">The stars you unlocked begin glowing…</p>
          </motion.div>
        )}
        {phase === "flowers" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <div className="text-4xl mb-4 animate-bounce">🌷🌸🌹🌺🌻</div>
            <p className="text-text-muted">Flowers float gently into the sky…</p>
          </motion.div>
        )}
        {phase === "constellation" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <svg className="w-32 h-32 mb-4" viewBox="0 0 200 200">
              <line x1="50" y1="100" x2="100" y2="50" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <line x1="100" y1="50" x2="150" y2="100" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <line x1="150" y1="100" x2="100" y2="150" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <line x1="100" y1="150" x2="50" y2="100" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="100" cy="100" r="4" fill="white" />
              <circle cx="50" cy="100" r="4" fill="white" />
              <circle cx="150" cy="100" r="4" fill="white" />
              <circle cx="100" cy="50" r="4" fill="white" />
              <circle cx="100" cy="150" r="4" fill="white" />
            </svg>
            <p className="text-text-muted">Two stars connect — a heart-shaped constellation.</p>
          </motion.div>
        )}
        {phase === "shooting" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center relative"
          >
            <div className="absolute top-1/4 left-1/4 w-24 h-1 bg-white/40 rotate-[-45deg] animate-[shoot_1s_ease-in-out]" />
            <div className="text-4xl mb-4">☄️</div>
            <p className="text-text-muted">A shooting star crosses the scene…</p>
          </motion.div>
        )}
        {phase === "letter" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-galaxy-800/90 border border-white/20 rounded-2xl p-8 md:p-12 text-center max-w-md w-full backdrop-blur-md shadow-2xl"
          >
            <div className="w-16 h-16 rounded-full bg-rose-300/20 border border-rose-300 flex items-center justify-center mx-auto mb-4">
              <Heart size={32} fill="#F2B9D0" />
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-4">The final letter</h2>
            <p className="text-text-muted leading-relaxed text-sm md:text-base whitespace-pre-line">
              {FINAL_LETTER}
            </p>
          </motion.div>
        )}
        {phase === "done" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center text-center space-y-4"
          >
            <h2 className="text-2xl font-bold text-text-primary">The ending is yours to revisit.</h2>
            <div className="flex gap-3">
              <button
                onClick={handleReturn}
                className="px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg"
              >
                Return to My Universe
              </button>
              <button
                onClick={handleReplay}
                className="px-6 py-3 bg-white/10 border border-white/20 text-text-primary rounded-xl font-semibold shadow-lg hover:bg-white/20 transition-colors"
              >
                <RotateCw size={18} className="mr-2" />
                Replay Our Ending
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "letter" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-6 flex gap-3"
        >
          <button
            onClick={handleReplay}
            className="px-4 py-2 bg-white/10 border border-white/20 text-text-primary rounded-xl text-sm hover:bg-white/20 transition-colors"
          >
            Replay
          </button>
          <button
            onClick={handleReturn}
            className="px-4 py-2 bg-text-primary text-galaxy-950 rounded-xl text-sm font-semibold"
          >
            Return to Galaxy
          </button>
        </motion.div>
      )}
    </div>
  );
}
