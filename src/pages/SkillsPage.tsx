import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";

const SkillPill = ({ name, index, variant }: { name: string; index: number; variant: "primary" | "accent" }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.7 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.2 + index * 0.03, duration: 0.4, type: "spring", stiffness: 200 }}
    whileHover={{ scale: 1.1, y: -4 }}
    className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border text-xs sm:text-sm font-medium cursor-default transition-all duration-300 ${
      variant === "primary"
        ? "border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 hover:border-primary/40 hover:shadow-[0_4px_20px_hsl(234_89%_74%/0.15)]"
        : "border-accent/20 bg-accent/5 text-accent hover:bg-accent/10 hover:border-accent/40 hover:shadow-[0_4px_20px_hsl(172_66%_50%/0.15)]"
    }`}
  >
    {name}
  </motion.div>
);

const SkillsPage = () => (
  <PageTransition>
    <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-primary text-xs font-medium tracking-[0.3em] uppercase"
        >
          What I Know
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-14"
        >
          Skills & <span className="text-gradient">Technologies</span>
        </motion.h1>

        <div className="space-y-14 max-w-5xl">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="text-xs sm:text-sm font-semibold text-primary mb-5 tracking-wider uppercase flex items-center gap-3"
            >
              <span className="w-6 h-px bg-primary" />
              Languages & Frameworks
            </motion.h3>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {skillsData.languages.map((skill, i) => (
                <SkillPill key={skill} name={skill} index={i} variant="primary" />
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xs sm:text-sm font-semibold text-accent mb-5 tracking-wider uppercase flex items-center gap-3"
            >
              <span className="w-6 h-px bg-accent" />
              Tools
            </motion.h3>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {skillsData.tools.map((skill, i) => (
                <SkillPill key={skill} name={skill} index={i} variant="accent" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </PageTransition>
);

export default SkillsPage;
