import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolio-data";
import PageTransition from "@/components/layout/PageTransition";
import { Code2, Wrench, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

// Devicon CDN mapping — using themed versions where needed
const skillIcons: Record<string, { light: string; dark: string }> = {
  HTML: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  CSS: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  JavaScript: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  Bootstrap: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  Pug: { light: "https://cdn.simpleicons.org/pug/A86454", dark: "https://cdn.simpleicons.org/pug/DBA585" },
  SASS: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" },
  React: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  Formik: { light: "https://cdn.simpleicons.org/formik/2563EB", dark: "https://cdn.simpleicons.org/formik/6B8AFF" },
  "Tailwind CSS": { light: "https://cdn.simpleicons.org/tailwindcss/06B6D4", dark: "https://cdn.simpleicons.org/tailwindcss/38BDF8" },
  Redux: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
  Storybook: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg" },
  "React Table": { light: "https://cdn.simpleicons.org/reacttable/FF4154", dark: "https://cdn.simpleicons.org/reacttable/FF6B7A" },
  "Styled Components": { light: "https://cdn.simpleicons.org/styledcomponents/DB7093", dark: "https://cdn.simpleicons.org/styledcomponents/F0A0B8" },
  "Material UI": { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
  "Material Table": { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg" },
  "React Filestack": { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  "Vue.js": { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" },
  Vuetify: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg" },
  "Next.js": { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", dark: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
  Gulp: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gulp/gulp-plain.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gulp/gulp-plain.svg" },
  NPM: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
  Git: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  Prettier: { light: "https://cdn.simpleicons.org/prettier/F7B93E", dark: "https://cdn.simpleicons.org/prettier/F7B93E" },
  ESLint: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eslint/eslint-original.svg", dark: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eslint/eslint-original.svg" },
  GitHub: { light: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", dark: "https://cdn.simpleicons.org/github/FFFFFF" },
};

const SkillCard = ({ name, variant, isDark }: { name: string; variant: "primary" | "accent"; isDark: boolean }) => {
  const icons = skillIcons[name];
  const iconUrl = icons ? (isDark ? icons.dark : icons.light) : null;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -6,
        scale: 1.04,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.97 }}
      className={`relative group overflow-hidden rounded-xl border p-4 sm:p-5 flex flex-col items-center gap-3 text-center transition-colors duration-200 ${
        variant === "primary"
          ? "border-primary/15 bg-primary/[0.03] hover:border-primary/40 hover:bg-primary/[0.08]"
          : "border-accent/15 bg-accent/[0.03] hover:border-accent/40 hover:bg-accent/[0.08]"
      }`}
    >
      {/* Glow */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          variant === "primary"
            ? "bg-gradient-to-br from-primary/10 via-transparent to-transparent"
            : "bg-gradient-to-br from-accent/10 via-transparent to-transparent"
        }`}
      />

      {/* Icon */}
      <div className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center">
        {iconUrl ? (
          <img
            src={iconUrl}
            alt={name}
            className="w-full h-full object-contain drop-shadow-sm"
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
      </div>

      <span
        className={`relative z-10 text-xs sm:text-sm font-semibold leading-tight ${
          variant === "primary" ? "text-primary" : "text-accent"
        }`}
      >
        {name}
      </span>
    </motion.div>
  );
};

const SkillsPage = () => {
  // Detect theme from document
  const isDark = typeof document !== "undefined" && !document.documentElement.classList.contains("light");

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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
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
                {skillsData.languages.map((skill) => (
                  <SkillCard key={skill} name={skill} variant="primary" isDark={isDark} />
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
                {skillsData.tools.map((skill) => (
                  <SkillCard key={skill} name={skill} variant="accent" isDark={isDark} />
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
