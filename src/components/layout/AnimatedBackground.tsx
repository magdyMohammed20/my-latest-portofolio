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

    // Flowing orbs with organic motion
    const orbs = colors.map((c, i) => ({
      x: w * (0.2 + i * 0.3),
      y: h * (0.3 + (i % 2) * 0.3),
      r: Math.max(w, h) * (0.2 + i * 0.05),
      color: c,
      phase: i * 2.1,
      freqX: 0.3 + i * 0.15,
      freqY: 0.2 + i * 0.12,
    }));

    // Constellation particles
    const particles = Array.from({ length: 60 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2.2,
      speed: 0.15 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      drift: (Math.random() - 0.5) * 0.4,
      color: colors[i % colors.length],
      pulseSpeed: 1.5 + Math.random() * 2,
    }));

    // Floating rings
    const rings = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 40 + Math.random() * 80,
      speed: 0.1 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      color: colors[i % colors.length],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.008,
    }));

    // Wave ribbons
    const ribbons = colors.map((c, i) => ({
      color: c,
      amplitude: 30 + i * 15,
      frequency: 0.003 + i * 0.001,
      speed: 0.4 + i * 0.2,
      yOffset: h * (0.3 + i * 0.2),
      phase: i * 1.5,
    }));

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let t = 0;
    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, w, h);

      // 1. Pulsing orbs with organic drift
      for (const orb of orbs) {
        const ox = orb.x + Math.sin(t * orb.freqX + orb.phase) * w * 0.12;
        const oy = orb.y + Math.cos(t * orb.freqY + orb.phase) * h * 0.1;
        const pulse = orb.r + Math.sin(t * 0.6 + orb.phase) * orb.r * 0.15;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, pulse);
        grad.addColorStop(0, `rgba(${orb.color}, 0.07)`);
        grad.addColorStop(0.4, `rgba(${orb.color}, 0.03)`);
        grad.addColorStop(1, `rgba(${orb.color}, 0)`);

        ctx.beginPath();
        ctx.arc(ox, oy, pulse, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 2. Wave ribbons
      for (const ribbon of ribbons) {
        ctx.beginPath();
        const ry = ribbon.yOffset + Math.sin(t * 0.3 + ribbon.phase) * 40;
        for (let x = 0; x <= w; x += 4) {
          const y = ry + Math.sin(x * ribbon.frequency + t * ribbon.speed + ribbon.phase) * ribbon.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${ribbon.color}, 0.04)`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Second pass with offset for depth
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = ry + Math.sin(x * ribbon.frequency * 1.3 + t * ribbon.speed * 0.7 + ribbon.phase + 1) * ribbon.amplitude * 0.7;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${ribbon.color}, 0.025)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 3. Floating rings
      for (const ring of rings) {
        ring.rotation += ring.rotSpeed;
        const rx = ring.x + Math.sin(t * ring.speed + ring.phase) * 60;
        const ry = ring.y + Math.cos(t * ring.speed * 0.8 + ring.phase) * 40;
        const scale = 1 + Math.sin(t + ring.phase) * 0.2;

        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(ring.rotation);
        ctx.scale(scale, scale * 0.6);
        ctx.beginPath();
        ctx.arc(0, 0, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ring.color}, 0.045)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Constellation mesh
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.07;
            ctx.strokeStyle = `rgba(${particles[i].color}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // 5. Particles with pulsing glow
      for (const p of particles) {
        p.y -= p.speed;
        p.x += Math.sin(t * 2 + p.phase) * p.drift;

        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        const glow = 0.12 + Math.sin(t * p.pulseSpeed + p.phase) * 0.08;
        const glowR = p.r * 4;

        // Soft glow behind particle
        const glowGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        glowGrad.addColorStop(0, `rgba(${p.color}, ${glow * 0.4})`);
        glowGrad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${glow + 0.05})`;
        ctx.fill();
      }

      // 6. Aurora bands
      for (let i = 0; i < 2; i++) {
        const auroraY = h * (0.35 + i * 0.3) + Math.sin(t * (0.5 + i * 0.3)) * h * 0.12;
        const auroraGrad = ctx.createLinearGradient(0, auroraY - 60, 0, auroraY + 60);
        auroraGrad.addColorStop(0, "transparent");
        auroraGrad.addColorStop(0.5, `rgba(${colors[i % colors.length]}, 0.02)`);
        auroraGrad.addColorStop(1, "transparent");
        ctx.fillStyle = auroraGrad;
        ctx.fillRect(0, auroraY - 60, w, 120);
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
