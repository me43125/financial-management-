import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";
import { STAR_MESSAGES } from "../../data/starMessages";
import { Star, Heart } from "lucide-react";

interface UniverseChapterProps {
  onComplete?: () => void;
}

interface ConstellationLine {
  from: string;
  to: string;
}

// Compliment stars placed as constellations across the canvas
const STAR_POSITIONS: Record<string, { x: number; y: number }> = {
  genius: { x: 18, y: 16 },
  beautiful: { x: 46, y: 12 },
  "cutest-sugar": { x: 74, y: 18 },
  "little-one": { x: 26, y: 42 },
  "blushing-cheeks": { x: 58, y: 40 },
  "shy-first-meeting": { x: 82, y: 44 },
  "ridiculous-plan": { x: 50, y: 72 },
  "perfect-date": { x: 20, y: 64 },
};

// Constellation lines connecting some stars
const CONSTELLATIONS: ConstellationLine[] = [
  { from: "genius", to: "beautiful" },
  { from: "beautiful", to: "cutest-sugar" },
  { from: "little-one", to: "blushing-cheeks" },
  { from: "blushing-cheeks", to: "shy-first-meeting" },
  { from: "genius", to: "little-one" },
  { from: "perfect-date", to: "little-one" },
  { from: "perfect-date", to: "ridiculous-plan" },
  { from: "shy-first-meeting", to: "ridiculous-plan" },
];

