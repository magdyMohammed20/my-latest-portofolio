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

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulse: number;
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

    // Orbs for all pages
    const orbs = colors.map((c, i) => ({
      x: w * (0.2 + i * 0.3),
      y: h * (0.25 + i * 0.25),
      r: Math.max(w, h) * 0.25,
      color: c,
      phase: i * 2.5,
    }));

    // Particles for home page - constellation effect
    const particleCount = isHome ? Math.min(80, Math.floor((w * h) / 15000)) : 0;
    const particles: Particle[] = [];
    const connectionDist = 180;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2.5 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
        pulse: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.5 + 0.3,
      });
    }

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    const draw = () => {
      t += 0.005;
      ctx.clearRect(0, 0, w, h);

      // Orbs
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

      // Home: constellation particles
      if (isHome) {
        // Update particles
        for (const p of particles) {
          p.x += p.vx * p.speed;
          p.y += p.vy * p.speed;
          p.pulse += 0.02;

          // Wrap around edges
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }

        // Draw connections
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDist) {
              const opacity = (1 - dist / connectionDist) * 0.15;
              const midColor = particles[i].color;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(${midColor}, ${opacity})`;
              ctx.stroke();
            }
          }
        }

        // Draw particles with glow
        for (const p of particles) {
          const glowAlpha = p.alpha * (0.7 + Math.sin(p.pulse) * 0.3);
          const glowSize = p.size * (1.5 + Math.sin(p.pulse * 0.7) * 0.5);

          // Outer glow
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowSize * 4);
          grad.addColorStop(0, `rgba(${p.color}, ${glowAlpha * 0.3})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowSize * 4, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // Core dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${glowAlpha})`;
          ctx.fill();
        }

        // Shooting stars (occasional)
        if (Math.random() < 0.003) {
          const sx = Math.random() * w;
          const sy = Math.random() * h * 0.5;
          const angle = Math.PI * 0.15 + Math.random() * 0.3;
          const len = 60 + Math.random() * 80;
          const c = colors[Math.floor(Math.random() * colors.length)];

          const grad = ctx.createLinearGradient(sx, sy, sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
          grad.addColorStop(0, `rgba(${c}, 0.5)`);
          grad.addColorStop(1, `rgba(${c}, 0)`);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + Math.cos(angle) * len, sy + Math.sin(angle) * len);
          ctx.strokeStyle = grad;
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
