import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import { Briefcase, Calendar, ArrowUpRight } from "lucide-react";

const ExperiencePage = () => {
  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="relative mb-16 sm:mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.06, scale: 1 }}
              transition={{ duration: 1.2 }}
              className="absolute -top-16 -left-8 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-primary blur-3xl"
            />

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
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-6xl font-display font-bold"
            >
              Professional{" "}
              <span className="text-gradient">Experience</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-muted-foreground text-sm sm:text-base mt-4 max-w-lg"
            >
              A journey through my professional career, building impactful digital products.
            </motion.p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-6xl">
            {experienceData.map((exp, i) => {
              const isLarge = i === 0 || i === experienceData.length - 1;

              return (
                <motion.div
                  key={exp.company + exp.role}
                  initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    delay: 0.2 + i * 0.1,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: "0 24px 48px -16px hsl(234 89% 74% / 0.12)",
                  }}
                  className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-border/30 bg-card/50 backdrop-blur-sm p-6 sm:p-8 transition-colors duration-500 hover:border-primary/30 hover:bg-card/80 ${
                    isLarge ? "md:col-span-2" : ""
                  }`}
                >
                  {/* Background gradient on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-primary/[0.04] via-transparent to-accent/[0.02]" />

                  {/* Decorative corner */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1, type: "spring", stiffness: 300 }}
                    className="absolute top-4 right-4 sm:top-6 sm:right-6"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-500">
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary opacity-50 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500" />
                    </div>
                  </motion.div>

                  {/* Index number */}
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.08 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="absolute bottom-4 right-6 sm:bottom-6 sm:right-8 text-6xl sm:text-8xl font-display font-black text-foreground select-none"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>

                  <div className="relative z-10">
                    {/* Period badge */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/8 border border-primary/15 mb-4 sm:mb-5"
                    >
                      <Calendar className="w-3 h-3 text-primary" />
                      <span className="text-[11px] sm:text-xs font-medium text-primary">
                        {exp.period}
                      </span>
                    </motion.div>

                    {/* Role */}
                    <h3 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300 mb-1.5">
                      {exp.role}
                    </h3>

                    {/* Company */}
                    <p className="text-accent font-semibold text-sm sm:text-base mb-3 sm:mb-4">
                      {exp.company}
                    </p>

                    {/* Description */}
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-xl">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-12 sm:mt-16 max-w-6xl grid grid-cols-3 gap-4 sm:gap-6 p-5 sm:p-8 rounded-2xl border border-border/20 bg-card/30 backdrop-blur-sm"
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
                transition={{ delay: 1.4 + i * 0.1, type: "spring" }}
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
