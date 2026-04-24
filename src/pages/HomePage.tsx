import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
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

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />
      <div className="min-h-[calc(100vh-80px)] relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-16">
          {/* Top meta bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex items-center justify-between mb-12 text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground"
          >
            <span>MM — Portfolio / 2025</span>
            <span className="hidden sm:inline">Cairo · UTC+2</span>
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
              </span>
              Available
            </span>
          </motion.div>

          {/* Asymmetric grid hero */}
          <div className="grid grid-cols-12 gap-y-10 gap-x-6 items-end">
            {/* Left: massive index + label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease }}
              className="col-span-12 md:col-span-2"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
                / Index 01
              </div>
              <div className="font-display text-7xl md:text-8xl font-extrabold leading-none text-gradient">
                01
              </div>
              <div className="mt-4 h-px w-12 bg-gradient-to-r from-primary to-transparent" />
              <div className="mt-3 text-xs font-mono text-muted-foreground">
                Frontend<br/>Engineer
              </div>
            </motion.div>

            {/* Center: Massive name + role */}
            <div className="col-span-12 md:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease }}
                className="font-display font-extrabold leading-[0.85] tracking-tight"
              >
                <div className="text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] text-foreground">
                  MAGDY
                </div>
                <div className="text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] -mt-2">
                  <span className="text-gradient italic font-light">Mohammed</span>
                </div>
              </motion.div>

              {/* Typewriter line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="mt-6 flex items-center gap-3 text-sm sm:text-base font-mono"
              >
                <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs">role</span>
                <span className="text-foreground">{displayText}</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                  className="text-accent"
                >
                  ▌
                </motion.span>
              </motion.div>
            </div>

            {/* Right: vertical stats column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="col-span-12 md:col-span-3 flex md:flex-col gap-4 md:items-end"
            >
              {[
                { v: "4+", l: "Years" },
                { v: "50+", l: "Projects" },
                { v: "20+", l: "Stack" },
              ].map((s) => (
                <div key={s.l} className="md:text-right">
                  <div className="text-3xl md:text-4xl font-display font-bold text-foreground leading-none">
                    {s.v}
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mt-1">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.6, ease }}
            className="origin-left h-px bg-border/40 my-12"
          />

          {/* Bottom row: bio + CTAs + socials */}
          <div className="grid grid-cols-12 gap-y-8 gap-x-6 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease }}
              className="col-span-12 md:col-span-5 md:col-start-3"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
                / About
              </div>
              <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                I build <span className="text-gradient font-semibold">performant, pixel-perfect</span> web
                interfaces with React, Vue and the modern stack — turning intricate ideas into
                interfaces that feel inevitable.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.85, ease }}
              className="col-span-12 md:col-span-4 flex flex-col gap-4"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground">
                / Connect
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="font-display font-semibold rounded-full px-6 group" asChild>
                  <Link to="/projects">
                    View Work
                    <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="font-display font-semibold rounded-full px-6 border-border/50" asChild>
                  <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-1.5 h-4 w-4" />
                    Resume
                  </a>
                </Button>
              </div>

              <div className="flex items-center gap-2 mt-2">
                {socialIcons.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full border border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-colors"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={s.label}
                  >
                    <s.icon size={14} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Marquee tech stack */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="relative overflow-hidden border-y border-border/20 py-5 bg-background/30 backdrop-blur-sm"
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
