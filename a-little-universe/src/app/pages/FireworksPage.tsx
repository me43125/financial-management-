import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function FireworksPage() {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Auto-advance to galaxy after fireworks
    const t = setTimeout(() => {
      navigate("/galaxy");
    }, 6000);
    return () => clearTimeout(t);
  }, [navigate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number }[] = [];
    let time = 0;
    let raf: number;

    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    window.addEventListener("resize", resize);
    resize();

    function createFirework(x: number, y: number) {
      const color = `hsl(${Math.random() * 360}, 100%, 60%)`;
      const count = 40 + Math.random() * 40;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          color,
          size: Math.random() * 3 + 1,
        });
      }
    }

    // Launch fireworks periodically
    const launchInterval = setInterval(() => {
      const x = Math.random() * width * 0.6 + width * 0.2;
      const y = Math.random() * height * 0.4 + height * 0.1;
      createFirework(x, y);
    }, 400);

    function draw() {
      time += 0.016;

      ctx.fillStyle = "rgba(16, 11, 32, 0.3)";
      ctx.fillRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // gravity
        p.life -= 0.02;
        p.size *= 0.96;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0 || p.size < 0.1) {
          particles.splice(i, 1);
        }
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      clearInterval(launchInterval);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowContent(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen w-full bg-galaxy-950 text-text-primary overflow-hidden relative">
      <canvas ref={canvasRef} className="fixed inset-0 z-0 block" />
      <div className="fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,_transparent_0%_,rgba(16,11,32,0.95)_100%)] pointer-events-none" />

      <div className="relative z-20 h-screen w-full flex flex-col items-center justify-center p-4">
        <AnimatePresence>
          {showContent && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center"
            >
              <div className="mb-6">
                <div className="text-6xl md:text-8xl font-bold text-text-primary tracking-tight drop-shadow-[0_0_20px_rgba(242,185,208,0.5)]">
                  Happy Birthday,<br />
                  Yasmine!
                </div>
              </div>
              <p className="text-2xl text-lavender-300 font-medium drop-shadow-md">
                Explore your universe &rarr;
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
