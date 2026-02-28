import { motion } from "framer-motion";
import { socialIcons } from "@/data/portfolio-data";

const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center gap-5">
        <div className="flex gap-3">
          {socialIcons.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl border border-border/30 bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/30 hover:shadow-[0_0_20px_hsl(234_89%_74%/0.12)] transition-all duration-300"
              aria-label={label}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          © 2025 Magdy Mohammed. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
