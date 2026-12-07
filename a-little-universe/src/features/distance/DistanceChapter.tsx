import { motion } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";

interface DistanceChapterProps {
  onComplete?: () => void;
}

export default function DistanceChapter({ onComplete }: DistanceChapterProps) {
  const { completeChapter } = useProgressStore();

  const handleComplete = () => {
    completeChapter("distance");
    onComplete?.();
  };

  return (
    <div className="text-center space-y-8 py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-full" />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-rose-300 shadow-[0_0_20px_rgba(242,185,208,0.6)] flex items-center justify-center">
            <span className="text-2xl">⭐</span>
          </div>
          <div className="w-1 h-24 bg-white/20" />
          <div className="w-16 h-16 rounded-full bg-lavender-300 shadow-[0_0_20px_rgba(201,184,255,0.6)] flex items-center justify-center">
            <span className="text-2xl">⭐</span>
          </div>
        </div>
      </motion.div>

      <h1 className="text-2xl font-bold text-text-primary">Until Our Next Meeting…</h1>
      <p className="text-lg text-text-muted italic max-w-xl mx-auto leading-relaxed">
        No date on the calendar yet, but one thing is certain: there will be another day when the distance disappears, and I get to see you again.
      </p>

      <button
        onClick={handleComplete}
        className="px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg"
      >
        Mark chapter complete &rarr;
      </button>
    </div>
  );
}
