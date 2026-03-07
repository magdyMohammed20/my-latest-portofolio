import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import LazyImage from "@/components/LazyImage";

const ProjectsPage = () => {
  const currentProjects = projectsData.filter((p) => p.category === "current");
  const previousProjects = projectsData.filter((p) => p.category === "previous");

  const renderGrid = (projects: typeof projectsData, startDelay = 0.15) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {projects.map((project, i) => (
        <motion.a
          key={project.title}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: startDelay + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2, ease: "easeOut" } }}
          whileTap={{ scale: 0.98 }}
          className="group block rounded-2xl overflow-hidden border border-border/30 bg-card hover:border-primary/25 transition-colors duration-200"
        >
          <div className="aspect-[16/10] overflow-hidden relative">
            <LazyImage
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="px-5 py-2 rounded-full bg-primary text-primary-foreground font-display font-semibold text-xs flex items-center gap-1.5">
                Visit
                <ArrowUpRight size={13} />
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-display font-bold text-foreground group-hover:text-primary transition-colors duration-200">
                {project.title}
              </h3>
              <span className="text-[10px] sm:text-xs text-muted-foreground">Web Template</span>
            </div>
            <div className="p-1.5 rounded-full border border-border/30 text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-colors duration-200">
              <ArrowUpRight size={12} />
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  );

  return (
    <PageTransition>
      <AnimatedBackground variant="projects" />
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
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
            className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-14"
          >
            Latest <span className="text-gradient">Works</span>
          </motion.h1>

          {/* Current Projects */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
                Current Projects
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-accent/30 to-transparent" />
            </motion.div>
            {renderGrid(currentProjects, 0.3)}
          </div>

          {/* Previous Projects */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-2 w-2 rounded-full bg-muted-foreground" />
              <h2 className="text-lg sm:text-xl font-display font-bold text-foreground">
                Previous Projects
              </h2>
              <div className="flex-1 h-px bg-gradient-to-r from-muted-foreground/30 to-transparent" />
            </motion.div>
            {renderGrid(previousProjects, 0.55)}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectsPage;
