import { socialIcons } from "@/data/portfolio-data";

const Footer = () => (
  <footer className="border-t border-border/50 py-8">
    <div className="container mx-auto px-6 flex flex-col items-center gap-4">
      <div className="flex gap-4">
        {socialIcons.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
            aria-label={label}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        © 2025 Magdy Mohammed. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
