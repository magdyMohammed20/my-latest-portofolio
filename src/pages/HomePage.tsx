import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Globe, Code2, Layers, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];

const stats = [
  { value: "5+", label: "Years Exp." },
  { value: "50+", label: "Projects" },
  { value: "14+", label: "Tech Stack" },
];

const floatingIcons = [
  { icon: Code2, x: "10%", y: "20%", delay: 0 },
  { icon: Layers, x: "85%", y: "15%", delay: 0.5 },
  { icon: Zap, x: "75%", y: "75%", delay: 1 },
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
      <div className="h-[calc(100vh-80px)] flex items-center relative overflow-hidden">
        {/* Floating decorative icons */}
        {floatingIcons.map((item, i) => (
          <motion.div
            key={i}
            className="absolute hidden md:block text-primary/10"
            style={{ left: item.x, top: item.y }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
          >
            <item.icon size={40} />
          </motion.div>
        ))}

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-[1fr,auto] gap-12 lg:gap-20 items-center">
            {/* Left: Main content */}
            <div className="space-y-8">
              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="text-accent text-xs font-semibold tracking-wide uppercase">
                  Available for hire
                </span>
              </motion.div>

              {/* Name with staggered reveal */}
              <div className="space-y-2">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-muted-foreground text-sm sm:text-base font-medium tracking-widest uppercase"
                >
                  Hello, I'm
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black leading-[1.15] tracking-tight"
                >
                  <span className="block text-foreground">Magdy</span>
                  <span className="block text-gradient">Mohammed</span>
                </motion.h1>
              </div>

              {/* Typing role */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex items-center gap-3"
              >
                <div className="h-px w-8 bg-primary/50" />
                <div className="text-base sm:text-lg md:text-xl text-muted-foreground font-light">
                  <span className="text-accent font-mono">&lt;</span>
                  <span className="text-foreground font-medium">{displayText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                    className="text-primary font-mono"
                  >
                    |
                  </motion.span>
                  <span className="text-accent font-mono">/&gt;</span>
                </div>
              </motion.div>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" className="font-display font-bold text-sm px-7" asChild>
                    <Link to="/projects">
                      View My Work
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" variant="outline" className="font-display font-bold text-sm px-7" asChild>
                    <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Download CV
                    </a>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="flex items-center gap-4 pt-2"
              >
                {socialIcons.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl border border-border/40 bg-card/40 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-200"
                    whileHover={{ y: -3, scale: 1.1 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 + i * 0.1 }}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Right: Stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex flex-col gap-5"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
                  whileHover={{ x: -5, transition: { duration: 0.2 } }}
                  className="group relative overflow-hidden rounded-2xl border border-border/20 bg-card/40 backdrop-blur-md p-6 w-52"
                >
                  <div className="h-0.5 w-full absolute top-0 left-0 bg-gradient-to-r from-primary to-accent opacity-30 group-hover:opacity-100 transition-opacity duration-300" />
                  <p className="text-3xl sm:text-4xl font-display font-black text-gradient mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                    {stat.label}
                  </p>
                  <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-primary/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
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
