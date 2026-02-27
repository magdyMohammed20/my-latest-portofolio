import { motion } from "framer-motion";
import { socialIcons } from "@/data/portfolio-data";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border/30 py-8 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center gap-5">
        <div className="flex gap-3">
          {socialIcons.map(({ icon: Icon, href, label }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-border/30 bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300"
              aria-label={label}
              whileHover={{ y: -3, scale: 1.08 }}
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
