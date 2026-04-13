import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolio-data";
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

// Themed gradient colors and devicon logos for each skill
const skillGradients: Record<string, [string, string]> = {
  HTML: ["#E34F26", "#FF6B35"],
  CSS: ["#1572B6", "#33A0FF"],
  JavaScript: ["#F7DF1E", "#FFE066"],
  PugJS: ["#A86454", "#D4917E"],
  SASS: ["#CC6699", "#E88DB8"],
  Bootstrap: ["#7952B3", "#A87FE0"],
  React: ["#61DAFB", "#00B4D8"],
  "Vue.js": ["#4FC08D", "#42D392"],
  "Next.js": ["#8B5CF6", "#A78BFA"],
  Gatsby: ["#663399", "#9B6FD4"],
  "Tailwind CSS": ["#06B6D4", "#22D3EE"],
  "Material UI": ["#007FFF", "#42A5F5"],
  Vuetify: ["#1867C0", "#42A5F5"],
  Redux: ["#764ABC", "#B39DDB"],
  "Formik & Yup": ["#61DAFB", "#00B4D8"],
  VeeValidate: ["#4FC08D", "#42D392"],
  "Vue Router": ["#4FC08D", "#42D392"],
  "Styled Components": ["#DB7093", "#FF85A1"],
  "React Table": ["#FF4154", "#FF6B6B"],
  "React Filestack": ["#61DAFB", "#00B4D8"],
  Axios: ["#5A29E4", "#7C4DFF"],
  "React i18next": ["#26A69A", "#4DB6AC"],
  "React Joyride": ["#61DAFB", "#00B4D8"],
  "Vue Signature Pad": ["#4FC08D", "#42D392"],
  Jest: ["#C21325", "#EF5350"],
  "React Testing Library": ["#E33332", "#FF6B6B"],
  GulpJS: ["#CF4647", "#FF6B6B"],
  NPM: ["#CB3837", "#EF5350"],
  Git: ["#F05032", "#FF7043"],
  GitHub: ["#8B5CF6", "#A78BFA"],
  Bitbucket: ["#0052CC", "#2684FF"],
  Prettier: ["#F7B93E", "#FFD54F"],
  ESLint: ["#4B32C3", "#7C4DFF"],
  Jira: ["#0052CC", "#2684FF"],
};

const skillLogos: Record<string, string> = {
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  JavaScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  PugJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pug/pug-original.svg",
  SASS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg",
  Bootstrap: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Vue.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Gatsby: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gatsby/gatsby-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "Material UI": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg",
  Vuetify: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuetify/vuetify-original.svg",
  Redux: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg",
  "Formik & Yup": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  VeeValidate: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  "Vue Router": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  "Styled Components": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "React Table": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "React Filestack": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  Axios: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/axios/axios-plain.svg",
  "React i18next": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "React Joyride": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Vue Signature Pad": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  Jest: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
  "React Testing Library": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  GulpJS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gulp/gulp-plain.svg",
  NPM: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  Bitbucket: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bitbucket/bitbucket-original.svg",
  Prettier: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prettier/prettier-plain.svg",
  ESLint: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eslint/eslint-original.svg",
  Jira: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg",
};

const SkillCard = ({ name }: { name: string }) => {
  const gradient = skillGradients[name] || ["#8B5CF6", "#EC4899"];

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -8,
        scale: 1.08,
        transition: { duration: 0.25, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.95 }}
      className="relative group overflow-hidden rounded-2xl border border-border/10 bg-card/20 backdrop-blur-xl p-4 flex flex-col items-center gap-3 text-center transition-all duration-300"
    >
      {/* Gradient glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${gradient[0]}15, transparent 70%)`,
        }}
      />

      {/* Icon container with gradient border */}
      <div className="relative z-10">
        <div
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${gradient[0]}18, ${gradient[1]}08)`,
            border: `1.5px solid ${gradient[0]}30`,
            boxShadow: `0 0 0 0 ${gradient[0]}00`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 4px 24px ${gradient[0]}30`;
            e.currentTarget.style.borderColor = `${gradient[0]}60`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = `0 0 0 0 ${gradient[0]}00`;
            e.currentTarget.style.borderColor = `${gradient[0]}30`;
          }}
        >
          <img
            src={skillLogos[name]}
            alt={name}
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain drop-shadow-sm"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              const fallback = document.createElement("span");
              fallback.textContent = name.charAt(0);
              fallback.className = "text-xl sm:text-2xl font-display font-black";
              fallback.style.background = `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`;
              fallback.style.webkitBackgroundClip = "text";
              fallback.style.webkitTextFillColor = "transparent";
              (e.target as HTMLImageElement).parentElement?.appendChild(fallback);
            }}
          />
        </div>

        {/* Floating dot indicator */}
        <div
          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-100 scale-0"
          style={{ background: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
        />
      </div>

      <span className="relative z-10 text-[10px] sm:text-xs font-semibold leading-tight text-muted-foreground group-hover:text-foreground transition-colors duration-300">
        {name}
      </span>

      {/* Bottom gradient line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${gradient[0]}, ${gradient[1]}, transparent)` }}
      />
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
                  <SkillCard key={skill} name={skill} />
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
                  <SkillCard key={skill} name={skill} />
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
