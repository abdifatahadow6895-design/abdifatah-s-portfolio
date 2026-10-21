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
          <h2 id="about-title">Full Stack Software Engineer crafting modern digital experiences</h2>
          <p>
            I am a passionate Full Stack Software Engineer dedicated to building scalable, high-performance web
            applications with clean architecture and exceptional user experiences.
          </p>
        </div>
        <div className="about__detail">
          <p>
            I specialize in building full-stack web applications using React, TypeScript, and Node.js with modern
            frameworks and best practices. From responsive frontend interfaces with Tailwind CSS to robust backend APIs
            with Express.js and MongoDB, I deliver production-ready solutions that scale.
          </p>
          <p>
            My expertise spans the entire MERN stack plus MySQL, RESTful API design, JWT authentication, Git workflows,
            and Linux environments. I&apos;m passionate about writing clean, maintainable code and creating intuitive user
            experiences that drive real business value.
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
