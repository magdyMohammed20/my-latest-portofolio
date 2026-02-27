import { motion } from "framer-motion";
import { socialIcons } from "@/data/portfolio-data";

const Footer = () => (
  <footer className="border-t border-border/30 py-10 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
    <div className="container mx-auto px-6 flex flex-col items-center gap-6 relative z-10">
      <div className="flex gap-3">
        {socialIcons.map(({ icon: Icon, href, label }, i) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl border border-border/30 bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
            aria-label={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4, scale: 1.1 }}
          >
            <Icon size={18} />
          </motion.a>
        ))}
      </div>
      <motion.p
        className="text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        © 2025 Magdy Mohammed. Built with passion.
      </motion.p>
    </div>
  </footer>
);

export default Footer;
