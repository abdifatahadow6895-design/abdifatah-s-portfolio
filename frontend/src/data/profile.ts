export type SocialId = "github" | "linkedin" | "email";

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
  image: string;
  resumeUrl: string;
  resumeDownloadName: string;
  availability: string;
  intro: string;
  socials: SocialLink[];
}

export const profile: Profile = {
  name: "Abdifatah Hussein Bashir",
  firstName: "Abdifatah",
  lastName: "Hussein Bashir",
  initials: "AH",
  title: "Full Stack Software Engineer",
  location: "Garissa, Kenya",
  email: "abdifatnadow6895@gmail.com",
  phone: "+254 722381031",
  phoneHref: "tel:+254722381031",
  whatsapp: "https://wa.me/254722381031",
  image: "/profile.jpg",
  resumeUrl: "/Abdifatah-Hussein-Bashir-CV.png",
  resumeDownloadName: "Abdifatah-Hussein-Bashir-CV.png",
  availability: "Available for opportunities",
  intro:
    "I build premium full-stack web applications with modern technologies — from responsive React frontends to scalable Node.js backends. Passionate about clean architecture, exceptional UX, and delivering production-ready digital products.",
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/abdifatnadow6895" },
    { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/abdifatah" },
    { id: "email", label: "Email", href: "mailto:abdifatnadow6895@gmail.com" },
  ],
};

export const navLinks: NavLink[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];
