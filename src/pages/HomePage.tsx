import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const HomePage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="home" />

      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-6">
        <div className="w-full max-w-2xl flex flex-col items-center text-center">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-card/40 backdrop-blur-sm mb-8"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              Available for work
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.1 }}
            className="font-display font-medium tracking-[-0.04em] leading-[0.95] text-foreground text-[clamp(2.5rem,7vw,5rem)]"
          >
            Magdy Mohammed<span className="text-primary">.</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.3 }}
            className="mt-5 text-[15px] text-muted-foreground max-w-md"
          >
            Front-end developer{" "}
            <span className="font-serif italic text-foreground">crafting interfaces</span>{" "}
            with motion, performance and care.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-foreground text-background text-[13px] font-medium hover:opacity-90 transition-opacity"
            >
              View work
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-[13px] font-medium text-foreground hover:border-foreground/50 transition-colors"
            >
              About me
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default HomePage;
