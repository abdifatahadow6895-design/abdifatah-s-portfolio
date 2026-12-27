export type SkillGroupId =
  | "frontend"
  | "backend"
  | "databases"
  | "cybersecurity"
  | "networking"
  | "devtools";

export interface Skill {
  name: string;
  level: number;
}

export interface SkillGroup {
  id: SkillGroupId;
  title: string;
  skills: Skill[];
}

export interface Stat {
  value: string;
  label: string;
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML", level: 96 },
      { name: "CSS", level: 96 },
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "React", level: 95 },
      { name: "Tailwind CSS", level: 88 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "REST APIs", level: 94 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { name: "MongoDB", level: 89 },
      { name: "Mongoose", level: 82 },
      { name: "MySQL", level: 85 },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    skills: [
      { name: "Ethical Hacking", level: 78 },
      { name: "Web Application Security", level: 80 },
      { name: "Penetration Testing Fundamentals", level: 72 },
      { name: "Network Security", level: 79 },
    ],
  },
  {
    id: "networking",
    title: "Networking and Operating Systems",
    skills: [
      { name: "TCP/IP", level: 84 },
      { name: "DNS", level: 82 },
      { name: "HTTP/HTTPS", level: 90 },
      { name: "IP Addressing", level: 82 },
      { name: "Linux", level: 85 },
      { name: "Ubuntu", level: 84 },
      { name: "Kali Linux", level: 80 },
      { name: "Windows", level: 82 },
      { name: "WSL", level: 86 },
    ],
  },
  {
    id: "devtools",
    title: "Development Tools",
    skills: [
      { name: "Git", level: 92 },
      { name: "GitHub", level: 92 },
      { name: "VS Code", level: 90 },
      { name: "Cursor", level: 88 },
      { name: "npm", level: 90 },
      { name: "Postman", level: 80 },
    ],
  },
];

export const aboutTags: string[] = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "MySQL",
  "Ethical Hacking",
  "Web App Security",
  "Linux",
  "Git",
  "GitHub",
];

export const stats: Stat[] = [
  { value: "2+", label: "Years Coding" },
  { value: "4", label: "Development Projects" },
  { value: "8+", label: "Technologies" },
  { value: "5+", label: "Certifications" },
];