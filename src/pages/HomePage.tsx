import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Code2, Layout, Zap, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { personalInfo, socialIcons, projectsData, experienceData } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import LazyImage from "@/components/LazyImage";

const roles = ["Front End Developer", "React Specialist", "UI Engineer", "Vue.js Developer"];

const marqueeSkills = [
  "React", "TypeScript", "Vue.js", "Next.js", "Tailwind CSS",
  "Node.js", "GraphQL", "Framer Motion", "Three.js", "Vite",
];

const services = [
  {
    icon: Layout,
    title: "Web Interfaces",
    desc: "Pixel-perfect, responsive UIs built with React, Vue & Next.js — from concept to production.",
  },
  {
    icon: Code2,
    title: "Frontend Architecture",
    desc: "Scalable component systems, state management, and clean codebases that teams love.",
  },
  {
    icon: Zap,
    title: "Performance",
    desc: "Lighthouse-friendly builds with smart bundling, lazy loading, and silky animations.",
  },
  {
    icon: Sparkles,
    title: "Motion & Polish",
    desc: "Micro-interactions and Framer Motion choreography that make products feel alive.",
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const Section = ({ label, title, children, action }: {
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
  action?: React.ReactNode;
}) => (
  <section className="py-20 md:py-28">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease }}
      className="flex flex-wrap items-end justify-between gap-6 mb-12"
    >
      <div>
        <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-3">
          / {label}
        </div>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-2xl">
          {title}
        </h2>
      </div>
      {action}
    </motion.div>
    {children}
  </section>
);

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

  const featured = projectsData.slice(0, 3);
  const recentJobs = experienceData.slice(-3).reverse();

  return (
    <PageTransition>
      <AnimatedBackground variant="home" />
      <div className="relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">

          {/* ============ HERO ============ */}
          <div className="pt-10 pb-8">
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

            <div className="grid grid-cols-12 gap-y-10 gap-x-6 items-end">
              {/* Left index */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease }}
                className="col-span-12 md:col-span-2"
              >
                <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-3">
                  / Index 01
                </div>
                <div className="font-display text-7xl md:text-8xl font-bold leading-none text-gradient">
                  01
                </div>
                <div className="mt-4 h-px w-12 bg-gradient-to-r from-primary to-transparent" />
                <div className="mt-3 text-xs font-mono text-muted-foreground">
                  Frontend<br/>Engineer
                </div>
              </motion.div>

              {/* Center: name */}
              <div className="col-span-12 md:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1, ease }}
                  className="font-display font-bold leading-[0.85] tracking-tight"
                >
                  <div className="text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] text-foreground">
                    MAGDY
                  </div>
                  <div className="text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] -mt-2">
                    <span className="text-gradient italic font-light">Mohammed</span>
                  </div>
                </motion.div>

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

              {/* Right stats */}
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

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.6, ease }}
              className="origin-left h-px bg-border/40 my-12"
            />

            {/* Bio + CTA row */}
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
        </div>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="relative overflow-hidden border-y border-border/20 py-5 bg-background/30 backdrop-blur-sm my-4"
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

        <div className="container mx-auto px-4 sm:px-6 lg:px-10">

          {/* ============ SERVICES ============ */}
          <Section
            label="Services"
            title={<>What I <span className="text-gradient italic font-light">do</span></>}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                  whileHover={{ y: -6 }}
                  className="group relative p-6 rounded-2xl border border-border/30 bg-card/40 backdrop-blur-sm overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-500" />
                  <div className="relative">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-5">
                      <s.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                    <div className="mt-5 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground/60">
                      0{i + 1}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          {/* ============ FEATURED PROJECTS ============ */}
          <Section
            label="Selected Work"
            title={<>Recent <span className="text-gradient italic font-light">projects</span></>}
            action={
              <Button variant="outline" className="rounded-full border-border/50" asChild>
                <Link to="/projects">
                  All Projects
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featured.map((p, i) => (
                <motion.a
                  key={p.title}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease }}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-2xl border border-border/30 bg-card/40 backdrop-blur-sm overflow-hidden block"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <LazyImage
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground mb-1">
                        Project / 0{i + 1}
                      </div>
                      <div className="font-display font-semibold">{p.title}</div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </motion.a>
              ))}
            </div>
          </Section>

          {/* ============ EXPERIENCE PREVIEW ============ */}
          <Section
            label="Career"
            title={<>Where I've <span className="text-gradient italic font-light">worked</span></>}
            action={
              <Button variant="outline" className="rounded-full border-border/50" asChild>
                <Link to="/experience">
                  Full Timeline
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            }
          >
            <div className="space-y-3">
              {recentJobs.map((job, i) => (
                <motion.div
                  key={job.company + job.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                  className="group flex items-center gap-5 p-5 rounded-2xl border border-border/30 bg-card/40 backdrop-blur-sm hover:border-primary/40 transition-colors"
                >
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-background/60 border border-border/40 overflow-hidden flex items-center justify-center p-2">
                    <img src={job.logo} alt={job.company} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold truncate">{job.role}</div>
                    <div className="text-sm text-muted-foreground truncate">{job.company}</div>
                  </div>
                  <div className="hidden sm:block font-mono text-xs text-muted-foreground tracking-wider">
                    {job.period}
                  </div>
                  <ArrowUpRight className="hidden sm:block w-4 h-4 text-muted-foreground/60 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                </motion.div>
              ))}
            </div>
          </Section>

          {/* ============ QUOTE / PHILOSOPHY ============ */}
          <section className="py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="relative max-w-4xl mx-auto text-center"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-6">
                / Philosophy
              </div>
              <p className="font-display text-3xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
                "Great frontend isn't <span className="text-gradient italic">decoration</span> —
                it's the <span className="text-gradient italic">conversation</span> between intent
                and interaction."
              </p>
              <div className="mt-8 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">
                — Magdy Mohammed
              </div>
            </motion.div>
          </section>

          {/* ============ CTA ============ */}
          <section className="py-20 md:py-28">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="relative rounded-3xl border border-border/40 bg-gradient-to-br from-primary/10 via-background to-accent/10 p-10 md:p-16 overflow-hidden"
            >
              <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
              <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary mb-4">
                    / Let's Build
                  </div>
                  <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.95]">
                    Got a project in <span className="text-gradient italic font-light">mind?</span>
                  </h2>
                  <p className="mt-5 text-muted-foreground max-w-md">
                    I'm currently open to freelance work, full-time roles, and interesting
                    collaborations. Let's make something memorable.
                  </p>
                </div>
                <div className="flex flex-col gap-3 md:items-end">
                  <Button size="lg" className="rounded-full font-display font-semibold px-8 group" asChild>
                    <a href={`mailto:${personalInfo.email}`}>
                      Get in Touch
                      <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full font-display font-semibold px-8 border-border/50" asChild>
                    <a href={personalInfo.hireUrl} target="_blank" rel="noopener noreferrer">
                      Hire on Mostaql
                    </a>
                  </Button>
                  <div className="font-mono text-xs text-muted-foreground mt-2">
                    {personalInfo.email}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
