import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

const ExperiencePage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="experience" />
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          {/* Header */}
          <div className="relative mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-medium tracking-[0.3em] uppercase">
                Career Path
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-6xl font-display font-bold"
            >
              Professional{" "}
              <span className="text-gradient">Experience</span>
            </motion.h1>
          </div>

          {/* Accordion-style stacked cards */}
          <div className="space-y-3">
            {experienceData.map((exp, i) => (
              <motion.div
                key={exp.company + exp.role}
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.2 + i * 0.1,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 8, transition: { duration: 0.25 } }}
                className="group relative"
              >
                {/* Left accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b from-primary via-accent to-primary/30 opacity-30 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="ml-4 sm:ml-6 flex items-stretch gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl border border-border/15 bg-card/30 backdrop-blur-sm hover:bg-card/60 hover:border-primary/20 transition-all duration-300">
                  {/* Period column */}
                  <div className="hidden sm:flex flex-col items-center justify-center min-w-[100px] border-r border-border/20 pr-4 sm:pr-6">
                    <Calendar className="w-4 h-4 text-primary/60 mb-2" />
                    <span className="text-[11px] font-mono font-medium text-muted-foreground text-center leading-snug">
                      {exp.period}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="sm:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/8 border border-primary/15 mb-2">
                      <Calendar className="w-3 h-3 text-primary" />
                      <span className="text-[10px] font-medium text-primary">{exp.period}</span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                          {exp.role}
                        </h3>
                        <p className="text-accent font-semibold text-sm mt-0.5">
                          {exp.company}
                        </p>
                      </div>

                      <motion.div
                        className="shrink-0 mt-1 text-muted-foreground group-hover:text-primary transition-colors"
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </div>

                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mt-3">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-6 p-5 sm:p-8 rounded-2xl border border-border/20 bg-card/30 backdrop-blur-sm"
          >
            {[
              { label: "Years Experience", value: "5+" },
              { label: "Companies", value: String(experienceData.length) },
              { label: "Projects Delivered", value: "50+" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1, type: "spring" }}
                className="text-center"
              >
                <p className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-gradient">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ExperiencePage;
