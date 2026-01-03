// Portfolio data - Customize this with your own information

export const personalInfo = {
  name: "Your Name",
  title: "Senior Frontend Engineer & UI/UX Designer",
  bio: "I craft beautiful, performant web experiences with a focus on user-centric design and cutting-edge technologies.",
  email: "your.email@example.com",
  location: "San Francisco, CA",
  resumeUrl: "/resume.pdf",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername",
    icon: "Github"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",
    icon: "Linkedin"
  },
  {
    name: "Twitter",
    url: "https://twitter.com/yourusername",
    icon: "Twitter"
  },
  {
    name: "Email",
    url: "mailto:your.email@example.com",
    icon: "Mail"
  }
];

export const techStack = [
  { name: "React", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Git", category: "Tools" },
  { name: "Figma", category: "Design" },
  { name: "Framer Motion", category: "Animation" },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    githubUrl: "https://github.com/yourusername/project1",
    liveUrl: "https://project1.demo.com",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates, drag-and-drop interface, and team collaboration features.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    tags: ["Next.js", "PostgreSQL", "Prisma", "WebSocket"],
    githubUrl: "https://github.com/yourusername/project2",
    liveUrl: "https://project2.demo.com",
    featured: true
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "AI-powered content generation tool using GPT API with custom templates and export functionality.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    tags: ["React", "OpenAI API", "Tailwind", "Express"],
    githubUrl: "https://github.com/yourusername/project3",
    liveUrl: "https://project3.demo.com",
    featured: false
  },
  {
    id: 4,
    title: "Portfolio Dashboard",
    description: "Analytics dashboard for tracking portfolio performance with interactive charts and real-time data.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["React", "D3.js", "Firebase", "Material-UI"],
    githubUrl: "https://github.com/yourusername/project4",
    liveUrl: "https://project4.demo.com",
    featured: false
  }
];

export const navItems = [
  { name: "Home", href: "hero" },
  { name: "About", href: "about" },
  { name: "Projects", href: "projects" },
  { name: "Skills", href: "skills" },
  { name: "Contact", href: "contact" }
];
