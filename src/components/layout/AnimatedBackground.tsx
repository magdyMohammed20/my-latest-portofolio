import { useEffect, useRef } from "react";

interface Props {
  variant?: "home" | "about" | "skills" | "experience" | "projects";
}

const palettes: Record<string, string[]> = {
  home: ["139,92,246", "236,72,153", "245,158,11", "59,130,246"],
  about: ["80,200,180", "139,92,246"],
  skills: ["139,92,246", "236,72,153"],
  experience: ["236,72,153", "245,158,11"],
  projects: ["59,130,246", "139,92,246"],
};

interface Meteor {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

interface FloatingOrb {
  x: number;
  y: number;
  r: number;
  color: string;
  phase: number;
  speed: number;
}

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

    // Floating aurora orbs for all pages
    const orbCount = isHome ? 5 : 3;
    const orbs: FloatingOrb[] = [];
    for (let i = 0; i < orbCount; i++) {
      orbs.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.max(w, h) * (0.15 + Math.random() * 0.2),
        color: colors[i % colors.length],
        phase: i * 1.8,
        speed: 0.2 + Math.random() * 0.3,
      });
    }

    // Meteors for home page
    const meteors: Meteor[] = [];
    const spawnMeteor = () => {
      const c = colors[Math.floor(Math.random() * colors.length)];
      meteors.push({
        x: Math.random() * w * 1.5 - w * 0.25,
        y: -20,
        len: 80 + Math.random() * 120,
        speed: 4 + Math.random() * 6,
        angle: Math.PI * 0.2 + Math.random() * 0.15,
        color: c,
        alpha: 0.6 + Math.random() * 0.4,
        life: 0,
        maxLife: 60 + Math.random() * 40,
      });
    };

    // Grid dots for home
    const gridSpacing = 60;
    const gridDots: { x: number; y: number }[] = [];
    if (isHome) {
      for (let gx = 0; gx < w + gridSpacing; gx += gridSpacing) {
        for (let gy = 0; gy < h + gridSpacing; gy += gridSpacing) {
          gridDots.push({ x: gx, y: gy });
        }
      }
    }

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    let meteorTimer = 0;

    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, w, h);

      // Aurora orbs with smooth movement
      for (const orb of orbs) {
        const ox = orb.x + Math.sin(t * orb.speed + orb.phase) * w * 0.15;
        const oy = orb.y + Math.cos(t * orb.speed * 0.7 + orb.phase) * h * 0.12;
        const pulse = orb.r + Math.sin(t * 0.3 + orb.phase) * orb.r * 0.15;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, pulse);
        grad.addColorStop(0, `rgba(${orb.color}, 0.08)`);
        grad.addColorStop(0.4, `rgba(${orb.color}, 0.03)`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);
        ctx.beginPath();
        ctx.arc(ox, oy, pulse, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      if (isHome) {
        // Animated dot grid with wave effect
        for (const dot of gridDots) {
          const distX = dot.x / w - 0.5;
          const distY = dot.y / h - 0.5;
          const wave = Math.sin(t * 2 + dot.x * 0.01 + dot.y * 0.008) * 0.5 + 0.5;
          const alpha = 0.03 + wave * 0.08;
          const size = 1 + wave * 1.2;

          const colorIdx = Math.floor((distX + distY + 1) * colors.length * 0.5) % colors.length;
          const c = colors[Math.abs(colorIdx)];

          ctx.beginPath();
          ctx.arc(dot.x, dot.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c}, ${alpha})`;
          ctx.fill();
        }

        // Spawn meteors
        meteorTimer++;
        if (meteorTimer > 30 + Math.random() * 50) {
          spawnMeteor();
          meteorTimer = 0;
        }

        // Update & draw meteors
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life++;
          m.x += Math.cos(m.angle) * m.speed;
          m.y += Math.sin(m.angle) * m.speed;

          const fadeIn = Math.min(m.life / 10, 1);
          const fadeOut = Math.max(1 - m.life / m.maxLife, 0);
          const opacity = m.alpha * fadeIn * fadeOut;

          if (opacity <= 0) {
            meteors.splice(i, 1);
            continue;
          }

          const tailX = m.x - Math.cos(m.angle) * m.len;
          const tailY = m.y - Math.sin(m.angle) * m.len;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(${m.color}, ${opacity})`);
          grad.addColorStop(0.3, `rgba(${m.color}, ${opacity * 0.4})`);
          grad.addColorStop(1, `rgba(${m.color}, 0)`);

          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.stroke();

          // Glow head
          const headGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 6);
          headGrad.addColorStop(0, `rgba(${m.color}, ${opacity * 0.8})`);
          headGrad.addColorStop(1, `rgba(${m.color}, 0)`);
          ctx.beginPath();
          ctx.arc(m.x, m.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = headGrad;
          ctx.fill();
        }

        // Floating light rings
        for (let i = 0; i < 3; i++) {
          const rx = w * (0.2 + i * 0.3) + Math.sin(t * 0.5 + i * 2) * 80;
          const ry = h * (0.3 + i * 0.2) + Math.cos(t * 0.4 + i * 1.5) * 60;
          const rr = 40 + Math.sin(t + i) * 15;
          const c = colors[i % colors.length];

          ctx.beginPath();
          ctx.arc(rx, ry, rr, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${c}, ${0.06 + Math.sin(t * 0.8 + i) * 0.03})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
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
