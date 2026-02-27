import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/portfolio-data";

const ProjectCard = ({ project, index }: { project: (typeof projectsData)[0]; index: number }) => (
  <motion.a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ delay: index * 0.08, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    whileHover={{ y: -10 }}
    className="group relative block rounded-2xl overflow-hidden border border-border/30 bg-card"
  >
    {/* Image */}
    <div className="aspect-[16/10] overflow-hidden relative">
      <motion.img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover object-top"
        loading="lazy"
        whileHover={{ scale: 1.08 }}
        transition={{ duration: 0.6 }}
      />
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

      {/* Visit button on hover */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
      >
        <motion.div
          initial={false}
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-display font-semibold text-sm flex items-center gap-2"
        >
          Visit Project
          <ArrowUpRight size={16} />
        </motion.div>
      </motion.div>
    </div>

    {/* Info bar */}
    <div className="p-5 flex items-center justify-between">
      <div>
        <h3 className="text-sm font-display font-bold text-foreground group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <span className="text-xs text-muted-foreground">Web Template</span>
      </div>
      <motion.div
        className="p-2 rounded-full border border-border/30 text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-all duration-300"
        whileHover={{ rotate: 45 }}
      >
        <ArrowUpRight size={14} />
      </motion.div>
    </div>
  </motion.a>
);

const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-primary text-xs font-medium tracking-[0.3em] uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-4">
            Latest <span className="text-gradient-gold">Works</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl">
          {projectsData.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
