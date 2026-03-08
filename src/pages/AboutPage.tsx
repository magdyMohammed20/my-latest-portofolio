import { motion } from "framer-motion";
import { Download, Briefcase } from "lucide-react";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

const AboutPage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="about" />
      <div className="min-h-[calc(100vh-64px)] flex items-center py-10 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <motion.div
            className="max-w-3xl mx-auto"
            variants={stagger}
            initial="initial"
            animate="animate"
          >
            <motion.span
              variants={fadeUp}
              className="text-primary text-xs font-medium tracking-[0.3em] uppercase inline-block"
            >
              About Me
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-6 leading-tight"
            >
              Crafting digital
              <br />
              <span className="text-gradient">experiences</span> that matter
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-8"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div variants={fadeUp} className="flex gap-3 mb-8">
              {socialIcons.map(({ icon: Icon, href, label }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-border/40 bg-card text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors duration-200"
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.1, transition: { duration: 0.2, ease: "easeOut" } }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 260, damping: 20 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <motion.div whileHover={{ scale: 1.05, y: -2, transition: { duration: 0.2 } }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="font-display font-semibold" asChild>
                  <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download CV
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2, transition: { duration: 0.2 } }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" variant="outline" className="font-display font-semibold" asChild>
                  <a href={personalInfo.hireUrl} target="_blank" rel="noopener noreferrer">
                    <Briefcase className="mr-2 h-4 w-4" />
                    Hire Me
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default AboutPage;
