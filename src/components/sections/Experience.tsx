import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef } from "react";
import { experienceData } from "@/data/portfolio-data";

const TimelineCard = ({ exp, index }: { exp: (typeof experienceData)[0]; index: number }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const isEven = index % 2 === 0;

  const card = (
    <div className="p-5 sm:p-6 rounded-2xl border border-border/30 bg-card/80 backdrop-blur-sm hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="relative z-10">
        <span className="inline-block px-3 py-1 text-[11px] sm:text-xs font-medium rounded-full bg-primary/10 text-primary mb-3">
          {exp.period}
        </span>
        <h3 className="text-base sm:text-lg font-display font-bold text-foreground">{exp.role}</h3>
        <p className="text-accent font-medium text-sm mt-0.5">{exp.company}</p>
        <p className="text-muted-foreground text-xs sm:text-sm mt-2 sm:mt-3 leading-relaxed">{exp.description}</p>
      </div>
    </div>
  );

  return (
    <div ref={ref} className="relative">
      {/* ===== MOBILE: left-line timeline ===== */}
      <div className="md:hidden flex gap-4">
        {/* Dot + line */}
        <div className="flex flex-col items-center pt-2">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
            className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_hsl(45_100%_58%/0.5)] z-10 shrink-0"
          />
          {index < experienceData.length - 1 && (
            <div className="w-px flex-1 bg-border/40 mt-2" />
          )}
        </div>
        {/* Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex-1 pb-6"
        >
          {card}
        </motion.div>
      </div>

      {/* ===== DESKTOP: alternating timeline ===== */}
      <div className="hidden md:grid md:grid-cols-[1fr_48px_1fr] items-start">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={isEven ? "pr-6 text-right" : ""}
        >
          {isEven ? card : null}
        </motion.div>

        {/* Center dot */}
        <div className="flex flex-col items-center pt-5">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            className="w-4 h-4 rounded-full bg-primary shadow-[0_0_15px_hsl(45_100%_58%/0.5)] z-10 relative"
          >
            <motion.div
              className="absolute inset-0 rounded-full bg-primary"
              animate={{ scale: [1, 2.5, 1], opacity: [0.4, 0, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className={!isEven ? "pl-6" : ""}
        >
          {!isEven ? card : null}
        </motion.div>
      </div>
    </div>
  );
};

const Experience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-16 sm:py-20 md:py-28 relative" ref={containerRef}>
      <div className="container mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-16"
        >
          <span className="text-primary text-xs font-medium tracking-[0.3em] uppercase">Career Path</span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mt-3 sm:mt-4">
            Professional <span className="text-gradient-emerald">Experience</span>
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop animated vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-border/30">
            <motion.div
              className="w-full bg-gradient-to-b from-primary via-accent to-primary"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="md:space-y-14">
            {experienceData.map((exp, i) => (
              <TimelineCard key={exp.company + exp.role} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
