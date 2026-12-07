import { motion } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";

interface BirthdayChapterProps {
  onComplete?: () => void;
}

export default function BirthdayChapter({ onComplete }: BirthdayChapterProps) {
  const { completeChapter } = useProgressStore();

  const handleComplete = () => {
    completeChapter("birthday");
    onComplete?.();
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-text-primary mb-4">Happy Birthday, Yasmine!</h1>
        <p className="text-lg text-text-muted italic max-w-xl mx-auto leading-relaxed">
          To my beautiful Sugar, Happy Birthday! Thank you for existing. Today, I present you with a little world filled with love, made especially for you.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-galaxy-800/50 border border-white/10 rounded-2xl p-6 md:p-8"
      >
        <h2 className="text-xl font-semibold text-text-primary mb-4">A letter for you</h2>
        <p className="text-text-muted leading-relaxed text-sm md:text-base">
          For me, this isn't just another day. It's the beginning of another year in the life of the person I love most, the girl who holds such a precious place in my heart.
        </p>
        <p className="text-text-muted leading-relaxed text-sm md:text-base mt-3">
          My Yasmine, this day is yours. Everything beautiful belongs to you today, and I wish us not just a hundred more years together, but a lifetime of beautiful moments.
        </p>
        <p className="text-text-muted leading-relaxed text-sm md:text-base mt-3">
          Happy Birthday, my Sugar. ❤️
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-galaxy-800/50 border border-white/10 rounded-2xl p-6 md:p-8"
      >
        <h2 className="text-xl font-semibold text-text-primary mb-4">What I love about you</h2>
        <p className="text-text-muted leading-relaxed text-sm md:text-base">
          I could never choose just one favorite thing about my Yasmine, because to me, you're the most perfect girl. But if I had to choose, it would definitely be your kindness towards me. The way you put my feelings first, even when I keep telling you to do the opposite, means more than I can explain. ❤️
        </p>
      </motion.div>

      <div className="pt-8">
        <button
          onClick={handleComplete}
          className="px-6 py-3 bg-rose-300 text-galaxy-950 rounded-xl font-semibold shadow-lg flex items-center gap-2"
        >
          Mark chapter complete &rarr;
        </button>
      </div>
    </div>
  );
}
