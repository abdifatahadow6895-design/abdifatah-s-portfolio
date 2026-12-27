export type ProjectStatus = "completed" | "in-development" | "planned";

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  github: string;
  demo: string;
  status: ProjectStatus;
}

const PLACEHOLDER_REPO = "https://github.com/abdifatnadow6895"; // Replace with each project's repository URL

export const projects: Project[] = [
  {
    id: "dasi-lms",
    title: "Data Analytic Solution Institute (DASI) Learning Management System",
    category: "Education",
    description:
      "A learning management system for DASI supporting course delivery, student enrollment, progress tracking, assignments, and instructor dashboards for data-analytics-focused training programs.",
    features: [
      "Course and module management",
      "Student enrollment and progress tracking",
      "Assignments and assessments",
      "Instructor and admin dashboards",
      "Role-based access control",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Mongoose"],
    image: "/images/project-dasi.svg",
    imageAlt: "Screenshot placeholder for the DASI Learning Management System",
    github: PLACEHOLDER_REPO,
    demo: "",
    status: "completed",
  },
  {
    id: "school",
    title: "School Management System",
    category: "Enterprise",
    description:
      "A full-stack platform for managing students, teachers, classes, grades, attendance, and academic records with role-based access and reporting.",
    features: [
      "Student and teacher profiles",
      "Class and subject management",
      "Grades and attendance tracking",
      "Academic records and reporting",
      "Admin and staff dashboards",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    image: "/images/project-school.svg",
    imageAlt: "Screenshot placeholder for the School Management System",
    github: PLACEHOLDER_REPO,
    demo: "",
    status: "completed",
  },
  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    category: "Web",
    description:
      "This portfolio site — a responsive showcase of my development work, technical skills, cybersecurity learning journey, and contact information, built with modern frontend tooling.",
    features: [
      "Responsive layout and accessible navigation",
      "Project and skills showcase",
      "Professional profile and contact form",
      "Smooth scrolling and load experience",
      "Maintainable React + TypeScript architecture",
    ],
    tech: ["React", "TypeScript", "Vite", "CSS3", "Lucide Icons"],
    image: "/profile.jpg",
    imageAlt: "Personal portfolio website preview",
    github: "https://github.com/abdifatahadow6895-design/abdifatah-s-portfolio",
    demo: "",
    status: "completed",
  },
  {
    id: "hospital",
    title: "Hospital Management System",
    category: "Healthcare",
    description:
      "Planned full-stack hospital management platform for patient records, appointments, staff workflows, and administrative reporting. Currently in planning and active development.",
    features: [
      "Patient registration and records (planned)",
      "Appointment scheduling (planned)",
      "Staff and department management (planned)",
      "Billing and reporting modules (planned)",
      "Secure role-based workflows (planned)",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    image: "/images/project-hospital.svg",
    imageAlt: "Screenshot placeholder for the Hospital Management System",
    github: PLACEHOLDER_REPO,
    demo: "",
    status: "in-development",
  },
];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-development": "In Development",
  planned: "Planned",
};