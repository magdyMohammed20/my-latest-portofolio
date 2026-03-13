import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolio-data";
import { useTheme } from "@/contexts/ThemeContext";
import PageTransition from "@/components/layout/PageTransition";
import AnimatedBackground from "@/components/layout/AnimatedBackground";
import { Code2, Wrench, Sparkles } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.03, delayChildren: 0.3 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const skillIcons: Record<string, { light: string; dark: string }> = {
  HTML: { light: "https://cdn.simpleicons.org/html5/E34F26", dark: "https://cdn.simpleicons.org/html5/E34F26" },
  CSS: { light: "https://cdn.simpleicons.org/css/1572B6", dark: "https://cdn.simpleicons.org/css/1572B6" },
  JavaScript: { light: "https://cdn.simpleicons.org/javascript/F7DF1E", dark: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  PugJS: { light: "https://cdn.simpleicons.org/pug/A86454", dark: "https://cdn.simpleicons.org/pug/DBA58C" },
  SASS: { light: "https://cdn.simpleicons.org/sass/CC6699", dark: "https://cdn.simpleicons.org/sass/CC6699" },
  Bootstrap: { light: "https://cdn.simpleicons.org/bootstrap/7952B3", dark: "https://cdn.simpleicons.org/bootstrap/9B6FD4" },
  React: { light: "https://cdn.simpleicons.org/react/087EA4", dark: "https://cdn.simpleicons.org/react/61DAFB" },
  "Vue.js": { light: "https://cdn.simpleicons.org/vuedotjs/4FC08D", dark: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
  "Next.js": { light: "https://cdn.simpleicons.org/nextdotjs/000000", dark: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
  Gatsby: { light: "https://cdn.simpleicons.org/gatsby/663399", dark: "https://cdn.simpleicons.org/gatsby/9B6FD4" },
  "Tailwind CSS": { light: "https://cdn.simpleicons.org/tailwindcss/06B6D4", dark: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
  "Material UI": { light: "https://cdn.simpleicons.org/mui/007FFF", dark: "https://cdn.simpleicons.org/mui/29B6F6" },
  Vuetify: { light: "https://cdn.simpleicons.org/vuetify/1867C0", dark: "https://cdn.simpleicons.org/vuetify/42A5F5" },
  Redux: { light: "https://cdn.simpleicons.org/redux/764ABC", dark: "https://cdn.simpleicons.org/redux/B39DDB" },
  "Formik & Yup": { light: "https://cdn.simpleicons.org/react/087EA4", dark: "https://cdn.simpleicons.org/react/61DAFB" },
  VeeValidate: { light: "https://cdn.simpleicons.org/vuedotjs/4FC08D", dark: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
  "Vue Router": { light: "https://cdn.simpleicons.org/vuedotjs/4FC08D", dark: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
  "Styled Components": { light: "https://cdn.simpleicons.org/styledcomponents/DB7093", dark: "https://cdn.simpleicons.org/styledcomponents/DB7093" },
  "React Table": { light: "https://cdn.simpleicons.org/reacttable/FF4154", dark: "https://cdn.simpleicons.org/reacttable/FF4154" },
  "React Filestack": { light: "https://cdn.simpleicons.org/react/087EA4", dark: "https://cdn.simpleicons.org/react/61DAFB" },
  Axios: { light: "https://cdn.simpleicons.org/axios/5A29E4", dark: "https://cdn.simpleicons.org/axios/7C4DFF" },
  "React i18next": { light: "https://cdn.simpleicons.org/i18next/26A69A", dark: "https://cdn.simpleicons.org/i18next/26A69A" },
  "React Joyride": { light: "https://cdn.simpleicons.org/react/087EA4", dark: "https://cdn.simpleicons.org/react/61DAFB" },
  "Vue Signature Pad": { light: "https://cdn.simpleicons.org/vuedotjs/4FC08D", dark: "https://cdn.simpleicons.org/vuedotjs/4FC08D" },
  Jest: { light: "https://cdn.simpleicons.org/jest/C21325", dark: "https://cdn.simpleicons.org/jest/EF5350" },
  "React Testing Library": { light: "https://cdn.simpleicons.org/testinglibrary/E33332", dark: "https://cdn.simpleicons.org/testinglibrary/E33332" },
  GulpJS: { light: "https://cdn.simpleicons.org/gulp/CF4647", dark: "https://cdn.simpleicons.org/gulp/CF4647" },
  NPM: { light: "https://cdn.simpleicons.org/npm/CB3837", dark: "https://cdn.simpleicons.org/npm/CB3837" },
  Git: { light: "https://cdn.simpleicons.org/git/F05032", dark: "https://cdn.simpleicons.org/git/F05032" },
  GitHub: { light: "https://cdn.simpleicons.org/github/181717", dark: "https://cdn.simpleicons.org/github/FFFFFF" },
  Bitbucket: { light: "https://cdn.simpleicons.org/bitbucket/0052CC", dark: "https://cdn.simpleicons.org/bitbucket/2684FF" },
  Prettier: { light: "https://cdn.simpleicons.org/prettier/F7B93E", dark: "https://cdn.simpleicons.org/prettier/F7B93E" },
  ESLint: { light: "https://cdn.simpleicons.org/eslint/4B32C3", dark: "https://cdn.simpleicons.org/eslint/7C4DFF" },
  Jira: { light: "https://cdn.simpleicons.org/jira/0052CC", dark: "https://cdn.simpleicons.org/jira/2684FF" },
};

const SkillCard = ({ name, variant }: { name: string; variant: "primary" | "accent" }) => {
  const { theme } = useTheme();
  const iconData = skillIcons[name] || null;
  const iconUrl = iconData ? (theme === "dark" ? iconData.dark : iconData.light) : null;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.05,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.95 }}
      className="relative group overflow-hidden rounded-xl border border-border/10 bg-card/30 backdrop-blur-xl p-3 sm:p-4 flex flex-col items-center gap-2.5 text-center transition-all duration-300"
    >
      {/* Animated border gradient on hover */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, hsl(var(--primary) / 0.15), transparent 40%, transparent 60%, hsl(var(--accent) / 0.15))`,
        }}
      />

      {/* Floating orb behind icon */}
      <div className={`absolute top-1 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-500 ${
        variant === "primary" ? "bg-primary/20" : "bg-accent/20"
      }`} />

      <div className="relative z-10 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl bg-background/60 border border-border/20 p-2 group-hover:border-primary/30 group-hover:shadow-lg transition-all duration-300"
        style={{
          boxShadow: "0 4px 20px hsl(var(--primary) / 0.0)",
        }}
      >
        {iconUrl ? (
          <img
            src={iconUrl}
            alt={name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                const fallback = document.createElement("div");
                fallback.className = `w-full h-full rounded-lg flex items-center justify-center text-sm font-bold ${
                  variant === "primary" ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"
                }`;
                fallback.textContent = name.charAt(0);
                parent.appendChild(fallback);
              }
            }}
          />
        ) : (
          <div
            className={`w-full h-full rounded-lg flex items-center justify-center text-sm font-bold ${
              variant === "primary" ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"
            }`}
          >
            {name.charAt(0)}
          </div>
        )}
      </div>

      <span className="relative z-10 text-[10px] sm:text-xs font-semibold leading-tight text-muted-foreground group-hover:text-foreground transition-colors duration-300">
        {name}
      </span>

      {/* Bottom shimmer line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
};

const SkillsPage = () => {
  return (
    <PageTransition>
      <AnimatedBackground variant="skills" />
      <div className="min-h-[calc(100vh-64px)] py-10 sm:py-14">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="flex items-center gap-2 mb-3"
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
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold"
            >
              Skills & <span className="text-gradient">Technologies</span>
            </motion.h1>
          </div>

          <div className="space-y-8 sm:space-y-10">
            {/* Languages & Frameworks */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="flex items-center gap-3 mb-4 sm:mb-5"
              >
                <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary/10 border border-primary/20">
                  <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
                </div>
                <h3 className="text-sm font-display font-bold text-foreground">
                  Languages & Frameworks
                </h3>
                <motion.div
                  className="flex-1 h-px bg-gradient-to-r from-primary/30 to-transparent ml-2"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2.5 sm:gap-3"
              >
                {skillsData.languages.map((skill) => (
                  <SkillCard key={skill} name={skill} variant="primary" />
                ))}
              </motion.div>
            </div>

            {/* Tools & Workflow */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="flex items-center gap-3 mb-4 sm:mb-5"
              >
                <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-accent/10 border border-accent/20">
                  <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
                </div>
                <h3 className="text-sm font-display font-bold text-foreground">
                  Tools & Workflow
                </h3>
                <motion.div
                  className="flex-1 h-px bg-gradient-to-r from-accent/30 to-transparent ml-2"
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                />
              </motion.div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2.5 sm:gap-3"
              >
                {skillsData.tools.map((skill) => (
                  <SkillCard key={skill} name={skill} variant="accent" />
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
