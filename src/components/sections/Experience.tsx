import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { experienceData } from "@/data/portfolio-data";
import { Briefcase } from "lucide-react";

const TimelineItem = ({
  exp,
  index,
}: {
  exp: (typeof experienceData)[0];
  index: number;
}) => {
  const isLeft = index % 2 === 0;
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="relative flex items-center md:justify-center">
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`w-full md:w-5/12 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"}`}
      >
        <div className="p-6 rounded-2xl border border-border/50 bg-card hover:border-primary/30 transition-all duration-300 group">
          <span className="text-xs font-medium text-primary tracking-wider uppercase">
            {exp.period}
          </span>
          <h3 className="text-lg font-bold text-foreground mt-1">{exp.role}</h3>
          <p className="text-accent font-medium text-sm">{exp.company}</p>
          <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
            {exp.description}
          </p>
        </div>
      </motion.div>

      {/* Dot on timeline - visible only on md+ */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: 0.3, type: "spring" }}
        className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10 shadow-[0_0_12px_hsl(263_70%_66%/0.5)]"
      />
    </div>
  );
};

const Experience = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Experience</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground">My professional journey</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

          <div className="space-y-12">
            {experienceData.map((exp, i) => (
              <TimelineItem key={exp.company + exp.role} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
