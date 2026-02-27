import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skillsData } from "@/data/portfolio-data";

const SkillBadge = ({ name, index }: { name: string; index: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05, duration: 0.4 }}
    whileHover={{ scale: 1.08, y: -4 }}
    className="px-5 py-3 rounded-xl border border-border/50 bg-card text-foreground text-sm font-medium hover:border-primary/50 hover:shadow-[0_0_15px_hsl(263_70%_66%/0.15)] transition-all duration-300 cursor-default"
  >
    {name}
  </motion.div>
);

const Skills = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground">Technologies I work with daily</p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          <div>
            <h3 className="text-lg font-semibold text-primary mb-6 text-center">Languages & Frameworks</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {skillsData.frameworks.map((skill, i) => (
                <SkillBadge key={skill} name={skill} index={i} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-accent mb-6 text-center">Tools</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {skillsData.tools.map((skill, i) => (
                <SkillBadge key={skill} name={skill} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
