import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";

const ExperiencePage = () => {
  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.span
            initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-primary text-xs font-medium tracking-[0.3em] uppercase"
          >
            Career Path
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-14"
          >
            Professional <span className="text-gradient">Experience</span>
          </motion.h1>

          <div className="relative max-w-4xl">
            {/* Vertical line */}
            <div className="absolute left-[15px] sm:left-[6px] top-2 bottom-2 w-px bg-border/40" />
            <motion.div
              className="absolute left-[5px] sm:left-[6px] top-2 w-px bg-gradient-to-b from-primary via-accent to-primary"
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            />

            <div className="space-y-0">
              {experienceData.map((exp, i) => (
                <motion.div
                  key={exp.company + exp.role}
                  initial={{ opacity: 0, x: 50, filter: "blur(6px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex gap-5 sm:gap-7 pb-8 sm:pb-10 last:pb-0"
                >
                  {/* Dot */}
                  <div className="relative z-10 mt-1.5 shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 400, damping: 15 }}
                      className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] rounded-full bg-primary shadow-[0_0_16px_hsl(234_89%_74%/0.5)] ring-4 ring-background"
                    />
                  </div>

                  {/* Card */}
                  <motion.div
                    className="flex-1 p-5 sm:p-6 rounded-2xl border border-border/30 bg-card/60 backdrop-blur-sm hover:border-primary/25 hover:bg-card/80 transition-all duration-400 group"
                    whileHover={{
                      y: -4,
                      boxShadow: "0 12px 40px hsl(234 89% 74% / 0.08)",
                    }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 mb-2">
                      <div>
                        <h3 className="text-base sm:text-lg font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                          {exp.role}
                        </h3>
                        <p className="text-accent font-medium text-sm">{exp.company}</p>
                      </div>
                      <span className="inline-flex px-3 py-1 text-[11px] sm:text-xs font-medium rounded-full bg-primary/8 text-primary border border-primary/15 whitespace-nowrap self-start">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mt-2">
                      {exp.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ExperiencePage;
