import { motion } from "framer-motion";
import { experienceData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import { useLanguage } from "@/contexts/LanguageContext";

const ExperiencePage = () => {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-xs font-medium tracking-[0.3em] uppercase"
          >
            {t("exp.label")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-14"
          >
            {t("exp.title1")} <span className="text-gradient">{t("exp.title2")}</span>
          </motion.h1>

          <div className="relative max-w-4xl">
            {/* Vertical line */}
            <div className="absolute start-[15px] sm:start-[19px] top-2 bottom-2 w-px bg-border/40" />
            <motion.div
              className="absolute start-[15px] sm:start-[19px] top-2 w-px bg-gradient-to-b from-primary via-accent to-primary"
              initial={{ height: 0 }}
              animate={{ height: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            />

            <div className="space-y-0">
              {experienceData.map((exp, i) => (
                <motion.div
                  key={exp.company + exp.role}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.1, duration: 0.5 }}
                  className="relative flex gap-5 sm:gap-7 pb-8 sm:pb-10 last:pb-0"
                >
                  {/* Dot */}
                  <div className="relative z-10 mt-1.5 shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 300 }}
                      className="w-[10px] h-[10px] sm:w-[12px] sm:h-[12px] rounded-full bg-primary shadow-[0_0_12px_hsl(234_89%_74%/0.4)] ring-4 ring-background"
                    />
                  </div>

                  {/* Card */}
                  <div className="flex-1 p-5 sm:p-6 rounded-2xl border border-border/30 bg-card/60 backdrop-blur-sm hover:border-primary/25 hover:bg-card/80 transition-all duration-400 group">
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
                  </div>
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
