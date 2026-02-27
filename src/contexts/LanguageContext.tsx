import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "en" | "ar";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",

    // Home
    "home.available": "Available for hire",
    "home.viewWork": "View My Work",
    "home.downloadCV": "Download CV",

    // About
    "about.label": "About Me",
    "about.title1": "Crafting digital",
    "about.title2": "experiences",
    "about.title3": "that matter",
    "about.downloadCV": "Download CV",
    "about.hireMe": "Hire Me",

    // Skills
    "skills.label": "What I Know",
    "skills.title1": "Skills &",
    "skills.title2": "Technologies",
    "skills.languages": "Languages & Frameworks",
    "skills.tools": "Tools",

    // Experience
    "exp.label": "Career Path",
    "exp.title1": "Professional",
    "exp.title2": "Experience",

    // Projects
    "projects.label": "Portfolio",
    "projects.title1": "Latest",
    "projects.title2": "Works",
    "projects.visit": "Visit",
    "projects.webTemplate": "Web Template",

    // Footer
    "footer.rights": "© 2025 Magdy Mohammed. All rights reserved.",

    // Theme
    "theme.light": "Light",
    "theme.dark": "Dark",
  },
  ar: {
    // Nav
    "nav.home": "الرئيسية",
    "nav.about": "عني",
    "nav.skills": "المهارات",
    "nav.experience": "الخبرات",
    "nav.projects": "المشاريع",

    // Home
    "home.available": "متاح للتوظيف",
    "home.viewWork": "شاهد أعمالي",
    "home.downloadCV": "تحميل السيرة الذاتية",

    // About
    "about.label": "نبذة عني",
    "about.title1": "صناعة تجارب",
    "about.title2": "رقمية",
    "about.title3": "ذات معنى",
    "about.downloadCV": "تحميل السيرة الذاتية",
    "about.hireMe": "وظفني",

    // Skills
    "skills.label": "ما أعرفه",
    "skills.title1": "المهارات و",
    "skills.title2": "التقنيات",
    "skills.languages": "اللغات والأطر البرمجية",
    "skills.tools": "الأدوات",

    // Experience
    "exp.label": "المسار المهني",
    "exp.title1": "الخبرة",
    "exp.title2": "المهنية",

    // Projects
    "projects.label": "معرض الأعمال",
    "projects.title1": "أحدث",
    "projects.title2": "الأعمال",
    "projects.visit": "زيارة",
    "projects.webTemplate": "قالب ويب",

    // Footer
    "footer.rights": "© 2025 مجدي محمد. جميع الحقوق محفوظة.",

    // Theme
    "theme.light": "فاتح",
    "theme.dark": "داكن",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    return (localStorage.getItem("lang") as Lang) || "en";
  });

  const dir = lang === "ar" ? "rtl" : "ltr";

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("lang", newLang);
  };

  const t = (key: string) => translations[lang][key] || key;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
