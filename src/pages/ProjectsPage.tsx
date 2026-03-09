import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import LazyImage from "@/components/LazyImage";

const ProjectsPage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="projects" />
      <div className="min-h-[calc(100vh-64px)] flex flex-col py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl flex flex-col flex-1">
          <div className="mb-8 sm:mb-10">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-primary text-xs font-medium tracking-[0.3em] uppercase"
            >
              Portfolio
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-3"
            >
              Latest <span className="text-gradient">Works</span>
            </motion.h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projectsData.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
                whileTap={{ scale: 0.98 }}
                className="group relative block rounded-2xl overflow-hidden border border-border/20 bg-card/40 backdrop-blur-md hover:border-primary/30 transition-all duration-300 flex flex-col"
              >
                {/* Top gradient strip */}
                <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary opacity-40 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="aspect-[16/10] overflow-hidden relative">
                  <LazyImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground font-display font-semibold text-xs flex items-center gap-1.5">
                      Visit
                      <ArrowUpRight size={13} />
                    </div>
                  </div>
                </div>

                <div className="p-3 sm:p-4 flex items-center justify-between">
                  <h3 className="text-xs sm:text-sm font-display font-bold text-foreground group-hover:text-primary transition-colors duration-200 truncate">
                    {project.title}
                  </h3>
                  <div className="p-1 rounded-full border border-border/30 text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-colors duration-200 flex-shrink-0 ml-2">
                    <ArrowUpRight size={11} />
                  </div>
                </div>

                {/* Hover corner glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectsPage;
