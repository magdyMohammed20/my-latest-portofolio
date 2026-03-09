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

interface WaveLayer {
  amplitude: number;
  frequency: number;
  speed: number;
  offsetY: number;
  color: string;
  alpha: number;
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

    // Soft orbs for all pages
    const orbs = colors.map((c, i) => ({
      x: w * (0.2 + i * 0.3),
      y: h * (0.25 + i * 0.25),
      r: Math.max(w, h) * 0.25,
      color: c,
      phase: i * 2.5,
    }));

    // Home-exclusive: flowing wave layers
    const waves: WaveLayer[] = isHome
      ? [
          { amplitude: 40, frequency: 0.008, speed: 0.015, offsetY: h * 0.55, color: colors[0], alpha: 0.04 },
          { amplitude: 30, frequency: 0.012, speed: -0.01, offsetY: h * 0.6, color: colors[1], alpha: 0.035 },
          { amplitude: 50, frequency: 0.006, speed: 0.008, offsetY: h * 0.65, color: colors[2] || colors[0], alpha: 0.03 },
          { amplitude: 25, frequency: 0.015, speed: -0.02, offsetY: h * 0.45, color: colors[0], alpha: 0.025 },
        ]
      : [];

    // Home-exclusive: floating dots
    const dots = isHome
      ? Array.from({ length: 40 }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          baseSize: Math.random() * 2.5 + 1,
          speed: Math.random() * 0.4 + 0.1,
          drift: Math.random() * Math.PI * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
        }))
      : [];

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    const draw = () => {
      t += 0.003;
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

      // Home: flowing aurora waves
      if (isHome) {
        for (const wave of waves) {
          ctx.beginPath();
          ctx.moveTo(0, h);

          for (let x = 0; x <= w; x += 3) {
            const y =
              wave.offsetY +
              Math.sin(x * wave.frequency + t * wave.speed * 60) * wave.amplitude +
              Math.sin(x * wave.frequency * 0.5 + t * wave.speed * 30) * wave.amplitude * 0.5;
            ctx.lineTo(x, y);
          }

          ctx.lineTo(w, h);
          ctx.closePath();

          const grad = ctx.createLinearGradient(0, wave.offsetY - wave.amplitude, 0, h);
          grad.addColorStop(0, `rgba(${wave.color}, ${wave.alpha})`);
          grad.addColorStop(0.5, `rgba(${wave.color}, ${wave.alpha * 0.4})`);
          grad.addColorStop(1, `rgba(${wave.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Floating luminous dots
        for (const dot of dots) {
          dot.y -= dot.speed;
          dot.x += Math.sin(t * 2 + dot.drift) * 0.3;

          if (dot.y < -10) {
            dot.y = h + 10;
            dot.x = Math.random() * w;
          }

          const glow = dot.baseSize + Math.sin(t * 3 + dot.drift) * 0.8;
          const alpha = 0.15 + Math.sin(t * 2 + dot.drift) * 0.1;

          // Outer glow
          const grad = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, glow * 4);
          grad.addColorStop(0, `rgba(${dot.color}, ${alpha * 0.5})`);
          grad.addColorStop(1, `rgba(${dot.color}, 0)`);
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, glow * 4, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          // Core dot
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, glow, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${dot.color}, ${alpha})`;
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
