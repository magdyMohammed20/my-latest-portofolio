import { useEffect, useRef } from "react";

interface Props {
  variant?: "home" | "about" | "skills" | "experience" | "projects";
}

const palettes: Record<string, string[]> = {
  home: ["120,130,255", "80,200,180", "200,100,255"],
  about: ["80,200,180", "120,130,255"],
  skills: ["120,130,255", "180,120,220"],
  experience: ["180,120,220", "120,130,255"],
  projects: ["80,200,180", "120,130,255"],
};

const AnimatedBackground = ({ variant = "home" }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const colors = palettes[variant] || palettes.home;
    const isHome = variant === "home";

    const orbs = colors.map((c, i) => ({
      x: w * (0.2 + i * 0.3),
      y: h * (0.25 + i * 0.25),
      r: Math.max(w, h) * 0.25,
      color: c,
      phase: i * 2.5,
    }));

    // Home: mesh grid nodes
    const cols = 14;
    const rows = 10;
    const nodes = isHome
      ? Array.from({ length: cols * rows }, (_, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          return {
            baseX: (col / (cols - 1)) * w,
            baseY: (row / (rows - 1)) * h,
            x: 0,
            y: 0,
            phase: col * 0.4 + row * 0.6,
          };
        })
      : [];

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      if (isHome) {
        nodes.forEach((n, idx) => {
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          n.baseX = (col / (cols - 1)) * w;
          n.baseY = (row / (rows - 1)) * h;
        });
      }
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, w, h);

      // Orbs (all pages)
      for (const orb of orbs) {
        const ox = orb.x + Math.sin(t * 0.4 + orb.phase) * w * 0.1;
        const oy = orb.y + Math.cos(t * 0.3 + orb.phase) * h * 0.08;
        const pulse = orb.r + Math.sin(t * 0.5 + orb.phase) * orb.r * 0.1;
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, pulse);
        grad.addColorStop(0, `rgba(${orb.color}, 0.06)`);
        grad.addColorStop(0.5, `rgba(${orb.color}, 0.025)`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.beginPath();
        ctx.arc(ox, oy, pulse, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Home: animated mesh grid
      if (isHome) {
        // Update positions
        for (const n of nodes) {
          n.x = n.baseX + Math.sin(t * 1.2 + n.phase) * 18 + Math.cos(t * 0.8 + n.phase * 0.7) * 10;
          n.y = n.baseY + Math.cos(t * 1.0 + n.phase) * 14 + Math.sin(t * 0.6 + n.phase * 1.3) * 8;
        }

        // Draw grid lines
        ctx.lineWidth = 0.6;
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const idx = row * cols + col;
            const n = nodes[idx];
            const progress = (col / cols + row / rows) / 2;
            const c = progress < 0.5 ? colors[0] : colors[1];
            const alpha = 0.04 + Math.sin(t + n.phase) * 0.02;

            // Horizontal
            if (col < cols - 1) {
              const next = nodes[idx + 1];
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(next.x, next.y);
              ctx.strokeStyle = `rgba(${c}, ${alpha})`;
              ctx.stroke();
            }
            // Vertical
            if (row < rows - 1) {
              const below = nodes[idx + cols];
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(below.x, below.y);
              ctx.strokeStyle = `rgba(${c}, ${alpha})`;
              ctx.stroke();
            }
          }
        }

        // Draw intersection dots
        for (const n of nodes) {
          const glow = 1.5 + Math.sin(t * 2 + n.phase) * 0.8;
          const alpha = 0.12 + Math.sin(t * 1.5 + n.phase) * 0.06;
          const c = colors[Math.floor((n.phase * 10) % colors.length)];

          ctx.beginPath();
          ctx.arc(n.x, n.y, glow, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c}, ${alpha})`;
          ctx.fill();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none -z-10"
      aria-hidden="true"
    />
  );
};

export default AnimatedBackground;
