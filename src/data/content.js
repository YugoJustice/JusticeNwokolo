export const profile = {
  name: "Justice Nwokolo",
  role: "Frontend Web Developer & Designer",

  tagline: "I build fast, accessible web interfaces.",

  terminalLines: [
    "const developer = {",
    "  name: 'Justice Nwokolo',",
    "  role: 'Frontend Web Developer & Designer',",
    "  focus: ['React', 'UI/UX', 'Motion'],",
    "  status: 'Open to work',",
    "};",
  ],
  photo: "/images/profile.webp",
  // location: "Lagos, Nigeria",
  email: "nwokolougochukwu2000@gmail.com",
  phone: "+234 0902 196 0008",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", url: "https://github.com/YugoJustice/", icon: "github" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ugochukwu-nwokolo-0a3524323",
      icon: "linkedin",
    },
    {
      label: "Email",
      url: "mailto:nwokolougochukwu2000@gmail.com",
      icon: "email",
    },
  ],
};

export const about = {
  heading: "About me",
  paragraphs: [
    "I'm Justice Nwokolo — a frontend web developer and designer who enjoys turning ideas into interfaces that feel good to use. I care about the small details: the easing on a hover state, the rhythm of a layout, the moment a page first loads.",
    "My work sits between design and engineering. I sketch the interface, then build it — usually in React — paying close attention to performance, accessibility and how it holds up on a small screen just as well as a large one.",
    "When I'm not shipping UI, I'm sharpening the craft: exploring new motion techniques, refining a design system, or picking apart a product I admire to see how it's put together.",
  ],
  highlights: [
    // { label: "Based in", value: "Lagos, Nigeria" },
    // { label: "Focus", value: "React · UI/UX · Motion" },
    // { label: "Availability", value: "Open to work" },
  ],
};

export const techStack = [
  { name: "HTML5", category: "Core" },
  // { name: "CSS3", category: "Core" },
  { name: "JavaScript (ES6+)", category: "Core" },
  { name: "TypeScript", category: "Core" },
  { name: "React", category: "Framework" },
  // { name: "React Router", category: "Framework" },
  { name: "Next.js", category: "Framework" },
  { name: "Vite", category: "Tooling" },
  { name: "GSAP", category: "Animation" },
  // { name: "Framer Motion", category: "Animation" },
  { name: "Tailwind CSS", category: "Styling" },
  // { name: "Sass", category: "Styling" },
  { name: "Figma", category: "Design" },
  // { name: "Git & GitHub", category: "Tooling" },
  { name: "REST APIs", category: "Integration" },
  { name: "Node.js", category: "Backend" },
];

export const projects = [
  {
    id: 1,
    title: "Aurum Victoria Hotel",
    description:
      "A luxury hotel website designed to showcase premium hospitality, elegant accommodations, and seamless booking experiences through refined visuals and immersive user interactions.",
    image: "/images/projects/aurumvictoria.webp",
    tags: ["React", "GSAP", "UI/UX"],
    link: "https://aurumvictoria.vercel.app",
  },
  {
    id: 2,
    title: "Kento Headphones",
    description:
      "A polished, animated product launch website for a premium headphone brand, with multiple pages, smooth scroll-driven motion, and a clean showcase of features and design details.",
    image: "/images/projects/kento.webp",
    tags: ["React", "GSAP", "UI/UX"],
    link: "https://kentoheadphones.vercel.app/",
  },
  {
    id: 3,
    title: "Numi Finance Tracker",
    description:
      "A modern personal finance application that helps users track expenses, manage budgets, and visualize spending habits through interactive charts and insightful financial analytics.",
    image: "/images/projects/numi.webp",
    tags: ["React", "Recharts", "LocalStorage"],
    link: "https://numifinance.vercel.app",
  },
  {
    id: 4,
    title: "Velora Fashion Store",
    description:
      "A modern e-commerce platform for a fashion brand, offering a seamless shopping experience with intuitive navigation and responsive design.",
    image: "/images/projects/velora.webp",
    tags: ["JavaScript", "E-Commerce", "UI/UX"],
    link: "https://velorafashionstores.netlify.app",
  },
  {
    id: 5,
    title: "Aurelius Business Bank",
    description:
      "A modern digital banking platform built with React, focused on professional fintech design, seamless navigation, and a trustworthy user experience across all devices.",
    image: "/images/projects/aureliusbank.webp",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://aureliusbank.vercel.app",
  },
  {
    id: 6,
    title: "Sky Cast Weather",
    description:
      "A real-time weather dashboard built with React that delivers live forecasts, interactive charts, dynamic weather-based theming, and location-aware weather insights for cities worldwide.",
    image: "/images/projects/skycast.webp",
    tags: ["Lucide React", "Data Visualization", "Open-Meteo API"],
    link: "https://skycast3.netlify.app",
  },
];

export const qualifications = [
  {
    id: 1,
    title: "Web Development Certification",
    issuer: "Issued by Aptech Computer Education",
    year: "2026",
    description:
      "Completed a full web development program covering frontend fundamentals, responsive design and modern JavaScript.",
    image: "/images/certs/aptechcert.webp",
  },
  {
    id: 2,
    title: "Performance Statement",
    issuer: "Issued by Aptech Computer Education",
    year: "2026",
    description:
      "Official performance statement recognizing consistent results throughout the course.",
    image: "/images/certs/aptechcert1.webp",
  },
  {
    id: 3,
    title: "Certificate of Participation",
    issuer: "Issued by Aptech Computer Education",
    year: "2024",
    description:
      "Awarded for active participation and completion of program requirements.",
    image: "/images/certs/aptechcert2.webp",
  },
];

export const resume = {
  image: "/images/resume/resume.png",
  pdf: "/resume/Ugochukwu_Justice_Resume.pdf",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
