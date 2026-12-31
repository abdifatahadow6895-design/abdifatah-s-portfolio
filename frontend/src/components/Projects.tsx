import { ExternalLink } from "lucide-react";
import { EXTERNAL_LINK_REL } from "../data/profile";
import { projectStatusLabels, projects } from "../data/projects";
import "./Projects.css";

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.17-3.37-1.17-.45-1.18-1.1-1.5-1.1-1.5-.9-.62.07-.61.07-.61 1 .07 1.53 1.04 1.53 1.04.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"
      />
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <header>
        <p className="eyebrow">Development projects</p>
        <h2 id="projects-title">Software systems I have built and am building</h2>
        <p>
          Focused applications across education, enterprise administration, personal branding, and healthcare — each with
          clear scope, modern tooling, and room to grow.
        </p>
      </header>
      <div className="projects__grid">
        {projects.map((project) => (
          <article className="project-card panel" key={project.id}>
            <div className="project-card__media">
              <img src={project.image} alt={project.imageAlt} loading="lazy" width={640} height={360} />
            </div>
            <div className="project-card__top">
              <span className="project-card__icon" aria-hidden="true" />
              <div className="project-card__meta">
                <span className="project-card__category">{project.category}</span>
                <span className={`project-card__status project-card__status--${project.status}`}>
                  {projectStatusLabels[project.status]}
                </span>
              </div>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-card__features">
              <p className="project-card__features-label">Main features</p>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
            <div className="project-card__tags">
              {project.tech.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-card__actions">
              {project.github ? (
                <a href={project.github} target="_blank" rel={EXTERNAL_LINK_REL} aria-label={`${project.title} on GitHub`}>
                  <GitHubIcon />
                  Repository
                </a>
              ) : (
                <span>
                  <GitHubIcon />
                  Repository — add URL when published
                </span>
              )}
              {project.demo ? (
                <a href={project.demo} target="_blank" rel={EXTERNAL_LINK_REL}>
                  <ExternalLink size={15} />
                  Live demo
                </a>
              ) : (
                <span>
                  <ExternalLink size={15} />
                  Live demo — add URL when deployed
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}