import { Project, ArchiveItem, TimelineItem } from "./types";

export const featuredProjects: Project[] = [
  {
    id: "oasis",
    number: "Project 01",
    title: "Oasis Mobile App",
    subtitle: "A digital sanctuary for personal mindfulness and breathing loops.",
    category: "UX Architecture",
    year: "2024",
    role: "Lead Interactive Designer",
    client: "Oasis Labs",
    description: "Designed a clean, sensory-driven mobile application centered on physical micro-interactions and ambient haptics. Built with a dark, high-contrast visual interface to reduce eye strain during meditative states.",
    tags: ["Mobile UX", "Haptics System", "Dark UI Design", "Prototyping"],
    link: "https://example.com/oasis"
  },
  {
    id: "hyperion",
    number: "Project 02",
    title: "Hyperion Brand",
    subtitle: "A modern, typographic identity system for a futuristic robotics lab.",
    category: "Identity System",
    year: "2024",
    role: "Creative Director",
    client: "Hyperion Tech",
    description: "Developed a comprehensive, type-led visual identity system that projects authority and precision. The visual system features sharp geometric lettering and high-contrast editorial assets designed for international scale.",
    tags: ["Brand Identity", "Design Systems", "Corporate Editorial", "Typography"],
    link: "https://example.com/hyperion"
  },
  {
    id: "vertex",
    number: "Project 03",
    title: "Vertex Platform",
    subtitle: "An elegant, interactive workspace for real-time asset tracking.",
    category: "Web Development",
    year: "2023",
    role: "Full Stack Designer",
    client: "Vertex Corp",
    description: "Engineered a high-performance, real-time dashboard application for industrial asset logistics. Centered on fluid canvas animations and immediate feedback, built with Vite, Tailwind CSS, and lightweight React handlers.",
    tags: ["Web App", "UI Engineering", "Data Visualization", "Tailwind CSS"],
    link: "https://example.com/vertex"
  }
];

export const archiveItems: ArchiveItem[] = [
  {
    year: "2023",
    title: "Aura Smart Ring",
    category: "Wearable UX",
    role: "Senior Product Designer",
    tech: "Figma, Principle, Swift",
    link: "#"
  },
  {
    year: "2023",
    title: "Lumen Editorial",
    category: "Print & Typography",
    role: "Lead Typographer",
    tech: "InDesign, Glyphs, Custom Type",
    link: "#"
  },
  {
    year: "2022",
    title: "Nova Dashboard",
    category: "Web Application",
    role: "UI Engineer",
    tech: "React, CSS Modules, D3.js",
    link: "#"
  },
  {
    year: "2022",
    title: "Arc Terminal",
    category: "Desktop Utility",
    role: "Interaction Designer",
    tech: "Electron, Tailwind CSS, Rust",
    link: "#"
  },
  {
    year: "2021",
    title: "Solace Website",
    category: "Interactive Agency",
    role: "Creative Developer",
    tech: "Next.js, Framer Motion, WebGL",
    link: "#"
  },
  {
    year: "2021",
    title: "Chronos Identity",
    category: "Brand Guidelines",
    role: "Visual Designer",
    tech: "Adobe Illustrator, Blender",
    link: "#"
  }
];

export const timelineItems: TimelineItem[] = [
  {
    period: "2022 — Present",
    title: "Senior Independent Designer",
    company: "Freelance (New York / London)",
    description: "Crafting digital product architecture and bold identity systems for early-stage web3, robotics, and deep tech startups."
  },
  {
    period: "2020 — 2022",
    title: "Lead Visual Designer",
    company: "Studio Carbon, London",
    description: "Spearheaded brand identity guidelines and corporate web infrastructure for high-growth enterprise SaaS startups."
  },
  {
    period: "2018 — 2020",
    title: "Interactive Designer",
    company: "Formless agency, New York",
    description: "Designed and prototyped experimental interfaces, high-fidelity responsive websites, and motion design systems."
  }
];

export const disciplines = [
  "Digital Architecture & UX Design",
  "Visual & Brand Identity Systems",
  "High-End Corporate Typography",
  "Front-End Creative Engineering"
];

export const tools = [
  "Figma",
  "Glyphs App",
  "React / Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Adobe Suite",
  "WebGL / Three.js"
];
