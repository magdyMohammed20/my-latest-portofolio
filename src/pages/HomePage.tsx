import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const stats = [
  { value: "4+", label: "Years" },
  { value: "30+", label: "Projects" },
  { value: "10+", label: "Clients" },
];

const HomePage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="home" />

      <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-6">
        <div className="max-w-2xl w-full">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-card/40 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Available for work
              </span>
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="font-display text-center text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] text-foreground"
          >
            Hi, I'm <span className="text-foreground">Magdy</span> —
            <br />
            <span className="text-muted-foreground font-light italic">
              I build clean, fast web interfaces.
            </span>
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.25 }}
            className="mt-6 text-center text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed"
          >
            Front-end developer focused on React, Vue & motion design.
            Currently crafting thoughtful digital products.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-[13px] font-medium hover:opacity-90 transition-opacity"
            >
              View work
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <a
              href={personalInfo.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-[13px] font-medium text-foreground hover:border-foreground/50 transition-colors"
            >
              <Download size={13} />
              Resume
            </a>
          </motion.div>

          {/* Stats divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease, delay: 0.55 }}
            className="mt-14 grid grid-cols-3 gap-4 max-w-sm mx-auto"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-2xl font-medium text-foreground">{s.value}</div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease, delay: 0.7 }}
            className="mt-12 flex items-center justify-center gap-5"
          >
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
