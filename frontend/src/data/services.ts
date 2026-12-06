export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface Certification {
  id: string;
  issuer: string;
  name: string;
}

export interface GithubStat {
  id: string;
  value: string;
  label: string;
}

export interface LanguageStat {
  name: string;
  level: number;
  color: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const services: Service[] = [
  {
    id: "product",
    title: "Product Engineering",
    description: "End-to-end web applications built around performance, reliability, and a premium UI.",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description: "Thoughtful customer journeys, polished interfaces, and delight-driven interactions.",
  },
  {
    id: "modernization",
    title: "Modernization",
    description: "Refactoring legacy platforms into scalable, faster, and easier-to-maintain systems.",
  },
  {
    id: "fullstack",
    title: "Full-Stack Application Development",
    description:
      "Successfully designed, developed, and deployed multiple full-stack web applications from concept to production, demonstrating end-to-end engineering capability.",
  },
  {
    id: "api",
    title: "RESTful API Architecture",
    description:
      "Built scalable and secure RESTful APIs with JWT authentication, input validation, error handling, and optimized response speeds for production environments.",
  },
  {
    id: "responsive",
    title: "Responsive Web Development",
    description:
      "Created fully responsive, mobile-first web applications that provide consistent experiences across all devices and screen sizes.",
  },
  {
    id: "database",
    title: "Database Design & Optimization",
    description:
      "Designed efficient MongoDB and MySQL database schemas with proper indexing, relationships, and query optimization for high-performance data operations.",
  },
  {
    id: "git",
    title: "Version Control & Collaboration",
    description:
      "Proficient in Git and GitHub workflows including branching strategies, code reviews, merge conflict resolution, and collaborative development practices.",
  },
  {
    id: "learning",
    title: "Continuous Learning & Growth",
    description:
      "Dedicated to staying current with modern web technologies, best practices, and industry trends through hands-on projects, certifications, and community involvement.",
  },
];

export const certifications: Certification[] = [
  { id: "react", issuer: "Modern Web Academy", name: "React & TypeScript Mastery" },
  { id: "node", issuer: "Developer Institute", name: "Node.js Backend Development" },
  { id: "ux", issuer: "UX Lab", name: "Product Design Fundamentals" },
];

export const githubStats: GithubStat[] = [
  { id: "repos", value: "10+", label: "Public Repositories" },
  { id: "commits", value: "200+", label: "Contributions (2024)" },
  { id: "tech", value: "15+", label: "Technologies Used" },
  { id: "projects", value: "10+", label: "Projects Completed" },
];

export const languages: LanguageStat[] = [
  { name: "TypeScript", level: 92, color: "#38bdf8" },
  { name: "JavaScript", level: 74, color: "#fbbf24" },
  { name: "HTML/CSS", level: 58, color: "#fb923c" },
  { name: "Python", level: 28, color: "#4ade80" },
  { name: "Other", level: 12, color: "#94a3b8" },
];

export const faqs: FaqItem[] = [
  {
    id: "stack",
    question: "What technologies do you specialize in?",
    answer:
      "I specialize in full-stack web development with React, TypeScript, JavaScript, and Tailwind CSS on the frontend, and Node.js, Express.js, MongoDB, and MySQL on the backend. I'm also proficient in REST APIs, JWT authentication, Git, GitHub, Linux, and modern deployment platforms like Vercel and Netlify.",
  },
  {
    id: "available",
    question: "Are you available for freelance or contract work?",
    answer:
      "Yes. I am available for freelance, contract, and full-time opportunities, and I am happy to talk through a product, a redesign, or engineering support.",
  },
  {
    id: "process",
    question: "What is your development process like?",
    answer:
      "I start by clarifying the product goals, then design the interface and data model, build the frontend and API together, and ship with reviews, testing, and a clear handoff.",
  },
  {
    id: "quality",
    question: "How do you ensure the quality and security of your code?",
    answer:
      "I use Git reviews, JWT authentication, input validation, and careful database design so the features that ship stay reliable and secure.",
  },
  {
    id: "timeline",
    question: "What is your typical project timeline?",
    answer:
      "Smaller interfaces can land in days. A full-stack product usually moves from scope to a first usable release over a few weeks, depending on the features involved.",
  },
];
