import { Project, Service, Skill, NavigationItem, DigitalProduct } from "./types";

export const PERSONAL_INFO = {
  name: "Sadaf Shahab",
  title: "Full Stack Developer, Digital Marketing Executive & Trainer",
  email: "sadafshahab07@gmail.com", // Placeholder
  socials: {
    linkedin: "https://www.linkedin.com/in/sadafshahab07/",
    github: "https://github.com/sadafshahab12",
    twitter: "https://twitter.com/sadafshahab12",
  },
};

export const NAVIGATION: NavigationItem[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Resources", path: "/resources" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export const STATS = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Delivered", value: "50+" },
  { label: "Students Mentored", value: "5" },
  { label: "Growth ROI", value: "100%" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Commerce Scalable Platform",
    description:
      "A high-performance e-commerce solution built for scale with optimized SEO architecture.",
    category: "Web App",
    techStack: ["React", "Node.js", "MongoDB", "Redis"],
    link: "#",
    image: "/web images/project1.jpg",
  },
  {
    id: "2",
    title: "Growth Marketing Dashboard",
    description:
      "Analytics dashboard integrating Google Ads and Meta API for real-time ROI tracking.",
    category: "Marketing",
    techStack: ["Next.js", "D3.js", "Google Analytics API"],
    link: "#",
    image: "https://picsum.photos/800/600?random=2",
  },
  {
    id: "3",
    title: "LMS for Coding Bootcamps",
    description:
      "Learning Management System designed for student progress tracking and assignment submission.",
    category: "Training",
    techStack: ["Vue.js", "Firebase", "Tailwind"],
    link: "#",
    image: "https://picsum.photos/800/600?random=3",
  },
  {
    id: "4",
    title: "Corporate SEO Audit Tool",
    description:
      "Automated tool generating technical SEO reports and Core Web Vitals assessment.",
    category: "Marketing",
    techStack: ["Python", "React", "Puppeteer"],
    link: "#",
    image: "https://picsum.photos/800/600?random=4",
  },
  {
    id: "5",
    title: "Real-time Chat Application",
    description:
      "WebSocket-based communication tool for enterprise team collaboration.",
    category: "Web App",
    techStack: ["Socket.io", "Express", "React"],
    link: "#",
    image: "https://picsum.photos/800/600?random=5",
  },
];

export const DIGITAL_PRODUCT: DigitalProduct = {
  title: "The Ultimate Freelance Developer OS",
  subtitle:
    "Stop managing chaos. Start scaling your business. A complete Notion system + Code Templates for high-ticket developers.",
  price: "$49",
  description:
    "I took my 5+ years of experience managing clients, projects, and finances and condensed it into a single operating system. This isn't just a template; it's the exact workflow I use to handle enterprise clients.",
  features: [
    "Client Portal Dashboard",
    "Automated Invoice Generation",
    "Project Timeline Tracker",
    "Code Snippet Library Manager",
  ],
  includedItems: [
    { name: "Notion Workspace Template", format: ".notion" },
    { name: "Client Contract Boilerplate", format: ".pdf / .docx" },
    { name: "Project Proposal Deck", format: ".fig" },
    { name: "React Admin Dashboard Starter", format: "Source Code" },
  ],
  faqs: [
    {
      question: "How do I receive the files?",
      answer:
        "Once payment is confirmed via email or WhatsApp, I will send you a direct download link within 24 hours.",
    },
    {
      question: "Do I need paid Notion?",
      answer:
        "No, this template works perfectly with the free version of Notion.",
    },
    {
      question: "Can I use the code for client projects?",
      answer:
        "Absolutely. You get a limitless commercial license for the code starter kit.",
    },
  ],
};
export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Full Stack Web Development",
    description:
      "Building scalable, secure, and high-performance web applications tailored to business needs.",
    icon: "code",
    features: [
      "Custom Web Applications",
      "API Development & Integration",
      "Performance Optimization",
      "Authentication & Security",
    ],
  },
  {
    id: "marketing",
    title: "Digital Marketing & Branding",
    description:
      "I help brands grow their online presence through daily social media management, content creation, and consistent branding.",
    icon: "trending-up",
    features: [
      "Brand identity and online presence building",
      "Social media management",
      "Content writing for social platforms and websites",
      "Daily post & reel design",
      "Audience engagement and growth",
    ],
  },
  {
    id: "training",
    title: "Training & Mentorship",
    description:
      "Empowering the next generation of developers through practical, hands-on training.",
    icon: "users",
    features: [
      "1-on-1 Mentoring",
      "Hands-on, project-based learning",
      "Code Reviews",
    ],
  },
];

export const SKILLS: Skill[] = [
  // Development Skills
  {
    name: "React.js / Next.js / Tailwind CSS / Bootstrap",
    level: 95,
    category: "Development",
  },
  {
    name: "Node.js / Express.js / MongoDB",
    level: 92,
    category: "Development",
  },
  { name: "TypeScript / JavaScript", level: 90, category: "Development" },
  { name: "Python", level: 80, category: "Development" },

  // Digital Marketing Skills
  { name: "Social Media Management", level: 95, category: "Marketing" },
  { name: "Content Creation & Copywriting", level: 92, category: "Marketing" },
  { name: "Post & Reel Scheduling", level: 90, category: "Marketing" },
  {
    name: "Graphic Design for Posts & Reels",
    level: 88,
    category: "Marketing",
  },
  { name: "SEO (On-Page & Off-Page)", level: 92, category: "Marketing" },
  { name: "Branding & Strategy", level: 90, category: "Marketing" },

  // Training / Mentorship
  { name: "Curriculum Design & Mentorship", level: 95, category: "Tools" },
];
