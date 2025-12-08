import type { Skill, Project, Experience, Education } from "@shared/schema";

export const skills: Skill[] = [
  { name: "React", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Next.js", level: 88, category: "frontend" },
  { name: "Tailwind CSS", level: 92, category: "frontend" },
  { name: "Three.js", level: 75, category: "frontend" },
  { name: "Node.js", level: 88, category: "backend" },
  { name: "Express", level: 85, category: "backend" },
  { name: "PostgreSQL", level: 82, category: "backend" },
  { name: "MongoDB", level: 78, category: "backend" },
  { name: "GraphQL", level: 72, category: "backend" },
  { name: "Docker", level: 70, category: "tools" },
  { name: "Git", level: 90, category: "tools" },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory, payment processing, and admin dashboard. Built with Next.js, Stripe, and PostgreSQL.",
    image: "/api/placeholder/600/400",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "2",
    title: "AI Chat Application",
    description: "Real-time chat application powered by OpenAI GPT-4 with voice recognition and multi-language support.",
    image: "/api/placeholder/600/400",
    tags: ["React", "Node.js", "OpenAI", "WebSocket"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "3",
    title: "3D Portfolio Visualizer",
    description: "Interactive 3D data visualization dashboard using Three.js with custom shaders and animations.",
    image: "/api/placeholder/600/400",
    tags: ["Three.js", "WebGL", "React", "D3.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
  },
  {
    id: "4",
    title: "Task Management System",
    description: "Collaborative project management tool with Kanban boards, time tracking, and team analytics.",
    image: "/api/placeholder/600/400",
    tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: "5",
    title: "Music Streaming App",
    description: "Cross-platform music streaming application with custom audio player and playlist management.",
    image: "/api/placeholder/600/400",
    tags: ["React Native", "Node.js", "AWS S3", "Redis"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    id: "6",
    title: "Crypto Dashboard",
    description: "Real-time cryptocurrency tracking dashboard with portfolio management and price alerts.",
    image: "/api/placeholder/600/400",
    tags: ["Vue.js", "WebSocket", "CoinGecko API", "Chart.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: "1",
    role: "Senior Full Stack Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    startDate: "Jan 2022",
    endDate: "Present",
    description: [
      "Lead development of microservices architecture serving 2M+ daily active users",
      "Mentored team of 5 junior developers and established code review practices",
      "Reduced application load time by 40% through performance optimization",
    ],
    technologies: ["React", "Node.js", "AWS", "PostgreSQL", "Docker"],
  },
  {
    id: "2",
    role: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    startDate: "Mar 2020",
    endDate: "Dec 2021",
    description: [
      "Built and deployed 3 major product features used by 500K+ users",
      "Implemented CI/CD pipeline reducing deployment time by 60%",
      "Collaborated with design team to create responsive, accessible interfaces",
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "GraphQL", "Vercel"],
  },
  {
    id: "3",
    role: "Junior Developer",
    company: "WebAgency Co.",
    location: "New York, NY",
    startDate: "Jun 2018",
    endDate: "Feb 2020",
    description: [
      "Developed custom WordPress themes and plugins for client websites",
      "Created interactive landing pages with animations and parallax effects",
      "Participated in client meetings and translated requirements to technical specs",
    ],
    technologies: ["JavaScript", "PHP", "WordPress", "SCSS", "jQuery"],
  },
];

export const education: Education[] = [
  {
    id: "1",
    degree: "Master of Science in Computer Science",
    institution: "Stanford University",
    location: "Stanford, CA",
    year: "2018",
    description: "Specialized in Human-Computer Interaction and Machine Learning",
  },
  {
    id: "2",
    degree: "Bachelor of Technology in Computer Science",
    institution: "Indian Institute of Technology",
    location: "Delhi, India",
    year: "2016",
    description: "Graduated with honors, focused on Software Engineering",
  },
];

export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  email: "mailto:pankaj@example.com",
};

export const aboutData = {
  name: "Pankaj Kumar",
  title: "Full Stack Developer",
  tagline: "Building Digital Experiences That Matter",
  bio: [
    "I'm a passionate full-stack developer with over 5 years of experience creating web applications that combine beautiful design with powerful functionality.",
    "My journey in tech started with a curiosity about how things work on the internet, which led me to explore everything from frontend frameworks to distributed systems.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge through technical writing and mentorship.",
  ],
  location: "San Francisco, CA",
  availability: "Open to opportunities",
};
