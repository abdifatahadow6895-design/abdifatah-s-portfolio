export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  dates: string;
  badge: string;
  bullets: string[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  place: string;
  detail: string;
}

export const experience: ExperienceItem[] = [
  {
    id: "lead",
    title: "Full Stack Software Developer",
    company: "Lead Solutions",
    dates: "September 2024 — Present",
    badge: "Full-time",
    bullets: [
      "Architect and develop full-stack web applications using React, TypeScript, Node.js, Express.js, and MongoDB, delivering scalable solutions for clients.",
      "Design and implement RESTful APIs with JWT authentication, ensuring secure and efficient data flow between frontend and backend systems.",
      "Build responsive, accessible user interfaces with Tailwind CSS, optimizing for performance across devices and screen sizes.",
      "Collaborate with cross-functional teams to translate business requirements into technical specifications and deliver production-ready features.",
      "Manage code versioning with Git and GitHub, following best practices for branching, code reviews, and continuous integration.",
    ],
  },
  {
    id: "fastack",
    title: "Full Stack Software Engineering Intern",
    company: "Fastack Tech",
    dates: "May 2024 — August 2024",
    badge: "Internship",
    bullets: [
      "Developed and maintained full-stack features using React, TypeScript, Node.js, and Express.js under the guidance of senior engineers.",
      "Assisted in designing and optimizing MongoDB database schemas and MySQL relational database structures for improved query performance.",
      "Participated in daily stand-ups, sprint planning, and code reviews, gaining hands-on experience with Agile development methodologies.",
      "Contributed to the development of internal tools and client-facing applications, focusing on clean code and responsive design principles.",
      "Gained practical experience with Git workflows, Linux command line, and deployment processes using modern CI/CD practices.",
    ],
  },
];

export const timeline: TimelineItem[] = [
  {
    id: "bootcamp",
    year: "2024 — Present",
    title: "Full-Stack Web Development",
    place: "Online Learning & Bootcamps",
    detail:
      "Completed comprehensive training in modern web development including React, TypeScript, Node.js, databases, API design, and deployment workflows.",
  },
  {
    id: "start",
    year: "2023",
    title: "Started Programming Journey",
    place: "Self-Taught Developer",
    detail:
      "Began learning programming fundamentals with JavaScript, HTML, CSS, and gradually expanded into full-stack development with modern frameworks and tools.",
  },
];
