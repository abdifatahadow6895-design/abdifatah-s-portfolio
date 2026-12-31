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
    image: "/images/project-dasi.png",
    imageAlt:
      "Data Analytic Solution Institute student portal homepage with course exploration, registration, and online learning features",
    github: "",
    demo: "https://dasi-students-portal.onrender.com/",
    status: "completed",
  },
  {
    id: "school",
    title: "School Management System",
    category: "Enterprise",
    description:
      "SchoolPulse — a secure platform for admissions, teaching, fees, attendance, and reporting across schools, with an administrator portal and CBC / 8-4-4 curriculum support.",
    features: [
      "Operations overview with students, teachers, classes, and fees",
      "Dashboard modules: timetable, attendance, academics, import & export",
      "Class timetable and attendance register views",
      "School registration and multi-school administration",
      "Role-based school portal for administrators and staff",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    image: "/images/project-school.png",
    imageAlt:
      "SchoolPulse school management system landing page and administrator operations overview dashboard",
    github: "",
    demo: "https://mubarak-comprehensive.onrender.com/",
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
    demo: "https://abdifatah-s-portfolio.onrender.com/",
    status: "completed",
  },
  {
    id: "hospital",
    title: "Hospital Management System",
    category: "Healthcare",
    description:
      "Healthcare workspace (UHMS+) for clinic operations — overview dashboards, patient visits, appointment scheduling, and module navigation for pharmacy, lab, billing, and reports. In active development.",
    features: [
      "Overview dashboard with daily patient and appointment metrics",
      "Today's schedule with visit status and clinician assignment",
      "Sidebar modules: patients, appointments, care teams, pharmacy, lab",
      "Quick actions for registration, booking, and invoicing",
      "Recent activity feed and organization workspace switching",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    image: "/images/project-hospital.png",
    imageAlt: "UHMS+ Hospital Management System dashboard showing today's schedule, patient metrics, and clinic overview",
    github: "",
    demo: "",
    status: "in-development",
  },
];

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-development": "In Development",
  planned: "Planned",
};