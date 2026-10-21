import type { ComponentType } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { profile, type SocialId } from "../data/profile";
import "./Hero.css";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.17-3.37-1.17-.45-1.18-1.1-1.5-1.1-1.5-.9-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.94 8.5H3.75V20h3.19V8.5ZM5.34 3.5A1.85 1.85 0 1 0 5.35 7a1.85 1.85 0 0 0-.01-3.5ZM20.25 20h-3.18v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.16 1.46-2.16 2.96V20H9.88V8.5h3.05v1.57h.04c.42-.8 1.46-1.65 3.01-1.65 3.22 0 3.82 2.12 3.82 4.87V20Z"
      />
    </svg>
  );
}

const icons: Record<SocialId, ComponentType<{ size?: number }>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero__availability">
          <span aria-hidden="true" />
          {profile.availability}
        </p>
        <h1 id="hero-title">
          Hi, I&apos;m <span>{profile.firstName}</span>
        </h1>
        <h2>{profile.title}</h2>
        <p className="hero__intro">{profile.intro}</p>
        <div className="hero__actions">
          <a className="button button-primary" href={profile.resumeUrl} download={profile.resumeDownloadName}>
            <Download size={16} />
            Download CV
          </a>
          <a className="button button-ghost" href="#projects">
            View Projects
            <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero__socials">
          <span>Connect</span>
          <i aria-hidden="true" />
          {profile.socials.map((social) => {
            const Icon = icons[social.id];
            return (
              <a
                key={social.id}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {social.id === "email" ? <Icon size={16} /> : <Icon />}
              </a>
            );
          })}
        </div>
      </div>

      <div className="hero__portrait">
        <div className="hero__ring" aria-hidden="true" />
        <img src={profile.image} alt={`${profile.name}, ${profile.title}`} />
      </div>
    </section>
  );
}
