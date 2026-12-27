import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";
import "./Footer.css";

interface FooterLink {
  href: string;
  label: string;
}

const links: FooterLink[] = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#deployments", label: "Live Deployments" },
  { href: "#cybersecurity", label: "Cybersecurity" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <a className="brand" href="#top">
            <span>&lt;{profile.initials}</span>
            <b>/&gt;</b>
          </a>
          <p>{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          {links.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="footer__top-link" href="#top" aria-label="Back to top">
          <ArrowUp size={16} />
        </a>
      </div>
      <div className="footer__note">
        <p>© 2026 {profile.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        <p>Designed for modern engineering teams and ambitious digital products.</p>
      </div>
    </footer>
  );
}
