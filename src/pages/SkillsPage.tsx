import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import { Code2, Wrench, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, rotateX: 15, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const SkillCard = ({ name, index, variant }: { name: string; index: number; variant: "primary" | "accent" }) => (
  <motion.div
    variants={cardVariants}
    whileHover={{
      scale: 1.05,
      y: -8,
      rotateY: 5,
      boxShadow:
        variant === "primary"
          ? "0 20px 40px -12px hsl(234 89% 74% / 0.25), 0 0 0 1px hsl(234 89% 74% / 0.1)"
          : "0 20px 40px -12px hsl(172 66% 50% / 0.25), 0 0 0 1px hsl(172 66% 50% / 0.1)",
    }}
    whileTap={{ scale: 0.97 }}
    className={`relative group overflow-hidden rounded-xl border p-4 sm:p-5 transition-colors duration-300 ${
      variant === "primary"
        ? "border-primary/15 bg-primary/[0.03] hover:border-primary/40 hover:bg-primary/[0.08]"
        : "border-accent/15 bg-accent/[0.03] hover:border-accent/40 hover:bg-accent/[0.08]"
    }`}
    style={{ perspective: 800 }}
  >
    {/* Glow effect on hover */}
    <div
      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
        variant === "primary"
          ? "bg-gradient-to-br from-primary/10 via-transparent to-transparent"
          : "bg-gradient-to-br from-accent/10 via-transparent to-transparent"
      }`}
    />

    {/* Number badge */}
    <span
      className={`absolute top-2 right-2 sm:top-3 sm:right-3 text-[10px] font-mono opacity-30 group-hover:opacity-60 transition-opacity ${
        variant === "primary" ? "text-primary" : "text-accent"
      }`}
    >
      {String(index + 1).padStart(2, "0")}
    </span>

    <span
      className={`relative z-10 text-xs sm:text-sm font-semibold ${
        variant === "primary" ? "text-primary" : "text-accent"
      }`}
    >
      {name}
    </span>
  </motion.div>
);

const SkillsPage = () => {
  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="relative mb-16 sm:mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.06, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute -top-16 -left-8 w-48 h-48 sm:w-72 sm:h-72 rounded-full bg-primary blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.04, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="absolute -top-8 left-32 w-40 h-40 sm:w-56 sm:h-56 rounded-full bg-accent blur-3xl"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-2 mb-4"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-primary text-xs font-medium tracking-[0.3em] uppercase">
                What I Know
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-6xl font-display font-bold"
            >
              Skills &{" "}
              <span className="text-gradient">Technologies</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-muted-foreground text-sm sm:text-base mt-4 max-w-lg"
            >
              A collection of tools and technologies I use to bring ideas to life.
            </motion.p>
          </div>

          {/* Skills Sections */}
          <div className="space-y-16 sm:space-y-20 max-w-6xl">
            {/* Languages & Frameworks */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="flex items-center gap-3 mb-6 sm:mb-8"
              >
                <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/10 border border-primary/20">
                  <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-display font-bold text-foreground">
                    Languages & Frameworks
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted-foreground">
                    {skillsData.languages.length} technologies
                  </p>
                </div>
                <motion.div
                  className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent ml-4"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3"
              >
                {skillsData.languages.map((skill, i) => (
                  <SkillCard key={skill} name={skill} index={i} variant="primary" />
                ))}
              </motion.div>
            </div>

            {/* Tools */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex items-center gap-3 mb-6 sm:mb-8"
              >
                <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-accent/10 border border-accent/20">
                  <Wrench className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-display font-bold text-foreground">
                    Tools & Workflow
                  </h3>
                  <p className="text-[11px] sm:text-xs text-muted-foreground">
                    {skillsData.tools.length} tools
                  </p>
                </div>
                <motion.div
                  className="flex-1 h-px bg-gradient-to-r from-accent/30 to-transparent ml-4"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                />
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3"
              >
                {skillsData.tools.map((skill, i) => (
                  <SkillCard key={skill} name={skill} index={i} variant="accent" />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default SkillsPage;
