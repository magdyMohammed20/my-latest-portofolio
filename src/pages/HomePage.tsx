import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const HomePage = () => {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />

      <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-6">
        {/* Decorative corner marks */}
        <div className="absolute top-8 left-8 hidden md:flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          <span className="w-6 h-px bg-border" />
          Portfolio / 2025
        </div>
        <div className="absolute top-8 right-8 hidden md:flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
          </span>
          Available for work
        </div>

        <div className="max-w-4xl w-full text-center">
          {/* Name eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-8"
          >
            ✦ {personalInfo.name}
          </motion.div>

          {/* Hero title */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.95] mb-8"
          >
            Crafting <span className="text-gradient italic font-light">digital</span>
            <br />
            experiences.
          </motion.h1>

          {/* Rotating role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease, delay: 0.4 }}
            className="h-7 mb-10 overflow-hidden"
          >
            <motion.div
              animate={{ y: -roleIdx * 28 }}
              transition={{ duration: 0.6, ease }}
              className="flex flex-col items-center"
            >
              {roles.map((r) => (
                <span key={r} className="h-7 text-sm md:text-base text-muted-foreground font-mono">
                  {"// "}{r}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.55 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-14"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background text-sm font-medium hover:bg-primary transition-colors duration-300"
            >
              View Selected Work
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
            </Link>
            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium hover:border-primary hover:text-primary transition-colors duration-300"
            >
              <Download size={15} />
              Resume
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease, delay: 0.75 }}
            className="flex items-center justify-center gap-6"
          >
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Bottom scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground"
        >
          Explore →
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
