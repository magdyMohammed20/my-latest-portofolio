import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import heroIllustration from "@/assets/hero-illustration.png";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];

const techStack = ["React", "Vue.js", "Next.js", "TypeScript", "Tailwind"];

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
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left column */}
            <div>
              {/* Greeting */}
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-muted-foreground text-sm mb-6 flex items-center gap-2"
              >
                <span className="inline-block w-8 h-px bg-accent" />
                Hey there, I'm
              </motion.p>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl md:text-7xl font-display font-black leading-[1.1] tracking-tight mb-4"
              >
                Magdy
                <br />
                <span className="text-gradient">Mohammed</span>
              </motion.h1>

              {/* Typing */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="text-lg sm:text-xl text-muted-foreground mb-8 h-8"
              >
                <span className="text-foreground font-medium">{displayText}</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                  className="text-primary ml-0.5"
                >
                  ▌
                </motion.span>
              </motion.div>

              {/* Bio */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
                className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-md"
              >
                Building polished, performant web experiences with modern frameworks.
                4+ years turning designs into pixel-perfect reality.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
                className="flex flex-wrap gap-3 mb-8"
              >
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" className="font-display font-bold text-sm rounded-xl" asChild>
                    <Link to="/projects">
                      See Projects
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                  <Button size="lg" variant="outline" className="font-display font-bold text-sm rounded-xl" asChild>
                    <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                      <Download className="mr-2 h-4 w-4" />
                      Resume
                    </a>
                  </Button>
                </motion.div>
              </motion.div>

              {/* Social row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="flex items-center gap-3"
              >
                {socialIcons.map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                    whileHover={{ y: -3 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + i * 0.08 }}
                    aria-label={social.label}
                  >
                    <social.icon size={17} />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Right column: Bento grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:grid grid-cols-2 grid-rows-3 gap-3 h-[420px]"
            >
              {/* Stats card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="col-span-1 row-span-1 rounded-2xl border border-border/20 bg-card/50 backdrop-blur-md p-5 flex flex-col justify-center"
              >
                <p className="text-4xl font-display font-black text-gradient leading-none">5+</p>
                <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Years Exp</p>
              </motion.div>

              {/* Tech stack card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="col-span-1 row-span-2 rounded-2xl border border-border/20 bg-card/50 backdrop-blur-md p-5 flex flex-col justify-center"
              >
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.08 }}
                      className="px-3 py-1.5 rounded-lg bg-primary/8 border border-primary/15 text-xs font-medium text-primary"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Projects card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="col-span-1 row-span-1 rounded-2xl border border-border/20 bg-card/50 backdrop-blur-md p-5 flex flex-col justify-center"
              >
                <p className="text-4xl font-display font-black text-gradient leading-none">50+</p>
                <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Projects</p>
              </motion.div>

              {/* Location card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="col-span-1 row-span-1 rounded-2xl border border-accent/20 bg-accent/5 backdrop-blur-md p-5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MapPin size={16} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Based in</p>
                  <p className="text-sm font-semibold text-foreground">Egypt</p>
                </div>
              </motion.div>

              {/* Contact card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="col-span-1 row-span-1 rounded-2xl border border-primary/20 bg-primary/5 backdrop-blur-md p-5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Mail size={16} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {personalInfo.email}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
