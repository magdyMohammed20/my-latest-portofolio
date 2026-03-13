import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useSpring(cursorX, { stiffness: 600, damping: 30 });
  const dotY = useSpring(cursorY, { stiffness: 600, damping: 30 });
  const trailX = useSpring(cursorX, { stiffness: 120, damping: 18 });
  const trailY = useSpring(cursorY, { stiffness: 120, damping: 18 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef<number>();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const move = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      });
    };

    const down = () => setIsClicking(true);
    const up = () => setIsClicking(false);
    const addHover = () => setIsHovering(true);
    const removeHover = () => setIsHovering(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    const watchHoverables = () => {
      document.querySelectorAll("a, button, [role='button'], input, textarea, select, .cursor-pointer").forEach((el) => {
        el.addEventListener("mouseenter", addHover);
        el.addEventListener("mouseleave", removeHover);
      });
    };

    watchHoverables();
    const observer = new MutationObserver(watchHoverables);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isMobile, cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      {/* Morphing dot cursor */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isClicking ? 8 : isHovering ? 40 : 12,
            height: isClicking ? 8 : isHovering ? 40 : 12,
            borderRadius: isHovering ? "12px" : "50%",
            rotate: isHovering ? 45 : 0,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="bg-primary mix-blend-difference"
          style={{
            boxShadow: isHovering
              ? "0 0 20px hsl(210 100% 56% / 0.4), 0 0 60px hsl(174 72% 46% / 0.2)"
              : "0 0 8px hsl(210 100% 56% / 0.3)",
          }}
        />
      </motion.div>

      {/* Trailing gradient ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: isClicking ? 24 : isHovering ? 56 : 36,
            height: isClicking ? 24 : isHovering ? 56 : 36,
            opacity: isHovering ? 0.8 : 0.4,
            rotate: isHovering ? -45 : 0,
            borderRadius: isHovering ? "16px" : "50%",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            border: "1.5px solid transparent",
            background: `linear-gradient(hsl(220 16% 7% / 0), hsl(220 16% 7% / 0)) padding-box, linear-gradient(135deg, hsl(210 100% 56% / 0.6), hsl(174 72% 46% / 0.6), hsl(260 60% 65% / 0.4)) border-box`,
          }}
        />
      </motion.div>
    </>
  );
};

export default CustomCursor;
