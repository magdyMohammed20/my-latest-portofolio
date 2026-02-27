import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillsData } from "@/data/portfolio-data";

const SkillPill = ({ name, index, color }: { name: string; index: number; color: "gold" | "emerald" }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.04, duration: 0.5, type: "spring", stiffness: 200 }}
    whileHover={{
      scale: 1.12,
      y: -6,
      boxShadow: color === "gold"
        ? "0 8px 30px hsl(45 100% 58% / 0.2)"
        : "0 8px 30px hsl(160 84% 44% / 0.2)",
    }}
    className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border text-xs sm:text-sm font-medium cursor-default transition-colors duration-300 ${
      color === "gold"
        ? "border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/40"
        : "border-accent/20 bg-accent/5 text-accent hover:bg-accent/10 hover:border-accent/40"
    }`}
  >
    {name}
  </motion.div>
);

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-16 sm:py-20 md:py-28 relative overflow-hidden">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/[0.03] animate-morph pointer-events-none"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-16"
        >
          <span className="text-primary text-xs font-medium tracking-[0.3em] uppercase">What I Know</span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-bold mt-3 sm:mt-4">
            Skills & <span className="text-gradient-gold">Technologies</span>
          </h2>
        </motion.div>

        <div className="space-y-10 sm:space-y-16 max-w-5xl">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-semibold text-primary mb-4 sm:mb-6 tracking-wider uppercase flex items-center gap-3"
            >
              <span className="w-6 sm:w-8 h-px bg-primary" />
              Languages & Frameworks
            </motion.h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {skillsData.languages.map((skill, i) => (
                <SkillPill key={skill} name={skill} index={i} color="gold" />
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-semibold text-accent mb-4 sm:mb-6 tracking-wider uppercase flex items-center gap-3"
            >
              <span className="w-6 sm:w-8 h-px bg-accent" />
              Tools
            </motion.h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {skillsData.tools.map((skill, i) => (
                <SkillPill key={skill} name={skill} index={i} color="emerald" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
