import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Download, Briefcase } from "lucide-react";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-28 relative overflow-hidden">
      {/* Decorative element */}
      <motion.div
        className="absolute -right-20 top-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-primary/10 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -right-10 top-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-accent/10 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-6" ref={ref}>
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-4"
          >
            <span className="text-primary text-xs font-medium tracking-[0.3em] uppercase">About Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold mb-8 leading-tight"
          >
            Crafting digital
            <br />
            <span className="text-gradient-emerald">experiences</span> that matter
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10"
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex gap-3 mb-10"
          >
            {socialIcons.map(({ icon: Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-border/40 bg-card text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
                aria-label={label}
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="font-display font-semibold" asChild>
              <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
            <Button size="lg" variant="outline" className="font-display font-semibold" asChild>
              <a href={personalInfo.hireUrl} target="_blank" rel="noopener noreferrer">
                <Briefcase className="mr-2 h-4 w-4" />
                Hire Me
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
