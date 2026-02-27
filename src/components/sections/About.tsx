import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Download, Briefcase } from "lucide-react";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">About Me</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8 rounded-full" />

          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            {personalInfo.bio}
          </p>

          <div className="flex justify-center gap-3 mb-8">
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-border/50 bg-card text-muted-foreground hover:text-primary hover:border-primary/50 hover:glow-primary transition-all duration-300"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <a href={personalInfo.cvUrl} download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={`mailto:${personalInfo.email}`}>
                <Briefcase className="mr-2 h-4 w-4" />
                Hire Me
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