export default function UniverseChapter({ onComplete }: UniverseChapterProps) {
  const { completeChapter, discoverStar, collectedRewards, collectReward } = useProgressStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [openStarId, setOpenStarId] = useState<string | null>(null);
  const [isDiscovered, setIsDiscovered] = useState<Record<string, boolean>>({});

  const isStarDiscovered = (id: string) =>
    isDiscovered[id] ?? collectedRewards.includes("universe-star");

  const handleComplete = () => {
    completeChapter("universe");
    onComplete?.();
  };

  const handleStarClick = (id: string) => {
    setOpenStarId(id);
    discoverStar(id);
    collectReward("universe-star");
    setIsDiscovered((prev) => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    let width = 0;
    let height = 0;
    let time = 0;
    let raf: number;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    window.addEventListener("resize", resize);
    resize();

    function draw() {
      time += 0.016;

      ctx.fillStyle = "#100B20";
      ctx.fillRect(0, 0, width, height);

      // Draw faint background stars (more stars for a real sky)
      const bgCount = Math.min(500, Math.floor((width * height) / 1800));
      ctx.fillStyle = "#F8F4FF";
      for (let i = 0; i < bgCount; i++) {
        const x = ((i * 137.5) % width);
        const y = ((i * 73.1) % height);
        const size = Math.random() * 1.6 + 0.2;
        const alpha = 0.2 + 0.8 * Math.sin(time * 0.02 + i * 0.7);
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Occasionally add brighter twinkling stars
      if (Math.random() < 0.03) {
        const bx = Math.random() * width;
        const by = Math.random() * height;
        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, 30);
        grad.addColorStop(0, "rgba(255, 255, 255, 0.6)");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, 30, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw constellation lines
      ctx.strokeStyle = "rgba(201, 184, 255, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      CONSTELLATIONS.forEach(({ from, to }) => {
        const a = STAR_POSITIONS[from];
        const b = STAR_POSITIONS[to];
        if (!a || !b) return;
        const ax = (a.x / 100) * width;
        const ay = (a.y / 100) * height;
        const bx = (b.x / 100) * width;
        const by = (b.y / 100) * height;
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
      });
      ctx.stroke();

      // Draw compliment stars
      Object.entries(STAR_POSITIONS).forEach(([id, pos]) => {
        const star = STAR_MESSAGES.find((s) => s.id === id);
        if (!star) return;
        const discovered = isStarDiscovered(id);
        const x = (pos.x / 100) * width;
        const y = (pos.y / 100) * height;

        // Glow
        const pulse = 0.6 + 0.4 * Math.sin(time * 2 + id.length);
        ctx.fillStyle = discovered ? "#E8CF91" : "#C9B8FF";
        ctx.globalAlpha = discovered ? 0.95 : 0.5 + 0.3 * pulse;
        ctx.beginPath();
        ctx.arc(x, y, discovered ? 10 : 6, 0, Math.PI * 2);
        ctx.fill();

        if (discovered) {
          // Big gold glow ring (discovery halo)
          ctx.fillStyle = "#E8CF91";
          ctx.globalAlpha = 0.25 + 0.15 * pulse;
          ctx.beginPath();
          ctx.arc(x, y, 18 + 4 * pulse, 0, Math.PI * 2);
          ctx.fill();

          // Outer sparkle ring
          ctx.strokeStyle = "#F2B9D0";
          ctx.globalAlpha = 0.5 + 0.3 * pulse;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x, y, 14, 0, Math.PI * 2);
          ctx.stroke();

          // Sparkle cross
          ctx.strokeStyle = "#F8F4FF";
          ctx.globalAlpha = 0.8;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - 6, y);
          ctx.lineTo(x + 6, y);
          ctx.moveTo(x, y - 6);
          ctx.lineTo(x, y + 6);
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Star click hit detection (canvas coordinates -> percentage -> star)
  const handleCanvasPointer = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    let hitId: string | null = null;
    Object.entries(STAR_POSITIONS).forEach(([id, pos]) => {
      const dx = x - pos.x;
      const dy = y - pos.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 14) hitId = id;
    });

    if (hitId) {
      handleStarClick(hitId);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    handleCanvasPointer(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    handleCanvasPointer(e.touches[0].clientX, e.touches[0].clientY);
  };

  const star = openStarId ? STAR_MESSAGES.find((s) => s.id === openStarId) : null;

  return (
    <div className="min-h-screen w-full bg-galaxy-950 text-text-primary overflow-hidden relative py-6">
      {/* Canvas constellation sky */}
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-0 block"
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          aria-hidden="true"
        />
      <div className="fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,_transparent_0%_,rgba(16,11,32,0.92)_100%)] pointer-events-none" />

      <div className="relative z-20 h-screen w-full flex flex-col items-center justify-center p-4">
        <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
          <h2 className="text-xl font-semibold text-text-primary tracking-tight">Our Universe</h2>
        </div>

        <h1 className="text-2xl font-bold text-text-primary mb-2 text-center z-30">Stars that hold messages for you</h1>
        <p className="text-[11px] text-lavender-300 text-center max-w-xs mx-auto mb-6 z-30">
          Tap a glowing star to read its message — stars form constellations across your universe.
        </p>

        {/* Star map */}
        <div className="relative w-full max-w-[820px] h-[700px] md:h-[850px] z-30" style={{ touchAction: "none" }}>
          {Object.entries(STAR_POSITIONS).map(([id, pos]) => {
            const star = STAR_MESSAGES.find((s) => s.id === id);
            if (!star) return null;
            const discovered = isStarDiscovered(id);

            return (
              <motion.div
                key={id}
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 0.85 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleStarClick(id);
                }}
                className="absolute cursor-pointer transition-transform duration-300"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
                title={star.title}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && !discovered) {
                    e.preventDefault();
                    handleStarClick(id);
                  }
                }}
              >
                {/* Star node */}
                <div
                  className={`relative flex items-center justify-center transition-all duration-300 ${
                    discovered
                      ? "text-galaxy-950 drop-shadow-[0_0_20px_rgba(232,207,145,1)] drop-shadow-[0_0_40px_rgba(232,207,145,0.6)]"
                      : "text-lavender-300 drop-shadow-[0_0_12px_rgba(201,184,255,0.7)] animate-pulse-slow"
                  }`}
                  style={{
                    width: discovered ? 40 : 34,
                    height: discovered ? 40 : 34,
                  }}
                >
                  <Star size={discovered ? 18 : 14} fill="currentColor" />
                </div>

                {/* Label below star */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-10 left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-[10px] font-medium whitespace-nowrap shadow-lg z-20 backdrop-blur-sm"
                  style={{
                    background: discovered ? "#E8CF91" : "#FFFFFF",
                    color: discovered ? "#100B20" : "#100B20",
                  }}
                >
                  {star.title}
                </motion.div>

                {discovered && (
                  <div className="absolute -top-1 -right-1 text-2xl">✨</div>
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="mt-4 text-[11px] text-lavender-300 text-center z-30 backdrop-blur-sm bg-black/30 px-4 py-2 rounded-full border border-white/10">
          Stars you tap glow gold &mdash; discovered messages stay with you.
        </p>

        {/* Open star message card */}
        {star && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
              onClick={() => setOpenStarId(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-galaxy-900 border border-white/20 rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl backdrop-blur-sm"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-text-primary">{star.title}</h3>
                  <button
                    onClick={() => setOpenStarId(null)}
                    className="p-2 text-text-muted hover:text-white"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="text-text-muted leading-relaxed text-sm md:text-base whitespace-pre-line">
                  {star.body}
                </div>
                <div className="mt-6 flex justify-center">
                  <Heart size={18} className="text-rose-400 animate-pulse" />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}

        <button
          onClick={handleComplete}
          className="mt-6 px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg w-fit z-30"
        >
          Mark chapter complete &rarr;
        </button>
      </div>
    </div>
  );
}
