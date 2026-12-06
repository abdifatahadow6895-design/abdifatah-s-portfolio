export type SkillGroupId = "frontend" | "backend" | "databases" | "devops";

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
      { name: "React", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "Tailwind CSS", level: 88 },
      { name: "HTML5 / CSS3", level: 96 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "REST APIs", level: 94 },
      { name: "JWT Auth", level: 88 },
      { name: "WebSockets", level: 80 },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    skills: [
      { name: "MongoDB", level: 89 },
      { name: "MySQL", level: 85 },
      { name: "PostgreSQL", level: 78 },
      { name: "Mongoose", level: 82 },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "Linux", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Postman", level: 80 },
      { name: "Vercel / Netlify", level: 88 },
    ],
  },
];

export const aboutTags: string[] = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
  "Node.js",
  "Express.js",
  "REST APIs",
  "JWT Authentication",
  "WebSockets",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Git",
  "GitHub",
  "Linux",
  "VS Code",
  "Postman",
  "Vercel",
  "Netlify",
];

export const stats: Stat[] = [
  { value: "2+", label: "Years Coding" },
  { value: "10+", label: "Projects Built" },
  { value: "8+", label: "Technologies" },
  { value: "5+", label: "Certifications" },
];
