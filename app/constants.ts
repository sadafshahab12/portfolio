import {
  Project,
  Service,
  Skill,
  NavigationItem,
  DigitalProduct,
} from "./types";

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

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: "freelance-os",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "Template",
    skillLevel: "Beginner",
    title: "The Ultimate Freelance Developer OS",
    subtitle:
      "Stop managing chaos. Start scaling your business. A complete Notion system + Code Templates.",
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
  },
  {
    id: "saas-starter-kit",
    image:
      "https://images.unsplash.com/photo-1555099962-4199c345e5dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "Code",
    skillLevel: "Intermediate",
    title: "Next.js SaaS Starter Kit",
    subtitle:
      "Launch your startup in days, not months. Authentication, Payments, and Database pre-configured.",
    price: "$129",
    description:
      "A production-ready boilerplate for building SaaS applications. Includes authentication (NextAuth), database (Prisma/Postgres), and payment integration (Stripe) out of the box, wrapped in a beautiful Tailwind UI.",
    features: [
      "Next.js 14 App Router",
      "Stripe Subscription Integration",
      "Prisma ORM & PostgreSQL",
      "User Dashboard & Settings",
    ],
    includedItems: [
      { name: "Full Source Code", format: "GitHub Repo" },
      { name: "Documentation", format: ".md" },
      { name: "Figma UI Kit", format: ".fig" },
    ],
    faqs: [
      {
        question: "Is TypeScript supported?",
        answer: "Yes, the entire codebase is written in strict TypeScript.",
      },
      {
        question: "Can I resell the code?",
        answer:
          "You cannot resell the boilerplate itself, but you can build unlimited commercial projects for clients.",
      },
    ],
  },
  {
    id: "seo-audit-checklist",
    image:
      "https://images.unsplash.com/photo-1572044162444-ad6021194360?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "PDF",
    skillLevel: "Beginner",
    title: "Technical SEO Audit Checklist",
    subtitle:
      "The exact 50-point checklist I use to rank client websites on Page 1 of Google.",
    price: "$19",
    description:
      "Don't guess with SEO. This comprehensive checklist covers everything from Core Web Vitals to Schema Markup, ensuring your React/Next.js applications are perfectly optimized for search engines.",
    features: [
      "Core Web Vitals Optimization",
      "Meta Tag & OG Tag Guide",
      "Sitemap & Robots.txt Best Practices",
      "Performance Tuning Tips",
    ],
    includedItems: [
      { name: "50-Point Checklist", format: ".pdf" },
      { name: "Video Walkthrough", format: ".mp4" },
      { name: "Resource List", format: ".pdf" },
    ],
    faqs: [
      {
        question: "Is this for developers or marketers?",
        answer:
          "It is written specifically for developers who want to understand the technical side of SEO.",
      },
    ],
  },
  {
    id: "react-patterns-course",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "Course",
    skillLevel: "Advanced",
    title: "Advanced React Design Patterns",
    subtitle:
      "Master Composition, Hooks, and State Management. Level up your career.",
    price: "$79",
    description:
      "A deep dive into advanced React patterns used in large-scale applications. Learn how to build flexible, reusable, and performant components using Compound Components, Render Props, and Custom Hooks.",
    features: [
      "Compound Components Pattern",
      "State Reducer Pattern",
      "Performance Optimization",
      "Custom Hook Architecture",
    ],
    includedItems: [
      { name: "4 Hours Video Content", format: "Stream" },
      { name: "Code Exercises", format: "GitHub Repo" },
      { name: "Certificate of Completion", format: ".pdf" },
    ],
    faqs: [
      {
        question: "Do I need to know React basics?",
        answer:
          "Yes, this course assumes you are already comfortable with basic React concepts.",
      },
    ],
  },
  {
    id: "marketing-analytics-ui",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "UI Kit",
    skillLevel: "Intermediate",
    title: "Marketing Analytics Dashboard UI",
    subtitle:
      "Beautiful, data-heavy dashboard components built with Tailwind and Recharts.",
    price: "$39",
    description:
      "Stop struggling with chart design. This UI kit provides pre-built, responsive dashboard components designed specifically for marketing data (impressions, clicks, CTR, conversions).",
    features: [
      "30+ React Components",
      "Dark Mode Support",
      "Fully Responsive",
      "Recharts Integration",
    ],
    includedItems: [
      { name: "React Components", format: ".tsx" },
      { name: "Figma Design File", format: ".fig" },
      { name: "Storybook Docs", format: "Web" },
    ],
    faqs: [
      {
        question: "What chart library is used?",
        answer: "It is built on top of Recharts, making it easy to customize.",
      },
    ],
  },
];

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
