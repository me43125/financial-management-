import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCw,
  Trash2,
  CheckCircle,
  Image as LucideImage,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useProgressStore } from "../../store/progressStore";
import { loadImage, releaseImage, resizeImage } from "../../lib/image/loadImage";

type Difficulty = "easy" | "medium" | "hard";
const GRID: Record<Difficulty, number> = { easy: 3, medium: 4, hard: 5 };

interface PuzzlePiece {
  id: string;
  correctIndex: number;
}

interface PhotoPuzzlesProps {
  onComplete?: () => void;
}

export default function PhotoPuzzles({ onComplete }: PhotoPuzzlesProps) {
  const { completeChapter, collectReward, discoverStar } = useProgressStore();
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [selectedGridIndex, setSelectedGridIndex] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [showCaption, setShowCaption] = useState(false);
  const [caption, setCaption] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const imgRef = useRef<HTMLImageElement | null>(null);

  const n = GRID[difficulty];

  useEffect(() => {
    if (imageUrl) {
      const img = new Image();
      img.onload = () => {
        imgRef.current = img;
        initPuzzle();
      };
      img.onerror = () => setError("Could not load that image.");
      img.src = imageUrl;
    }
  }, [imageUrl]);

  const initPuzzle = () => {
    const total = n * n;
    const arr: PuzzlePiece[] = Array.from({ length: total }, (_, i) => ({ id: `p-${i}`, correctIndex: i }));
    for (let i = 0; i < total * 3; i++) {
      const a = Math.floor(Math.random() * total);
      const b = Math.floor(Math.random() * total);
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    setPieces(arr);
    setSelectedGridIndex(null);
    setSolved(false);
    setShowCaption(false);
    setCaption("");
    setSaved(false);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setError("Please select an image file.");
      return;
    }
    setError("");
    setFile(f);
    setLoading(true);
    loadImage(f)
      .then((loaded) => {
        imgRef.current = loaded.img;
        return resizeImage(loaded.img, 500).then((canvas) => ({ canvas, loaded }));
      })
      .then(({ canvas, loaded }) => {
        const url = canvas.toDataURL("image/jpeg", 0.85);
        setImageUrl(url);
        releaseImage(loaded.url);
      })
      .catch(() => setError("Failed to process image."))
      .finally(() => setLoading(false));
  };

  const swapAdjacent = (fromIndex: number, dir: "up" | "down" | "left" | "right") => {
    if (solved) return;
    const row = Math.floor(fromIndex / n);
    const col = fromIndex % n;
    let toIndex: number | null = null;

    if (dir === "up" && row > 0) toIndex = fromIndex - n;
    if (dir === "down" && row < n - 1) toIndex = fromIndex + n;
    if (dir === "left" && col > 0) toIndex = fromIndex - 1;
    if (dir === "right" && col < n - 1) toIndex = fromIndex + 1;

    if (toIndex === null) return;

    setPieces((prev) => {
      const next = [...prev];
      [next[fromIndex], next[toIndex]] = [next[toIndex], next[fromIndex]];
      return next;
    });
    setSelectedGridIndex(null);
    checkSolved();
  };

  const selectPiece = (index: number) => {
    setSelectedGridIndex(index);
  };

  const checkSolved = () => {
    const ok = pieces.every((p, i) => p.correctIndex === i);
    if (ok && !solved) {
      setSolved(true);
      discoverStar("photo-puzzle");
      collectReward("puzzle-flower");
      setTimeout(() => setShowCaption(true), 600);
    }
  };

  const tileSize = 90;
  const getPosition = (index: number) => {
    const col = index % n;
    const row = Math.floor(index / n);
    return {
      bgX: `-${col * tileSize}px`,
      bgY: `-${row * tileSize}px`,
    };
  };

  const handleSaveCaption = () => {
    setSaved(true);
    completeChapter("photos");
    onComplete?.();
  };

  const selectedPieceNumber = selectedGridIndex
    ? pieces[selectedGridIndex]?.correctIndex + 1
    : null;

  const reset = () => {
    setFile(null);
    setImageUrl(null);
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    setPieces([]);
    setSolved(false);
    setShowCaption(false);
    setCaption("");
    setSaved(false);
    setSelectedGridIndex(null);
    setError("");
  };

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Photo Memories</h1>
        <p className="text-text-muted">
          Choose a photo, pick a difficulty, tap a piece by its number, then tap an arrow to move it. Your photo never leaves your device.
        </p>
      </div>

      {!file && (
        <div className="bg-galaxy-800/50 border border-white/10 rounded-2xl p-8 text-center">
          <label className="cursor-pointer flex flex-col items-center gap-3">
            <LucideImage size={40} className="text-text-muted" />
            <span className="text-sm text-text-primary">Choose a photo from your phone</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
          </label>
          <p className="text-[11px] text-text-muted mt-2 max-w-xs mx-auto">
            Photos are processed locally and are not saved or uploaded. You may need to choose again after refreshing.
          </p>
        </div>
      )}

      {file && imageUrl && imgRef.current && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-text-muted truncate max-w-md">{file.name}</p>
              <p className="text-[10px] text-text-muted">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
            <div className="flex gap-2">
              {["easy", "medium", "hard"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d as Difficulty)}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    difficulty === d ? "bg-rose-300 text-galaxy-950" : "bg-white/10 text-text-primary hover:bg-white/20"
                  }`}
                >
                  {d[0].toUpperCase() + d.slice(1)} ({GRID[d as Difficulty]}×{GRID[d as Difficulty]})
                </button>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-lavender-300 text-center max-w-xs mx-auto">
            Each piece shows its number. Tap that number, then tap an arrow.
          </p>

          <div className="relative">
            <div
              className="bg-white/5 border border-white/10 rounded-xl overflow-hidden shadow-lg mx-auto"
              style={{ width: n * tileSize, height: n * tileSize, maxWidth: "100%", touchAction: "none" }}
            >
              <div className="grid" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                {pieces.map((piece, currentIndex) => {
                  const pos = getPosition(piece.correctIndex);
                  const isSelected = selectedGridIndex === currentIndex;
                  return (
                    <div
                      key={currentIndex}
                      onClick={() => selectPiece(currentIndex)}
                      className={`aspect-square bg-center bg-cover border border-white/20 ${
                        solved ? "opacity-60" : ""
                      } ${isSelected ? "ring-8 ring-rose-300 drop-shadow-[0_0_30px_rgba(242,185,208,1)] bg-white/40 relative" : "relative"} ${currentIndex === piece.correctIndex ? "opacity-95" : "opacity-85"}`}
                      style={{
                        backgroundImage: `url(${imageUrl})`,
                        backgroundPosition: `${pos.bgX} ${pos.bgY}`,
                        backgroundSize: `${n * tileSize}px ${n * tileSize}px`,
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          selectPiece(currentIndex);
                        }
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex items-center justify-center w-full h-full text-[11px] font-bold text-white drop-shadow-[0_0_6px_rgba(0,0,0,0.8)]">
                          {currentIndex + 1}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white bg-black/60">
                          Position #{currentIndex + 1} selected → use arrows
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {loading && (
              <div className="absolute inset-0 bg-galaxy-950/80 flex items-center justify-center z-10">
                Processing…
              </div>
            )}
          </div>

          {error && <p className="text-sm text-rose-300">{error}</p>}

          {/* D-pad arrow controls */}
          {selectedGridIndex !== null && !solved && (
            <div className="flex flex-col items-center gap-4">
              <p className="text-[11px] text-lavender-300">
                Moving piece #{selectedPieceNumber ?? "?"} — tap an arrow:
              </p>
              <div className="grid grid-cols-3 gap-2 w-44 max-w-xs">
                <div />
                <button
                  onClick={() => swapAdjacent(selectedGridIndex, "up")}
                  className="flex items-center justify-center w-12 h-12 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 active:scale-95 transition-all"
                >
                  <ArrowUp size={20} fill="currentColor" />
                </button>
                <div />
                <button
                  onClick={() => swapAdjacent(selectedGridIndex, "left")}
                  className="flex items-center justify-center w-12 h-12 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 active:scale-95 transition-all"
                >
                  <ArrowLeft size={20} fill="currentColor" />
                </button>
                <button
                  onClick={() => swapAdjacent(selectedGridIndex, "right")}
                  className="flex items-center justify-center w-12 h-12 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 active:scale-95 transition-all"
                >
                  <ArrowRight size={20} fill="currentColor" />
                </button>
                <div />
                <button
                  onClick={() => swapAdjacent(selectedGridIndex, "down")}
                  className="flex items-center justify-center w-12 h-12 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 active:scale-95 transition-all"
                >
                  <ArrowDown size={20} fill="currentColor" />
                </button>
              </div>
              <button
                onClick={() => setSelectedGridIndex(null)}
                className="text-xs text-text-muted hover:text-white underline mt-2"
              >
                Deselect piece
              </button>
            </div>
          )}

          {!solved && selectedGridIndex === null && (
            <button
              onClick={initPuzzle}
              className="px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-text-sm text-text-primary hover:bg-white/20 mx-auto"
            >
              <RotateCw size={16} /> Reshuffle
            </button>
          )}
        </div>
      )}

      {solved && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gold-300/10 border border-gold-300/30 rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-3 animate-bounce">🎉</div>
            <h2 className="text-xl font-bold text-gold-700 mb-2">Puzzle complete!</h2>
            <p className="text-sm text-gold-800/90 mb-4">
              You solved it. Here's your memory, whole again.
            </p>
            <img
              src={imageUrl!}
              alt="Completed puzzle"
              className="w-32 h-32 rounded-xl mx-auto mb-4 object-cover border border-white/20 shadow-lg"
            />
          </motion.div>
        </AnimatePresence>
      )}

      {solved && showCaption && !saved && (
        <div className="bg-galaxy-800/60 border border-white/10 rounded-2xl p-5">
          <h3 className="text-sm font-medium text-text-primary mb-3">Add a caption</h3>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="A few words about this memory…"
            rows={3}
            className="w-full px-3 py-2 bg-galaxy-950 border border-white/10 rounded-lg text-text-primary focus:border-rose-300 outline-none mb-3"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSaveCaption}
              className="flex-1 py-2 bg-text-primary text-galaxy-950 rounded-lg font-semibold"
            >
              <CheckCircle size={16} /> Save caption
            </button>
            <button
              onClick={() => {
                setShowCaption(false);
                completeChapter("photos");
                onComplete?.();
              }}
              className="flex-1 py-2 bg-white/10 border border-white/10 rounded-lg text-text-primary font-semibold"
            >
              Skip
            </button>
          </div>
        </div>
      )}

      {saved && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 py-3 bg-text-primary text-galaxy-950 rounded-xl text-sm font-semibold flex items-center gap-2 mx-auto"
        >
          <CheckCircle size={16} /> Caption saved locally.
        </motion.div>
      )}

      <button
        onClick={reset}
        className="px-6 py-3 bg-white/10 border border-white/10 rounded-xl text-text-primary hover:bg-white/20 transition-colors w-fit mx-auto"
      >
        <Trash2 size={18} /> Choose another photo
      </button>
    </div>
  );
}
