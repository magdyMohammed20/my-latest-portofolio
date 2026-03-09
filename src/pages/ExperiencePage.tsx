import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import { Briefcase, Calendar } from "lucide-react";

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

          {/* Cards with company logos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {experienceData.map((exp, i) => (
              <motion.div
                key={exp.company + exp.role}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: 0.2 + i * 0.1,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className="group relative overflow-hidden rounded-2xl border border-border/20 bg-card/40 backdrop-blur-md hover:border-primary/30 transition-all duration-300"
              >
                {/* Top gradient strip */}
                <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary opacity-40 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="p-5 sm:p-6">
                  {/* Logo + Period row */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-background/80 border border-border/30 p-2 flex items-center justify-center overflow-hidden">
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/8 border border-primary/15">
                      <Calendar className="w-3 h-3 text-primary" />
                      <span className="text-[10px] sm:text-xs font-medium text-primary">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors duration-200 mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-accent font-semibold text-sm mb-3">
                    {exp.company}
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Hover corner glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
