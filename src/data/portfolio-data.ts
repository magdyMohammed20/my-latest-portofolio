import { Github, Linkedin, Twitter, Instagram } from "lucide-react";

export const personalInfo = {
  name: "Magdy Mohammed",
  role: "Front End Developer",
  bio: "I am Mid-level Front End Developer able to build a Web presence from the ground up - from concept, navigation, layout and programming. Skilled at writing well-designed, testable and efficient code using current best practices in Web development. Fast learner, hard worker and team player who is proficient in an array of scripting languages and multimedia Web tools. I have excellent design & coding skills, as well as an ability to convert requirements into exciting online applications.",
  social: {
    github: "https://github.com/magdy-mohammed",
    linkedin: "https://linkedin.com/in/magdy-mohammed",
    twitter: "https://twitter.com/magdy_dev",
    instagram: "https://instagram.com/magdy_dev",
  },
  cvUrl: "https://www.mediafire.com/file/asv2qa99c1r0lm9/Magdy_Mohammed_Abd_El-hamid_CV.pdf/file",
  hireUrl: "https://mostaql.com/u/Magdy_Mo10",
};

export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Experience", path: "/experience" },
  { label: "Projects", path: "/projects" },
];

export const skillsData = {
  languages: [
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
  // {
  //   company: "Asad Holding",
  //   role: "Senior UI Developer",
  //   period: "Sep 2024 – Present",
  //   description: "Building modern web interfaces for enterprise solutions, implementing design systems, and ensuring cross-browser compatibility.",
  // },
  // {
  //   company: "Matrix",
  //   role: "Vue.js Front End Developer",
  //   period: "Sep 2024 – Present",
  //   description: "Developing dynamic web applications using Vue.js and Vuetify, implementing state management with Vuex, and building reusable component libraries.",
  // },
];

export interface Project {
  title: string;
  url: string;
  image: string;
}

export const projectsData: Project[] = [
  {
    title: "Bright Template",
    url: "https://bright-nine.vercel.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/Bright.49f1fce7.PNG",
  },
  {
    title: "Educational Template",
    url: "https://educational-template.vercel.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/Education.9f834384.PNG",
  },
  {
    title: "Event Template",
    url: "https://events-template.vercel.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/NewEvent.85e20dd7.PNG",
  },
  {
    title: "Tailwind Template",
    url: "https://tailwind-react-template.vercel.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/Tailwind.ea8ab441.PNG",
  },
  {
    title: "Conference Template",
    url: "https://application-on-bootstrap-4.vercel.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/TheEvent.d917dc0a.PNG",
  },
  {
    title: "React Countries API",
    url: "https://621d5b2171ee2e52b98616d9--competent-lichterman-f484dd.netlify.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/countries.8121080f.PNG",
  },
  {
    title: "TailwindCSS App",
    url: "https://basic-tailwindcss-with-react.vercel.app/",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/tailwindapp.a9469191.png",
  },
];

export const socialIcons = [
  { icon: Github, href: personalInfo.social.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personalInfo.social.twitter, label: "Twitter" },
  { icon: Instagram, href: personalInfo.social.instagram, label: "Instagram" },
];
