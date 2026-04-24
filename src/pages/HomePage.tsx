import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles, Code2, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];

const marqueeSkills = [
  "React", "TypeScript", "Vue.js", "Next.js", "Tailwind CSS",
  "Node.js", "GraphQL", "Framer Motion", "Three.js", "Vite",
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

  const fadeUp = {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    }),
  };

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />
      <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center relative overflow-hidden py-10">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Top status bar */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-between mb-10 max-w-6xl mx-auto"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-border/30 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              <span className="text-muted-foreground">Available for new opportunities</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              <span className="text-primary">●</span>
              Cairo, Egypt — UTC+2
            </div>
          </motion.div>

          {/* Main hero — centered editorial */}
          <div className="max-w-6xl mx-auto">
            {/* Eyebrow */}
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center justify-center gap-3 mb-6"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-medium text-muted-foreground tracking-[0.3em] uppercase">
                Portfolio · 2025
              </span>
              <Sparkles className="w-4 h-4 text-accent" />
            </motion.div>

            {/* Massive headline */}
            <motion.h1
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-center text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[7rem] font-display font-extrabold leading-[0.95] tracking-tight mb-6"
            >
              <span className="block text-foreground">Crafting</span>
              <span className="block">
                <span className="text-gradient italic">digital</span>
                <span className="text-foreground"> experiences</span>
              </span>
              <span className="block text-foreground">that <span className="text-gradient-warm italic">resonate</span>.</span>
            </motion.h1>

            {/* Typewriter sub-line */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-center text-sm sm:text-base text-muted-foreground mb-4 font-mono"
            >
              <span className="text-accent">&lt;</span>
              <span className="text-foreground mx-1">{displayText}</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="text-primary"
              >
                |
              </motion.span>
              <span className="text-accent ml-1">/&gt;</span>
            </motion.div>

            {/* Bio */}
            <motion.p
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-center text-sm sm:text-base text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
            >
              I'm <span className="text-foreground font-medium">Magdy Mohammed</span> — a frontend engineer
              with 4+ years building performant, pixel-perfect interfaces in React, Vue, and the modern web stack.
            </motion.p>

            {/* CTAs */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="font-display font-semibold text-sm group rounded-full px-6" asChild>
                  <Link to="/projects">
                    Explore Work
                    <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" variant="outline" className="font-display font-semibold text-sm rounded-full px-6 border-border/50" asChild>
                  <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-1.5 h-4 w-4" />
                    Download CV
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Feature cards row */}
            <motion.div
              custom={6}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10"
            >
              {[
                { label: "Years", value: "4+", icon: Zap, accent: "primary" },
                { label: "Projects", value: "50+", icon: Code2, accent: "accent" },
                { label: "Companies", value: "7+", icon: Sparkles, accent: "primary" },
                { label: "Tech Stack", value: "20+", icon: Code2, accent: "accent" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="relative group"
                >
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 opacity-0 group-hover:opacity-100 transition-opacity blur" />
                  <div className="relative glass rounded-2xl p-4 sm:p-5 border border-border/20 overflow-hidden">
                    <stat.icon className={`w-4 h-4 mb-2 ${stat.accent === "primary" ? "text-primary" : "text-accent"}`} />
                    <div className="text-2xl sm:text-3xl font-display font-extrabold text-gradient leading-none">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest mt-1.5">
                      {stat.label}
                    </div>
                    {/* Bottom shimmer line */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Socials */}
            <motion.div
              custom={7}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex items-center justify-center gap-3"
            >
              <div className="h-px w-12 bg-border/50" />
              {socialIcons.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass border border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={s.label}
                >
                  <s.icon size={15} />
                </motion.a>
              ))}
              <div className="h-px w-12 bg-border/50" />
            </motion.div>
          </div>
        </div>

        {/* Marquee tech stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 relative overflow-hidden border-y border-border/20 py-4 bg-background/30 backdrop-blur-sm"
        >
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <motion.div
            className="flex gap-12 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          >
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <div key={i} className="flex items-center gap-12 text-sm font-display font-semibold text-muted-foreground/60">
                <span className="hover:text-gradient transition-all">{skill}</span>
                <span className="text-primary/40">✦</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
