export type SocialId = "github" | "linkedin" | "email" | "whatsapp";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export interface NavLink {
  id: string;
  label: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  githubProfile: string;
  image: string;
  resumeUrl: string;
  resumeDownloadName: string;
  availability: string;
  intro: string;
  socials: SocialLink[];
}

export const EXTERNAL_LINK_REL = "noopener noreferrer";

export const profile: Profile = {
  name: "Abdifatah Hussein Bashir",
  firstName: "Abdifatah",
  lastName: "Hussein Bashir",
  initials: "AH",
  title: "Full-Stack Software Developer | Cybersecurity Enthusiast",
  location: "Garissa, Kenya",
  email: "abdifatnadow6895@gmail.com",
  phone: "+254 722381031",
  phoneHref: "tel:+254722381031",
  whatsapp: "https://wa.me/254722381031",
  githubProfile: "https://github.com/abdifatahadow6895-design",
  image: "/profile.jpg",
  resumeUrl: "/Abdifatah-Hussein-Bashir-CV.png",
  resumeDownloadName: "Abdifatah-Hussein-Bashir-CV.png",
  availability: "Available for opportunities",
  intro:
    "I build useful full-stack software systems with React, TypeScript, and Node.js — from responsive interfaces to REST APIs and databases. Alongside development, I am actively growing my cybersecurity skills through structured learning and hands-on labs in networking, ethical hacking, and web application security.",
  socials: [
    { id: "github", label: "GitHub profile", href: "https://github.com/abdifatahadow6895-design" },
    { id: "whatsapp", label: "Chat on WhatsApp", href: "https://wa.me/254722381031" },
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/abdifatah" },
    { id: "email", label: "Email", href: "mailto:abdifatnadow6895@gmail.com" },
  ],
};

export const navLinks: NavLink[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "deployments", label: "Live Deployments" },
  { id: "cybersecurity", label: "Cybersecurity" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];