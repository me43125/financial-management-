import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, ArrowLeft, Heart, Lock, Sparkles } from "lucide-react";
import { useProgressStore } from "../../store/progressStore";
import { LETTERS } from "../../data/letters";

interface LettersChapterProps {
  onComplete?: () => void;
}

interface LetterEnvelopeProps {
  letter: typeof LETTERS[number];
  onOpen: (id: string) => void;
  locked: boolean;
}

function LetterEnvelope({ letter, onOpen, locked }: LetterEnvelopeProps) {
  return (
      <motion.div
      key={letter.id}
      whileHover={{ y: -4 }}
      className="group relative cursor-pointer"
      onClick={() => !locked && onOpen(letter.id)}
    >
      <div
        className={`rounded-2xl p-6 text-center border transition-colors ${
          locked
            ? "bg-galaxy-800/30 border-white/5 text-text-muted opacity-60"
            : "bg-galaxy-800/60 border-white/10 text-text-primary hover:border-rose-300/50"
        }`}
      >
        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-rose-300 group-hover:text-galaxy-950 transition-all">
          <MailOpen size={24} fill={locked ? "currentColor" : "white"} />
        </div>
        <h3 className="text-sm font-medium">{letter.title}</h3>
        <p className="text-[11px] text-text-muted mt-1">
          {locked ? <><Lock size={14} className="mr-1" />Locked</> : "Tap to open"}
        </p>
      </div>
    </motion.div>
  );
}

export default function LettersChapter({ onComplete }: LettersChapterProps) {
  const { completeChapter, discoverStar, collectReward } = useProgressStore();
  const [openLetterId, setOpenLetterId] = useState<string | null>(null);
  const [newlyUnlocked, setNewlyUnlocked] = useState<string[]>([]);

  // Unlock progression: opening certain letters unlocks others
  const unlockMap: Record<string, string[]> = {
    "miss-me": ["smile"],
    "sad": ["doubt"],
    "smile": ["birthday"],
    "doubt": [],
    "birthday": [],
  };

  const handleOpen = (id: string) => {
    setOpenLetterId(id);
    discoverStar("letter-opened");
    collectReward("letter");

    // Unlock subsequent letters
    const toUnlock = unlockMap[id] || [];
    const newly = toUnlock.filter((lid) => {
      const letter = LETTERS.find((l) => l.id === lid);
      return letter && !letter.unlocked;
    });
    if (newly.length > 0) {
      setNewlyUnlocked(newly);
      // Mark them unlocked in data (mutate for session)
      newly.forEach((lid) => {
        const letter = LETTERS.find((l) => l.id === lid);
        if (letter) letter.unlocked = true;
      });
    }
  };

  const handleBack = () => setOpenLetterId(null);
  const handleComplete = () => {
    completeChapter("letters");
    onComplete?.();
  };

  const available = LETTERS.filter((l) => l.unlocked);
  const hidden = LETTERS.filter((l) => !l.unlocked);

  if (openLetterId) {
    const letter = LETTERS.find((l) => l.id === openLetterId);
    if (!letter) return null;
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-4">
        <button onClick={handleBack} className="mb-6 text-text-muted hover:text-white">
          <ArrowLeft size={20} /> Back
        </button>
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-full max-w-md"
        >
          <div className="absolute inset-0 bg-rose-300/20 rounded-2xl blur-[40px]" />
          <div className="relative bg-galaxy-800/80 border border-white/20 rounded-2xl p-8 text-center backdrop-blur-sm shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 border border-white/20">
              <MailOpen size={32} fill="white" />
            </div>
            <h2 className="text-xl font-bold text-text-primary mb-3">{letter.title}</h2>
            <div className="text-text-muted leading-relaxed text-sm md:text-base whitespace-pre-line">
              {letter.body}
            </div>
            <div className="mt-6 flex justify-center">
              <Heart size={18} className="text-rose-400 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Letters from Me</h1>
        <p className="text-text-muted">
          Open envelopes when you need them. Some are here now; others unlock as you explore.
        </p>
      </div>

      {newlyUnlocked.length > 0 && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="px-4 py-3 bg-gold-300/10 border border-gold-300/30 rounded-xl text-gold-700 text-sm flex items-center gap-2"
          >
            <Sparkles size={16} /> New letter unlocked!
          </motion.div>
        </AnimatePresence>
      )}

      <div className="grid gap-4">
        {available.map((letter) => (
          <LetterEnvelope key={letter.id} letter={letter} onOpen={handleOpen} locked={false} />
        ))}
      </div>

      {hidden.length > 0 && (
        <div className="mt-2">
          <h3 className="text-xs font-medium text-lavender-300 uppercase tracking-wider mb-3">
            Hidden letters — discover them as you explore
          </h3>
          <div className="grid gap-3">
            {hidden.map((letter) => (
              <LetterEnvelope key={letter.id} letter={letter} onOpen={handleOpen} locked={true} />
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleComplete}
        className="px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg w-fit mt-4"
      >
        Mark chapter complete &rarr;
      </button>
    </div>
  );
}
