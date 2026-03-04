import { motion } from "framer-motion";

interface Props {
  variant?: "home" | "about" | "skills" | "experience" | "projects";
}

const AnimatedBackground = ({ variant = "home" }: Props) => {
  const colors: Record<string, [string, string, string]> = {
    home: ["hsl(234 89% 74%)", "hsl(172 66% 50%)", "hsl(280 67% 70%)"],
    about: ["hsl(172 66% 50%)", "hsl(234 89% 74%)", "hsl(200 80% 60%)"],
    skills: ["hsl(234 89% 74%)", "hsl(280 67% 70%)", "hsl(172 66% 50%)"],
    experience: ["hsl(280 67% 70%)", "hsl(234 89% 74%)", "hsl(340 70% 60%)"],
    projects: ["hsl(172 66% 50%)", "hsl(200 80% 60%)", "hsl(234 89% 74%)"],
  };

  const [c1, c2, c3] = colors[variant];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Primary orb */}
      <motion.div
        className="absolute w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full opacity-[0.07]"
        style={{
          background: `radial-gradient(circle, ${c1}, transparent 70%)`,
          top: "10%",
          left: "15%",
        }}
        animate={{
          scale: [1, 1.15, 1],
          x: [0, 40, -30, 0],
          y: [0, -30, 20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Secondary orb */}
      <motion.div
        className="absolute w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] rounded-full opacity-[0.05]"
        style={{
          background: `radial-gradient(circle, ${c2}, transparent 70%)`,
          bottom: "15%",
          right: "10%",
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, -25, 35, 0],
          y: [0, 25, -15, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Tertiary orb */}
      <motion.div
        className="absolute w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-full opacity-[0.04]"
        style={{
          background: `radial-gradient(circle, ${c3}, transparent 70%)`,
          top: "50%",
          right: "30%",
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 20, -40, 0],
          y: [0, -35, 10, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      {/* Grid pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
        <defs>
          <pattern id={`grid-${variant}`} width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant})`} />
      </svg>

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/20"
          style={{
            left: `${10 + i * 11}%`,
            top: `${15 + (i % 4) * 20}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.6, 0.15],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + i * 0.7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Subtle horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

export default AnimatedBackground;
