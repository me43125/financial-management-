import { motion } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";
import { Star, Sparkles, Music, Gift, Flower } from "lucide-react";

const DISCOVERIES = [
  {
    icon: <Star size={20} fill="#C9B8FF" />,
    title: "A hidden compliment star",
    body: "A quiet light in the galaxy, just for you.",
  },
  {
    icon: <Star size={20} fill="#E8CF91" />,
    title: "Sudoku defeat reference",
    body: "You beat me at Sudoku. I still haven't recovered. 🤣",
  },
  {
    icon: <Flower size={20} fill="#F2B9D0" />,
    title: "First meeting memory",
    body: "By the sea, then the garden — your face was all I saw.",
  },
  {
    icon: <span className="text-lavender-300">🦋</span>,
    title: "First nicknames",
    body: "Little One and Grandpa — our own little world.",
  },
  {
    icon: <Music size={20} fill="#E8CF91" />,
    title: "Music-related discovery",
    body: "هي دي هي — the melody reminds me of you.",
  },
  {
    icon: <Sparkles size={20} fill="#F2B9D0" />,
    title: "A hidden letter",
    body: "An envelope waits for you in Letters from Me.",
  },
  {
    icon: <span className="text-lavender-300">🦋</span>,
    title: "A garden reward",
    body: "A butterfly found its way to Our Love Tree.",
  },
  {
    icon: <Gift size={20} fill="#E8CF91" />,
    title: "A final clue",
    body: "The special star appears when chapters are complete.",
  },
];

interface TreasuresChapterProps {
  onComplete?: () => void;
}

export default function TreasuresChapter({ onComplete }: TreasuresChapterProps) {
  const { completeChapter, addTreasureProgress, treasureHuntProgress, collectReward } = useProgressStore();

  const handleComplete = () => {
    completeChapter("treasures");
    onComplete?.();
  };

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Hidden Treasures</h1>
        <p className="text-text-muted">
          Warm, playful discoveries left for you to find. Tap each to collect.
        </p>
      </div>

      <div className="grid gap-3">
        {DISCOVERIES.map((d, i) => {
          const found = treasureHuntProgress.includes(`treasure-${i}`);
          return (
            <motion.div
              key={d.title}
              whileHover={{ scale: 1.02 }}
              className="relative group cursor-pointer"
              onClick={() => {
                addTreasureProgress(`treasure-${i}`);
                collectReward("treasure");
              }}
            >
              <div className={`p-4 rounded-xl border flex items-center gap-4 transition-colors ${
                found
                  ? "bg-gold-300/20 border-gold-300 text-galaxy-950"
                  : "bg-white/5 border-white/10 text-text-primary hover:bg-white/10"
              }`}>
                <div className="w-10 h-10 rounded flex items-center justify-center shrink-0">
                  {d.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">{d.title}</div>
                  <div className="text-xs text-text-muted">{d.body}</div>
                </div>
                {!found && (
                  <span className="text-xs text-lavender-300 bg-white/10 px-2 py-1 rounded">Discover</span>
                )}
                {found && (
                  <span className="text-xs text-gold-700 bg-gold-300/20 px-2 py-1 rounded">Found</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-galaxy-800/50 border border-white/10 rounded-2xl p-5">
        <p className="text-sm text-text-muted">
          Every discovery adds a little something to Our Love Tree and the garden. Keep exploring.
        </p>
      </div>

      <button
        onClick={handleComplete}
        className="px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg w-fit"
      >
        Mark chapter complete &rarr;
      </button>
    </div>
  );
}
