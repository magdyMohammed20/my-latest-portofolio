import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles, Code2, Layers, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];

const floatingCards = [
  { icon: Code2, label: "Clean Code", x: -280, y: -120, delay: 1.2 },
  { icon: Layers, label: "Pixel Perfect", x: 260, y: -80, delay: 1.4 },
  { icon: Zap, label: "Fast & Smooth", x: -240, y: 100, delay: 1.6 },
];

const HomePage = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < current.length) {
          setDisplayText(current.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(current.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((p) => (p + 1) % roles.length);
        }
      }
    }, isDeleting ? 35 : 70);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />
      <div className="h-[calc(100vh-80px)] flex items-center justify-center relative overflow-hidden">
        {/* Decorative rings */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full border border-primary/[0.06]"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute w-[700px] h-[700px] rounded-full border border-accent/[0.04]"
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating skill cards - hidden on mobile */}
        {floatingCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [card.y, card.y - 12, card.y],
            }}
            transition={{
              opacity: { delay: card.delay, duration: 0.5 },
              scale: { delay: card.delay, duration: 0.5 },
              y: { delay: card.delay + 0.5, duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute hidden lg:flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass shadow-lg"
            style={{ left: `calc(50% + ${card.x}px)`, top: `calc(50% + ${card.y}px)` }}
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <card.icon size={16} className="text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground/80">{card.label}</span>
          </motion.div>
        ))}

        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10 py-20">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Available for hire
          </motion.div>

          {/* Name with stagger */}
          <motion.h1
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-extrabold mb-3 leading-[1.1] tracking-tight"
          >
            <span className="text-gradient inline-block">{personalInfo.name}</span>
          </motion.h1>

          {/* Subtitle line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mx-auto mb-5 h-px w-24 bg-gradient-to-r from-transparent via-primary/40 to-transparent"
          />

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 h-7 font-light"
          >
            <span className="text-accent font-mono">&lt;</span>
            <span className="text-foreground">{displayText}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
              className="text-primary"
            >
              |
            </motion.span>
            <span className="text-accent font-mono">/&gt;</span>
          </motion.div>

          {/* Short bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed"
          >
            Crafting performant, pixel-perfect interfaces with 4+ years of experience in modern web technologies.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button size="lg" className="font-display font-semibold text-sm group" asChild>
                <Link to="/projects">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Button size="lg" variant="outline" className="font-display font-semibold text-sm" asChild>
                <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex justify-center gap-8 sm:gap-12 mt-14"
          >
            {[
              { value: "4+", label: "Years Exp." },
              { value: "50+", label: "Projects" },
              { value: "7+", label: "Companies" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.1 }}
                className="text-center"
              >
                <div className="text-xl sm:text-2xl font-display font-bold text-gradient">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-1"
          >
            <motion.div className="w-1 h-1.5 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
