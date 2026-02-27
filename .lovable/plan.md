

# Magdy Mohammed — Portfolio Redesign

## Design Direction
- **Color scheme**: Dark base (#0a0a0f) with vibrant violet/purple (#8b5cf6) as primary accent, complemented by cyan (#06b6d4) highlights — modern dev aesthetic
- **Typography**: Clean, bold headings with Inter/Space Grotesk fonts
- **Animations**: Framer Motion for scroll-triggered reveals, text typing effects, floating particles, and smooth page transitions
- **Layout**: Single-page scrolling portfolio (all sections on one page) with smooth anchor navigation

## File Structure
```
src/
  components/
    layout/
      Navbar.tsx          — Sticky glass-morphism nav with smooth scroll links
      Footer.tsx          — Social links + copyright
    sections/
      Hero.tsx            — Animated intro with typing effect + floating code particles
      About.tsx           — Bio + Download CV / Hire Me buttons
      Skills.tsx          — Animated skill cards with icon grid (categorized)
      Experience.tsx      — Vertical timeline with company logos + details
      Projects.tsx        — Project cards grid with hover overlays + live links
    ui/                   — Existing shadcn components
  data/
    portfolio-data.ts     — All content (experience, skills, projects) in one data file
  pages/
    Index.tsx             — Single page composing all sections
```

## Sections (Top to Bottom)

### 1. Navbar
- Fixed top, glass-morphism background (backdrop-blur)
- Links: Home, About, Skills, Experience, Projects
- Active section highlighting on scroll
- Mobile hamburger menu

### 2. Hero Section
- Large animated heading: "Magdy Mohammed" with gradient text (violet → cyan)
- Typing animation for role: "Front End Developer"
- Animated code particles/grid in background
- CTA buttons: "View My Work" + "Download CV"

### 3. About Section
- Bio text with fade-in-on-scroll animation
- Social links (GitHub, LinkedIn, Twitter, Instagram) as icon buttons
- Download CV + Hire Me buttons

### 4. Skills Section
- Two categories: "Languages & Frameworks" and "Tools"
- Skill items as animated cards with icons (using Lucide + custom SVGs)
- Skills: HTML, CSS, JavaScript, Bootstrap, Pug, SASS, React, Formik, Tailwind, Redux, Storybook, React Table, Styled Components, Material UI, Material Table, React Filestack, Vue.js, Vuetify, Next.js
- Tools: Gulp, NPM, Git, Prettier, ESLint, GitHub
- Staggered fade-in animation on scroll

### 5. Experience Section (Timeline)
- Vertical timeline with alternating left/right cards
- **7 positions listed chronologically:**
  1. Mostaql — Freelancer (Jan 2019 – Apr 2022)
  2. LeadsMart — Front End Developer (Apr 2022 – Feb 2023)
  3. ASSET Technology Group — Software Engineer (Feb 2023 – Present)
  4. SamValley — Senior Front End Developer (Mar 2024 – Oct 2024)
  5. Amanah Teknologia — Senior UI Developer (Mar 2024 – Present)
  6. Asad Holding — Senior UI Developer (Sep 2024 – Present)
  7. Matrix — Vue.js Front End Developer (Sep 2024 – Present)
- Animated line drawing effect as user scrolls
- Glowing dot markers on timeline

### 6. Projects Section
- Grid of project cards with screenshot thumbnails
- Hover: overlay with project name + "Visit" link
- 7 projects: Bright Template, Educational Template, Event Template, Tailwind Template, Conference Template, React Countries API, TailwindCss App
- Each links to its live URL

### 7. Footer
- Social icons row + "© 2025 Magdy Mohammed"

## External Libraries to Add
- `framer-motion` — scroll animations, page transitions, typing effect
- `react-intersection-observer` — trigger animations on scroll

## No contact form included (as requested)

