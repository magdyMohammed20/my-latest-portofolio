import { useEffect, useRef } from "react";

interface Props {
  variant?: "home" | "about" | "skills" | "experience" | "projects";
}

const palettes: Record<string, string[]> = {
  home: ["120,130,255", "80,200,180", "180,120,220"],
  about: ["80,200,180", "120,130,255", "100,180,230"],
  skills: ["120,130,255", "180,120,220", "80,200,180"],
  experience: ["180,120,220", "120,130,255", "220,100,140"],
  projects: ["80,200,180", "100,180,230", "120,130,255"],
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

    // Orbs - large soft blobs
    const orbs = colors.map((c, i) => ({
      x: w * (0.2 + i * 0.3),
      y: h * (0.3 + (i % 2) * 0.3),
      r: Math.max(w, h) * (0.18 + i * 0.04),
      vx: (0.15 + i * 0.05) * (i % 2 === 0 ? 1 : -1),
      vy: (0.1 + i * 0.06) * (i % 2 === 0 ? -1 : 1),
      color: c,
      phase: i * 2.1,
    }));

    // Particles - small floating dots
    const particles = Array.from({ length: 40 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2,
      speed: 0.2 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.3,
      color: colors[i % colors.length],
    }));

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    const draw = () => {
      t += 0.003;
      ctx.clearRect(0, 0, w, h);

      // Draw orbs
      for (const orb of orbs) {
        const ox = orb.x + Math.sin(t + orb.phase) * w * 0.08;
        const oy = orb.y + Math.cos(t * 0.7 + orb.phase) * h * 0.06;
        const pulse = orb.r + Math.sin(t * 0.5 + orb.phase) * orb.r * 0.12;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, pulse);
        grad.addColorStop(0, `rgba(${orb.color}, 0.08)`);
        grad.addColorStop(0.5, `rgba(${orb.color}, 0.03)`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);

        ctx.beginPath();
        ctx.arc(ox, oy, pulse, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Draw mesh lines between nearby particles
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.06;
            ctx.strokeStyle = `rgba(${particles[i].color}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw & move particles
      for (const p of particles) {
        p.y -= p.speed;
        p.x += Math.sin(t * 2 + p.phase) * p.drift;

        // Wrap around
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const flicker = 0.15 + Math.sin(t * 3 + p.phase) * 0.1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${flicker})`;
        ctx.fill();
      }

      // Subtle aurora sweep
      const auroraY = h * 0.5 + Math.sin(t * 0.8) * h * 0.15;
      const auroraGrad = ctx.createLinearGradient(0, auroraY - 80, 0, auroraY + 80);
      auroraGrad.addColorStop(0, "transparent");
      auroraGrad.addColorStop(0.5, `rgba(${colors[0]}, 0.025)`);
      auroraGrad.addColorStop(1, "transparent");
      ctx.fillStyle = auroraGrad;
      ctx.fillRect(0, auroraY - 80, w, 160);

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
