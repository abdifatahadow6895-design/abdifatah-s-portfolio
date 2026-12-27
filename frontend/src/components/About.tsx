import { Download } from "lucide-react";
import { profile } from "../data/profile";
import { aboutTags, stats } from "../data/skills";
import "./About.css";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <article className="about panel">
        <div>
          <p className="eyebrow">About me</p>
          <h2 id="about-title">{profile.title}</h2>
          <p>
            I am a full-stack software developer focused on building practical systems that solve real problems — from
            learning platforms and school administration tools to this portfolio. I care about clean code, clear APIs,
            and interfaces people can actually use.
          </p>
        </div>
        <div className="about__detail">
          <p>
            I specialize in building full-stack web applications using React, TypeScript, and Node.js with modern
            frameworks and best practices. From responsive frontend interfaces with Tailwind CSS to robust backend APIs
            with Express.js and MongoDB, I deliver production-ready solutions that scale.
          </p>
          <p>
            My stack centers on React, TypeScript, Node.js, Express, MongoDB, and MySQL. In parallel, I am building a
            cybersecurity foundation through completed work in networking, Linux, ethical hacking, and web application
            security, with penetration testing methodology currently in progress.
          </p>
          <div className="about__tags">
            {aboutTags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </article>

      <a className="about__resume" href={profile.resumeUrl} download={profile.resumeDownloadName}>
        <Download size={16} />
        Download Resume / CV
      </a>

      <div className="stats">
        {stats.map((item) => (
          <article key={item.label} className="stat panel">
            <b>{item.value}</b>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
