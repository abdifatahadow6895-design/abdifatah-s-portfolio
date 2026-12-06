export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    id: "school",
    title: "School Management System",
    category: "Enterprise",
    description:
      "A comprehensive full-stack platform for managing students, teachers, classes, grades, attendance, and academic records with role-based access control and real-time analytics.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/",
    demo: "",
  },
  {
    id: "kids",
    title: "Kids Coding Platform",
    category: "Education",
    description:
      "An interactive learning platform designed for children to learn programming fundamentals through gamified lessons, coding challenges, progress tracking, and project-based activities.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/",
    demo: "",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    category: "Commerce",
    description:
      "A modern e-commerce solution with product management, shopping cart, secure checkout, payment integration, order tracking, and an admin dashboard for inventory management.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/",
    demo: "",
  },
  {
    id: "hotel",
    title: "Hotel Booking System",
    category: "Travel",
    description:
      "A full-featured booking platform with real-time room availability, reservation management, payment processing, user profiles, and an administrative dashboard for hotel staff.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/",
    demo: "",
  },
  {
    id: "chat",
    title: "Real-Time Chat Application",
    category: "Communication",
    description:
      "A real-time messaging platform with WebSocket support featuring private chats, group conversations, message history, user presence, file sharing, and end-to-end encryption.",
    tech: ["React", "Node.js", "Express.js", "Socket.io", "MongoDB"],
    github: "https://github.com/",
    demo: "",
  },
  {
    id: "tasks",
    title: "Task Management System",
    category: "Productivity",
    description:
      "A Kanban-style project management tool with task boards, drag-and-drop functionality, team collaboration, deadline tracking, notifications, and productivity analytics.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/",
    demo: "",
  },
];
