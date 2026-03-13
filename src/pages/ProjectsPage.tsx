import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {projectsData.map((project, i) => (
              <motion.a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
                whileTap={{ scale: 0.97 }}
                className="group relative block rounded-2xl overflow-hidden border border-border/10 bg-card/30 backdrop-blur-xl transition-all duration-300 flex flex-col"
              >
                {/* Gradient border effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, hsl(var(--primary) / 0.12), transparent 30%, transparent 70%, hsl(var(--accent) / 0.12))`,
                  }}
                />

                {/* Image section */}
                <div className="aspect-[16/10] overflow-hidden relative">
                  <LazyImage
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1 }}
                      className="px-5 py-2 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground font-display font-semibold text-xs flex items-center gap-2 shadow-lg"
                      style={{ boxShadow: "0 8px 32px hsl(var(--primary) / 0.3)" }}
                    >
                      <ExternalLink size={13} />
                      Visit Project
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-4 sm:p-5 flex items-center justify-between">
                  <h3 className="text-sm sm:text-base font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300 truncate">
                    {project.title}
                  </h3>
                  <div className="p-1.5 rounded-lg border border-border/20 text-muted-foreground group-hover:text-primary group-hover:border-primary/30 group-hover:bg-primary/5 transition-all duration-300 flex-shrink-0 ml-3">
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                </div>

                {/* Bottom shimmer */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectsPage;
