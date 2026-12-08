import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useProgressStore } from "../../store/progressStore";
import { CHAPTERS } from "../../data/chapters";
import { Star, Settings } from "lucide-react";
import SettingsModal from "../../components/common/SettingsModal";

type ChapterState = "locked" | "available" | "completed";

const STAR_POSITIONS: Record<string, { x: number; y: number }> = {
  birthday: { x: 18, y: 16 },
  story: { x: 36, y: 22 },
  photos: { x: 62, y: 26 },
  universe: { x: 84, y: 20 },
  garden: { x: 76, y: 48 },
  letters: { x: 56, y: 54 },
  distance: { x: 30, y: 56 },
  song: { x: 16, y: 44 },
  music: { x: 40, y: 64 },
  treasures: { x: 66, y: 66 },
  ending: { x: 50, y: 80 },
};

interface SkyStar {
  x: number;
  y: number;
  size: number;
  alpha: number;
  color: string;
  twinkle: number;
  offset: number;
}

interface Nebula {
  x: number;
  y: number;
  r: number;
  color: string;
  opacity: number;
  dx: number;
  dy: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export default function GalaxyPage({ showEnding }: { showEnding?: boolean } = {}) {
  const navigate = useNavigate();
  const {
    completedChapterIds,
    finalStarUnlocked,
  } = useProgressStore();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isCompleted = (id: string) => completedChapterIds.includes(id);

  const getState = (id: string): ChapterState => {
    if (id === "ending") return finalStarUnlocked ? "available" : "locked";
    return isCompleted(id) ? "completed" : "available";
  };

  const handleEnter = (id: string) => {
    if (id === "ending") {
      navigate("/ending");
      return;
    }
    navigate(`/chapter/${id}`);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let width = 0;
    let height = 0;
    let stars: SkyStar[] = [];
    let nebulae: Nebula[] = [];
    let shooting: ShootingStar[] = [];
    let time = 0;
    let raf: number;

    const bgColors = ["#F8F4FF", "#E9E1FF", "#C9B8FF", "#F2B9D0", "#E8CF91"];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;

      stars = [];
      const count = Math.min(500, Math.floor((width * height) / 2500));
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 1.8 + 0.3,
          alpha: Math.random() * 0.9 + 0.1,
          color: bgColors[Math.floor(Math.random() * bgColors.length)],
          twinkle: Math.random() * 0.05 + 0.01,
          offset: Math.random() * Math.PI * 2,
        });
      }

      nebulae = [];
      for (let i = 0; i < 6; i++) {
        nebulae.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 300 + 180,
          color: bgColors[Math.floor(Math.random() * bgColors.length)],
          opacity: Math.random() * 0.1 + 0.03,
          dx: (Math.random() - 0.5) * 0.06,
          dy: (Math.random() - 0.5) * 0.06,
        });
      }
    }

    window.addEventListener("resize", resize);
    resize();

    function draw() {
      time += 0.016;

      ctx.fillStyle = "#100B20";
      ctx.fillRect(0, 0, width, height);

      // Nebulae
      nebulae.forEach((n) => {
        n.x += n.dx;
        n.y += n.dy;
        if (n.x < -n.r) n.x = width + n.r;
        if (n.x > width + n.r) n.x = -n.r;
        if (n.y < -n.r) n.y = height + n.r;
        if (n.y > height + n.r) n.y = -n.r;

        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        const hex = n.color.replace("#", "");
        const a = Math.round(n.opacity * 255).toString(16).padStart(2, "0");
        g.addColorStop(0, `#${hex}${a}`);
        g.addColorStop(1, `#${hex}00`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Stars
      stars.forEach((s) => {
        const a = s.alpha * (0.4 + 0.6 * Math.sin(time * s.twinkle + s.offset));
        ctx.fillStyle = s.color;
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        if (s.size > 1) {
          ctx.globalAlpha = a * 0.3;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;

      // Shooting stars
      if (Math.random() < 0.012) {
        shooting.push({
          x: Math.random() * width,
          y: Math.random() * (height / 3),
          vx: (Math.random() + 0.4) * 8,
          vy: (Math.random() + 0.4) * 4,
          life: 0,
          maxLife: 35 + Math.random() * 50,
        });
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;
        const p = s.life / s.maxLife;
        const a = 1 - p;
        ctx.strokeStyle = "#F8F4FF";
        ctx.globalAlpha = a * 0.9;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14);
        ctx.stroke();
        if (p >= 1) shooting.splice(i, 1);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    }

    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-galaxy-950 text-text-primary overflow-hidden relative">
      {/* Full-screen star sky canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 w-full h-full block"
        aria-hidden="true"
      />
      <div className="fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,_transparent_0%_,rgba(16,11,32,0.98)_100%)] pointer-events-none" />

      <div className="relative z-20 h-screen w-full flex flex-col items-center justify-center p-4">
        <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
          <h2 className="text-xl font-semibold text-text-primary tracking-tight">Your Universe</h2>
          <button
            onClick={() => setSettingsOpen(true)}
            className="p-2 bg-white/10 border border-white/20 rounded-full text-text-muted hover:text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
            aria-label="Settings"
          >
            <Settings size={18} />
          </button>
        </div>

        <div
          className="relative w-full max-w-[820px] h-[820px] md:h-[980px] mx-auto"
          style={{
            background: `radial-gradient(circle at 50% 38%, rgba(36,24,63,0.45) 0%, rgba(16,11,32,0) 68%)`,
          }}
        >
          {CHAPTERS.map((chapter) => {
            const state = getState(chapter.id);
            const locked = state === "locked";
            const completed = state === "completed";
            const pos = STAR_POSITIONS[chapter.id] || { x: 50, y: 50 };
            const isFinal = chapter.id === "ending";

            if (isFinal && !(showEnding || finalStarUnlocked)) return null;

            const orbitX = Math.sin(Date.now() / 2200 + hashCode(chapter.id)) * 5;
            const orbitY = Math.cos(Date.now() / 2900 + hashCode(chapter.id)) * 5;

            return (
              <motion.div
                key={chapter.id}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
                onClick={() => !locked && handleEnter(chapter.id)}
                className="absolute cursor-pointer transition-transform duration-300"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: `translate(-50%, -50%) translate(${orbitX}px, ${orbitY}px)`,
                }}
                title={locked ? "Locked — complete more chapters" : chapter.title}
                role="button"
                tabIndex={locked ? -1 : 0}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && !locked) {
                    e.preventDefault();
                    handleEnter(chapter.id);
                  }
                }}
              >
                {/* Chapter name above the star */}
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`absolute -top-10 left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 rounded text-xs font-medium whitespace-nowrap shadow-lg z-20 ${
                    completed
                      ? "bg-gold-300 text-galaxy-950 border border-gold-300/40"
                      : locked
                      ? "bg-white/5 text-text-muted border border-white/10"
                      : "bg-text-primary text-galaxy-950 border border-white/20"
                  }}`}
                >
                  {chapter.title}
                </motion.div>

                {/* Glowing chapter star (no circle) */}
                <motion.div
                  whileTap={{ scale: 0.8 }}
                  className={`relative flex items-center justify-center transition-all duration-400 ${
                    completed
                      ? "text-galaxy-950 star-burst-gold drop-shadow-[0_0_24px_rgba(232,207,145,1)] drop-shadow-[0_0_50px_rgba(232,207,145,0.6)]"
                      : locked
                      ? "text-text-muted drop-shadow-[0_0_8px_rgba(200,200,220,0.3)]"
                      : "text-lavender-300 star-burst drop-shadow-[0_0_20px_rgba(201,184,255,0.9)] drop-shadow-[0_0_40px_rgba(201,184,255,0.5)] animate-pulse-slow"
                  }`}
                  style={{
                    width: completed ? 44 : locked ? 38 : 42,
                    height: completed ? 44 : locked ? 38 : 42,
                  }}
                >
                  <Star size={completed ? 20 : locked ? 16 : 18} fill="currentColor" />
                </motion.div>

                {completed && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full shadow-[0_0_10px_#22c55e]" />
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 text-text-muted text-sm max-w-md text-center z-30 backdrop-blur-sm bg-black/30 px-5 py-2 rounded-full border border-white/10">
          Tap a star to open a chapter &bull; Complete chapters to unlock the final constellation
        </p>

        <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </div>
    </div>
  );
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
