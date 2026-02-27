import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import { useLanguage } from "@/contexts/LanguageContext";

const ProjectsPage = () => {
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
            {t("projects.label")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-14"
          >
            {t("projects.title1")} <span className="text-gradient">{t("projects.title2")}</span>
          </motion.h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 max-w-6xl">
            {projectsData.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                whileHover={{ y: -8 }}
                className="group block rounded-2xl overflow-hidden border border-border/30 bg-card hover:border-primary/25 transition-all duration-400"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center">
                    <div className="px-5 py-2 rounded-full bg-primary text-primary-foreground font-display font-semibold text-xs flex items-center gap-1.5">
                      {t("projects.visit")}
                      <ArrowUpRight size={13} />
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <span className="text-[10px] sm:text-xs text-muted-foreground">{t("projects.webTemplate")}</span>
                  </div>
                  <motion.div
                    className="p-1.5 rounded-full border border-border/30 text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-all duration-300"
                    whileHover={{ rotate: 45 }}
                  >
                    <ArrowUpRight size={12} />
                  </motion.div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectsPage;
