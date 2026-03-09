import { Github, Linkedin, Globe } from "lucide-react";
import companyElaraby from "@/assets/company-elaraby.png";
import companyMostaql from "@/assets/company-mostaql.png";
import companyLeadsmart from "@/assets/company-leadsmart.png";
import companyAsset from "@/assets/company-asset.png";
import companySamvalley from "@/assets/company-samvalley.png";

export const personalInfo = {
  name: "Magdy Mohammed",
  role: "Front End Developer",
  bio: "Experienced Front-End Developer with more than 4 years of experience. Specialized in building web solutions from concept to code. Proficient in efficient, well-designed coding and adept at various scripting languages. Fast learner, hard worker, and team player.",
  social: {
    github: "https://github.com/magdyMohammed20",
    linkedin: "https://www.linkedin.com/in/magdy-mohammed-8903221a8",
    blog: "https://magdy-portofolio-chi.vercel.app/",
  },
  cvUrl: "https://www.mediafire.com/file/asv2qa99c1r0lm9/Magdy_Mohammed_Abd_El-hamid_CV.pdf/file",
  hireUrl: "https://mostaql.com/u/Magdy_Mo10",
  email: "magdymohammed37@yahoo.com",
  phone: "01500051606",
  location: "Egypt, Al-Qalyubia",
  education: "Bachelor's Degree - Computers and Information, Benha University (Good)",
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
    "HTML", "CSS", "JavaScript", "PugJS", "SASS", "Bootstrap",
    "React", "Vue.js", "Next.js", "Gatsby",
    "Tailwind CSS", "Material UI", "Vuetify",
    "Redux", "Formik & Yup", "VeeValidate", "Vue Router",
    "Styled Components", "React Table", "React Filestack",
    "Axios", "React i18next", "React Joyride", "Vue Signature Pad",
    "Jest", "React Testing Library",
  ],
  tools: [
    "GulpJS", "NPM", "Git", "GitHub", "Bitbucket",
    "Prettier", "ESLint", "Jira",
  ],
};

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  logo: string;
}

export const experienceData: Experience[] = [
  {
    company: "Elaraby Group",
    role: "Summer Training",
    period: "2020",
    description: "Summer training program gaining hands-on experience in software development practices.",
    logo: companyElaraby,
  },
  {
    company: "Freelance (Mostaql)",
    role: "Freelance Front End Developer",
    period: "2020 – 2022",
    description: "Worked on 3 different projects on Mostaql using PHP, HTML, CSS, JS, Bootstrap. Also built 7 small projects including invitations, cars, and plants websites.",
    logo: companyMostaql,
  },
  {
    company: "Leads Mart",
    role: "Front End Developer",
    period: "Apr 2022 – Mar 2023",
    description: "Developed React.js/Material UI interfaces. Managed API data flow. Integrated Facebook Graph APIs & SDK. Implemented authentication/authorization with Formik/Yup validation and React Router v6.",
    logo: companyLeadsmart,
  },
  {
    company: "ASSET Technology Group",
    role: "Senior Front End Developer",
    period: "Feb 2023 – Present (Full Time)",
    description: "Developed Vue.js/Vuetify UIs. Managed API for seamless data flow. Used VeeValidate for forms, vue-router for routing. Handled file uploaders, electronic signatures in PDFs, and Hijri/Georgian date conversions.",
    logo: companyAsset,
  },
  {
    company: "SamValley",
    role: "Front End Developer",
    period: "Mar 2024 – Mar 2025 (Part Time)",
    description: "Developed user-facing features using React.js and Next.js. Utilized RESTful and GraphQL APIs. Optimized applications for speed and scalability. Applied responsive design principles across devices.",
    logo: companySamvalley,
  },
];

export interface Project {
  title: string;
  url: string;
  image: string;
  category: "current" | "previous";
}

export const projectsData: Project[] = [
  {
    title: "Bright Template",
    url: "https://bright-nine.vercel.app",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/Bright.49f1fce7.PNG",
    category: "current",
  },
  {
    title: "Tailwind React Template",
    url: "https://tailwind-react-template.vercel.app",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/Tailwind.ea8ab441.PNG",
    category: "current",
  },
  {
    title: "TailwindCSS App",
    url: "https://basic-tailwindcss-with-react.vercel.app",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/tailwindapp.a9469191.png",
    category: "current",
  },
  {
    title: "Conference Template",
    url: "https://application-on-bootstrap-4.vercel.app",
    image: "https://magdy-portofolio-chi.vercel.app/static/media/TheEvent.d917dc0a.PNG",
    category: "previous",
  },
];

export const socialIcons = [
  { icon: Github, href: personalInfo.social.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  { icon: Globe, href: personalInfo.social.blog, label: "Blog" },
];
