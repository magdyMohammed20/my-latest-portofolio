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

// Devicon CDN mapping for skill logos
const skillIcons: Record<string, string> = {
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  Pug: "https://cdn.simpleicons.org/pug/A86454",
  SASS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Formik: "https://cdn.simpleicons.org/formik/2563EB",
  "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  Redux: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  Storybook: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg",
  "React Table": "https://cdn.simpleicons.org/reacttable/FF4154",
  "Styled Components": "https://cdn.simpleicons.org/styledcomponents/DB7093",
  "Material UI": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
  "Material Table": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
  "React Filestack": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Vue.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  Vuetify: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Gulp: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gulp/gulp-plain.svg",
  NPM: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  Prettier: "https://cdn.simpleicons.org/prettier/F7B93E",
  ESLint: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eslint/eslint-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
};

const SkillCard = ({ name, index, variant }: { name: string; index: number; variant: "primary" | "accent" }) => (
  <motion.div
    variants={cardVariants}
    whileHover={{
      scale: 1.08,
      y: -10,
      rotateY: 5,
      boxShadow:
        variant === "primary"
          ? "0 24px 48px -12px hsl(234 89% 74% / 0.3), 0 0 0 1px hsl(234 89% 74% / 0.15)"
          : "0 24px 48px -12px hsl(172 66% 50% / 0.3), 0 0 0 1px hsl(172 66% 50% / 0.15)",
      transition: { type: "spring", stiffness: 400, damping: 15 },
    }}
    whileTap={{ scale: 0.95 }}
    className={`relative group overflow-hidden rounded-xl border p-4 sm:p-5 transition-colors duration-300 flex flex-col items-center gap-3 text-center ${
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

    {/* Icon */}
    <motion.div
      className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center"
      whileHover={{ rotate: [0, -12, 12, -6, 0], scale: 1.15, transition: { duration: 0.6, ease: "easeInOut" } }}
    >
      {skillIcons[name] ? (
        <img
          src={skillIcons[name]}
          alt={name}
          className="w-full h-full object-contain drop-shadow-md"
          loading="lazy"
        />
      ) : (
        <div
          className={`w-full h-full rounded-lg flex items-center justify-center text-lg font-bold ${
            variant === "primary" ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"
          }`}
        >
          {name.charAt(0)}
        </div>
      )}
    </motion.div>

    <span
      className={`relative z-10 text-xs sm:text-sm font-semibold leading-tight ${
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
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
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
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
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
