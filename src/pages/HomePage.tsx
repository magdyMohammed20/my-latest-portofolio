import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const marqueeItems = [
  "React", "Vue.js", "Next.js", "TypeScript", "Tailwind",
  "Framer Motion", "Node", "Vite", "Redux", "GraphQL",
];

const HomePage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="home" />

      <section className="relative min-h-[calc(100vh-4rem)] flex flex-col">
        {/* Top meta bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="px-6 md:px-12 pt-8 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground"
        >
          <span>Portfolio © 2026</span>
          <span className="hidden sm:inline">v3.0 — Edition 04</span>
          <span className="flex items-center gap-1.5">
            <MapPin size={10} /> Egypt — Cairo
          </span>
        </motion.div>

        {/* Main grid */}
        <div className="flex-1 grid md:grid-cols-12 gap-8 md:gap-12 px-6 md:px-12 py-10 md:py-16 items-center">
          {/* Left — main hero */}
          <div className="md:col-span-8 relative">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-card/40 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                Open to opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
              className="font-display font-medium tracking-[-0.04em] leading-[0.92] text-foreground text-[clamp(2.75rem,8vw,6.5rem)]"
            >
              Magdy
              <br />
              Mohammed<span className="text-primary">.</span>
            </motion.h1>

            {/* Role line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.3 }}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px]"
            >
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-muted-foreground">
                01 — Role
              </span>
              <span className="h-px w-8 bg-border" />
              <span className="text-foreground">Front-end Developer</span>
              <span className="font-serif italic text-muted-foreground">
                crafting interfaces with care.
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/projects"
                className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-full bg-foreground text-background text-[13px] font-medium hover:opacity-90 transition-opacity"
              >
                Selected work
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <a
                href={personalInfo.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-border text-[13px] font-medium text-foreground hover:border-foreground/50 transition-colors"
              >
                <Download size={13} />
                Download CV
              </a>
              <Link
                to="/about"
                className="ml-1 text-[13px] text-muted-foreground hover:text-foreground transition-colors underline-offset-4 hover:underline"
              >
                About me →
              </Link>
            </motion.div>
          </div>

          {/* Right — meta column */}
          <motion.aside
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.4 }}
            className="md:col-span-4 md:border-l md:border-border/50 md:pl-10 space-y-8"
          >
            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-3">
                Currently
              </div>
              <p className="text-[14px] text-foreground leading-relaxed">
                Building thoughtful web products with{" "}
                <span className="font-serif italic text-primary">React</span> &{" "}
                <span className="font-serif italic text-accent">Vue</span>. Focused on motion, performance and clarity.
              </p>
            </div>

            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-3">
                Index
              </div>
              <ul className="space-y-2 text-[13px]">
                {[
                  { n: "01", l: "4+ Years", v: "Experience" },
                  { n: "02", l: "30+", v: "Shipped projects" },
                  { n: "03", l: "10+", v: "Happy clients" },
                ].map((it) => (
                  <li key={it.n} className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-muted-foreground">{it.n}</span>
                    <span className="text-foreground font-medium">{it.l}</span>
                    <span className="text-muted-foreground">— {it.v}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-3">
                Connect
              </div>
              <div className="flex items-center gap-4">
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
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Bottom marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.6 }}
          className="border-t border-border/50 overflow-hidden"
        >
          <div className="flex whitespace-nowrap py-4 animate-[marquee_40s_linear_infinite]">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="mx-6 font-display text-[13px] text-muted-foreground inline-flex items-center gap-6">
                {item}
                <span className="text-primary/60">✦</span>
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </PageTransition>
  );
};

export default HomePage;
