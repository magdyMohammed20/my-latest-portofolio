import { useEffect, useRef } from "react";

interface Props {
  variant?: "home" | "about" | "skills" | "experience" | "projects";
}

const palettes: Record<string, string[]> = {
  home: ["120,130,255", "80,200,180"],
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

    const orbs = colors.map((c, i) => ({
      x: w * (0.3 + i * 0.4),
      y: h * (0.3 + i * 0.3),
      r: Math.max(w, h) * 0.25,
      color: c,
      phase: i * 2.5,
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
