import { motion } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";
import { ALL_TRACKS, SPECIAL_TRACK } from "../../data/tracks";

interface MusicCollectionProps {
  onComplete?: () => void;
}

export default function MusicCollection({ onComplete }: MusicCollectionProps) {
  const { completeChapter } = useProgressStore();

  const handleComplete = () => {
    completeChapter("music");
    onComplete?.();
  };

  return (
    <div className="space-y-6 py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-text-primary mb-2">Music Collection</h1>
        <p className="text-text-muted">
          Ten favorite tracks, plus our special song — all in your floating player.
        </p>
      </motion.div>

      <div className="space-y-2">
        {ALL_TRACKS.map((track, i) => (
          <motion.div
            key={track.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4 px-4 py-3 bg-white/5 border border-white/10 rounded-xl"
          >
            <span className="w-6 text-center text-text-muted font-mono">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-text-primary">{track.title}</div>
              <div className="text-xs text-text-muted">{track.artist}</div>
            </div>
            <a
              href={track.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-white text-xs"
            >
              Open on YouTube →
            </a>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 pt-4 border-t border-white/10"
      >
        <h2 className="text-sm font-medium text-text-primary mb-2">Special song — default in player</h2>
        <div className="flex items-center gap-3 px-4 py-3 bg-rose-300/10 border border-rose-300/20 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-rose-300 flex items-center justify-center text-xs font-bold">
            {SPECIAL_TRACK.id.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-sm text-text-primary">{SPECIAL_TRACK.title}</div>
            <div className="text-xs text-text-muted">{SPECIAL_TRACK.artist}</div>
          </div>
          <a
            href={SPECIAL_TRACK.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-rose-300 hover:text-white"
          >
            Open on YouTube →
          </a>
        </div>
      </motion.div>

      <button
        onClick={handleComplete}
        className="px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg w-fit"
      >
        Mark chapter complete &rarr;
      </button>
    </div>
  );
}
