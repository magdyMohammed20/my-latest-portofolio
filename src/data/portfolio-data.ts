import { Github, Linkedin, Twitter, Instagram, ExternalLink } from "lucide-react";

export const personalInfo = {
  name: "Magdy Mohammed",
  role: "Front End Developer",
  bio: "Passionate Front End Developer with 5+ years of experience building modern, responsive web applications. I specialize in React, Vue.js, and Next.js ecosystems, turning complex designs into pixel-perfect, performant user interfaces. Committed to clean code, accessibility, and delivering exceptional user experiences.",
  social: {
    github: "https://github.com/magdy-mohammed",
    linkedin: "https://linkedin.com/in/magdy-mohammed",
    twitter: "https://twitter.com/magdy_dev",
    instagram: "https://instagram.com/magdy_dev",
  },
  cvUrl: "#",
  email: "magdy@example.com",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
];

export interface Skill {
  name: string;
  icon?: string;
}

export const skillsData = {
  frameworks: [
    "HTML", "CSS", "JavaScript", "Bootstrap", "Pug", "SASS",
    "React", "Formik", "Tailwind CSS", "Redux", "Storybook",
    "React Table", "Styled Components", "Material UI",
    "Material Table", "React Filestack", "Vue.js", "Vuetify", "Next.js",
  ],
  tools: ["Gulp", "NPM", "Git", "Prettier", "ESLint", "GitHub"],
};

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export const experienceData: Experience[] = [
  {
    company: "Mostaql",
    role: "Freelancer",
    period: "Jan 2019 – Apr 2022",
    description: "Delivered 50+ freelance projects including landing pages, dashboards, and e-commerce interfaces using HTML, CSS, JavaScript, and React.",
  },
  {
    company: "LeadsMart",
    role: "Front End Developer",
    period: "Apr 2022 – Feb 2023",
    description: "Built and maintained responsive web applications, implemented reusable component libraries, and optimized front-end performance.",
  },
  {
    company: "ASSET Technology Group",
    role: "Software Engineer",
    period: "Feb 2023 – Present",
    description: "Developing enterprise-grade applications using React and Next.js, collaborating with cross-functional teams to deliver scalable solutions.",
  },
  {
    company: "SamValley",
    role: "Senior Front End Developer",
    period: "Mar 2024 – Oct 2024",
    description: "Led front-end architecture decisions, mentored junior developers, and implemented complex UI features with React and Tailwind CSS.",
  },
  {
    company: "Amanah Teknologia",
    role: "Senior UI Developer",
    period: "Mar 2024 – Present",
    description: "Designing and developing sophisticated user interfaces for fintech applications with focus on accessibility and performance.",
  },
  {
    company: "Asad Holding",
    role: "Senior UI Developer",
    period: "Sep 2024 – Present",
    description: "Building modern web interfaces for enterprise solutions, implementing design systems, and ensuring cross-browser compatibility.",
  },
  {
    company: "Matrix",
    role: "Vue.js Front End Developer",
    period: "Sep 2024 – Present",
    description: "Developing dynamic web applications using Vue.js and Vuetify, implementing state management with Vuex, and building reusable component libraries.",
  },
];

export interface Project {
  title: string;
  url: string;
  image: string;
}

export const projectsData: Project[] = [
  {
    title: "Bright Template",
    url: "https://magdy-mohammed.github.io/Bright-Template/",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "Educational Template",
    url: "https://magdy-mohammed.github.io/Educational-Template/",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
  },
  {
    title: "Event Template",
    url: "https://magdy-mohammed.github.io/Event-Template/",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
  },
  {
    title: "Tailwind Template",
    url: "https://magdy-mohammed.github.io/Tailwind-Template/",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
  },
  {
    title: "Conference Template",
    url: "https://magdy-mohammed.github.io/Conference-Template/",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop",
  },
  {
    title: "React Countries API",
    url: "https://magdy-mohammed.github.io/React-Countries-API/",
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=600&h=400&fit=crop",
  },
  {
    title: "TailwindCSS App",
    url: "https://magdy-mohammed.github.io/TailwindCss-App/",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
  },
];

export const socialIcons = [
  { icon: Github, href: personalInfo.social.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personalInfo.social.twitter, label: "Twitter" },
  { icon: Instagram, href: personalInfo.social.instagram, label: "Instagram" },
];
