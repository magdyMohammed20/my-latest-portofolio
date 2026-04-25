import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const ringX = useSpring(mx, { stiffness: 200, damping: 22, mass: 0.5 });
  const ringY = useSpring(my, { stiffness: 200, damping: 22, mass: 0.5 });

  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef<number>();

  useEffect(() => {
    const check = () => setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        mx.set(e.clientX);
        my.set(e.clientY);
      });
    };
    const down = () => setIsClicking(true);
    const up = () => setIsClicking(false);
    const enter = () => setIsHovering(true);
    const leave = () => setIsHovering(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    const watch = () => {
      document
        .querySelectorAll("a, button, [role='button'], input, textarea, select, .cursor-pointer")
        .forEach((el) => {
          el.addEventListener("mouseenter", enter);
          el.addEventListener("mouseleave", leave);
        });
    };
    watch();
    const obs = new MutationObserver(watch);
    obs.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      obs.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile, mx, my]);

  if (isMobile) return null;

  return (
    <>
      {/* Instant precision dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{ x: mx, y: my, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            scale: isClicking ? 0.5 : isHovering ? 0 : 1,
          }}
          transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="w-1.5 h-1.5 rounded-full bg-foreground mix-blend-difference"
        />
      </motion.div>

      {/* Smooth trailing ring with rotating accent */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          animate={{
            width: isHovering ? 56 : 32,
            height: isHovering ? 56 : 32,
            scale: isClicking ? 0.85 : 1,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="relative rounded-full border border-foreground/40 mix-blend-difference flex items-center justify-center"
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-3px] rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, hsl(var(--primary)) 60deg, transparent 120deg)",
              WebkitMask:
                "radial-gradient(circle, transparent calc(100% - 2px), #000 calc(100% - 2px))",
              mask: "radial-gradient(circle, transparent calc(100% - 2px), #000 calc(100% - 2px))",
              opacity: isHovering ? 1 : 0.6,
            }}
          />
        </motion.div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
