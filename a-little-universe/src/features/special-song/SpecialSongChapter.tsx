import { motion } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";
import { SPECIAL_TRACK } from "../../data/tracks";

interface SpecialSongChapterProps {
  onComplete?: () => void;
}

export default function SpecialSongChapter({ onComplete }: SpecialSongChapterProps) {
  const { completeChapter } = useProgressStore();

  const handleComplete = () => {
    completeChapter("song");
    onComplete?.();
  };

  return (
    <div className="space-y-8 py-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-20 h-20 rounded-full bg-rose-300/20 border border-rose-300/30 flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">🎵</span>
        </div>
        <h1 className="text-2xl font-bold text-text-primary">{SPECIAL_TRACK.title}</h1>
        <p className="text-lg text-text-muted italic">{SPECIAL_TRACK.artist}</p>
        <p className="text-text-muted leading-relaxed max-w-xl mx-auto mt-4">
          It's the melody. There's something about it that reminds me of you, and whenever I hear it, you're the first person who comes to mind.
        </p>
      </motion.div>

      <div className="bg-galaxy-800/50 border border-white/10 rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center text-xs font-bold">
            {SPECIAL_TRACK.id.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-sm font-medium text-text-primary">{SPECIAL_TRACK.title}</div>
            <div className="text-xs text-text-muted">{SPECIAL_TRACK.artist}</div>
          </div>
        </div>
        <a
          href={SPECIAL_TRACK.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-text-primary hover:bg-white/20 transition-colors"
        >
          <span className="text-xs text-text-muted">Open on YouTube</span>
          <span className="text-xs">→</span>
        </a>
        <p className="mt-3 text-[11px] text-text-muted">
          This song is also the default track in your floating music player.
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
