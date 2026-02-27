import { motion } from "framer-motion";
import { Download, Briefcase } from "lucide-react";
import { personalInfo, socialIcons } from "@/data/portfolio-data";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/layout/PageTransition";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <PageTransition>
      <div className="min-h-[calc(100vh-80px)] py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-primary text-xs font-medium tracking-[0.3em] uppercase"
            >
              {t("about.label")}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mt-4 mb-8 leading-tight"
            >
              {t("about.title1")}
              <br />
              <span className="text-gradient">{t("about.title2")}</span> {t("about.title3")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-muted-foreground text-sm sm:text-base md:text-lg leading-relaxed mb-10"
            >
              {personalInfo.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-3 mb-10"
            >
              {socialIcons.map(({ icon: Icon, href, label }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-border/40 bg-card text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.55 + i * 0.08, type: "spring" }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button size="lg" className="font-display font-semibold" asChild>
                <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="me-2 h-4 w-4" />
                  {t("about.downloadCV")}
                </a>
              </Button>
              <Button size="lg" variant="outline" className="font-display font-semibold" asChild>
                <a href={personalInfo.hireUrl} target="_blank" rel="noopener noreferrer">
                  <Briefcase className="me-2 h-4 w-4" />
                  {t("about.hireMe")}
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default AboutPage;
