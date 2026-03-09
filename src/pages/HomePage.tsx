import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import heroIllustration from "@/assets/hero-illustration.png";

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

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />
      <div className="h-[calc(100vh-80px)] flex flex-col relative overflow-hidden">
        {/* Main content area */}
        <div className="flex-1 flex items-center">
          <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
            {/* Centered hero with illustration behind */}
            <div className="relative flex flex-col items-center text-center">
              {/* Illustration floating behind text on desktop */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1 }}
                transition={{ delay: 0.2, duration: 1.2 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none hidden md:block"
              >
                <motion.img
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  src={heroIllustration}
                  alt=""
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="flex items-center gap-2 mb-8"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase">
                  Open to work
                </span>
              </motion.div>

              {/* Name - massive */}
              <motion.h1
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="relative text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-display font-black tracking-tighter leading-[0.9] mb-6"
              >
                <span className="text-foreground">Magdy</span>
                <br />
                <span className="text-gradient">Mohammed</span>
              </motion.h1>

              {/* Role typing */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="relative mb-10"
              >
                <div className="flex items-center gap-3 text-lg sm:text-xl">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 40 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                    className="h-px bg-primary overflow-hidden"
                  />
                  <span className="text-foreground font-medium">{displayText}</span>
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                    className="text-primary"
                  >
                    ▌
                  </motion.span>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 40 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                    className="h-px bg-primary overflow-hidden"
                  />
                </div>
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="flex flex-wrap gap-3 justify-center mb-10"
              >
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" className="font-display font-bold text-sm rounded-full px-8" asChild>
                    <Link to="/projects">
                      View Projects
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" variant="outline" className="font-display font-bold text-sm rounded-full px-8" asChild>
                    <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Resume
                    </a>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="relative z-10 border-t border-border/10"
        >
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="flex items-center justify-between py-5">
              {/* Social links */}
              <div className="flex items-center gap-3">
                {socialIcons.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 + i * 0.1 }}
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>

              {/* Quick stats */}
              <div className="hidden sm:flex items-center gap-8">
                {[
                  { val: "5+", label: "Years" },
                  { val: "50+", label: "Projects" },
                  { val: "14+", label: "Technologies" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <span className="text-sm font-display font-black text-gradient">{s.val}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Scroll hint */}
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex items-center gap-1 text-muted-foreground/50"
              >
                <ChevronDown size={16} />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
