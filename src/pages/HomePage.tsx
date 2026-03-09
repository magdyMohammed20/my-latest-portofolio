import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];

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

  const letterVariants = {
    hidden: { opacity: 0, y: 80, rotateX: 90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: 0.4 + i * 0.04,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  const firstName = "Magdy";
  const lastName = "Mohammed";

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />
      <div className="h-[calc(100vh-80px)] flex items-center relative overflow-hidden">
        {/* Large decorative letter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="absolute -right-20 top-1/2 -translate-y-1/2 text-[40rem] font-display font-black text-foreground select-none pointer-events-none leading-none hidden lg:block"
        >
          M
        </motion.div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          {/* Top line: role badge + social */}
          <div className="flex items-center justify-between mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-3 overflow-hidden"
            >
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent text-[10px] sm:text-xs font-bold tracking-[0.35em] uppercase whitespace-nowrap">
                Frontend Developer
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="hidden sm:flex items-center gap-2"
            >
              {socialIcons.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
                  whileHover={{ scale: 1.15 }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  aria-label={social.label}
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Name: letter-by-letter animation */}
          <div className="mb-6">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter leading-[1.1]">
              <span className="block overflow-hidden">
                {firstName.split("").map((char, i) => (
                  <motion.span
                    key={`first-${i}`}
                    custom={i}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block text-foreground"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span className="block overflow-hidden">
                {lastName.split("").map((char, i) => (
                  <motion.span
                    key={`last-${i}`}
                    custom={i + firstName.length}
                    variants={letterVariants}
                    initial="hidden"
                    animate="visible"
                    className="inline-block text-gradient"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>
          </div>

          {/* Typing role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mb-10 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm border border-border/20">
              <span className="text-accent font-mono text-sm">{`{`}</span>
              <span className="text-foreground font-medium text-sm sm:text-base">{displayText}</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="text-primary font-mono"
              >
                _
              </motion.span>
              <span className="text-accent font-mono text-sm">{`}`}</span>
            </div>
          </motion.div>

          {/* Bottom section: CTA + Quick info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10"
          >
            {/* Buttons */}
            <div className="flex gap-3">
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="font-display font-bold text-sm rounded-xl px-7" asChild>
                  <Link to="/projects">
                    View Work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" variant="outline" className="font-display font-bold text-sm rounded-xl px-7" asChild>
                  <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    CV
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Divider */}
            <div className="hidden sm:block h-10 w-px bg-border/30" />

            {/* Quick stats inline */}
            <div className="flex items-center gap-6 sm:gap-8">
              {[
                { val: "5+", label: "Years" },
                { val: "50+", label: "Projects" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + i * 0.1 }}
                  className="text-center"
                >
                  <p className="text-xl sm:text-2xl font-display font-black text-gradient leading-none">
                    {s.val}
                  </p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                    {s.label}
                  </p>
                </motion.div>
              ))}

              {/* Hire link */}
              <motion.a
                href={personalInfo.hireUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1 text-primary text-xs font-bold uppercase tracking-wider hover:underline underline-offset-4"
              >
                Hire Me
                <ArrowUpRight size={14} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-6 bg-gradient-to-b from-primary/60 to-transparent"
          />
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
