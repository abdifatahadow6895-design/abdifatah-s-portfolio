import { BookOpen, FlaskConical, Wrench } from "lucide-react";
import {
  cyberStatusSections,
  cyberTopics,
  cybersecuritySectionIntro,
  type CyberTopic,
} from "../data/cybersecurity";
import "./CybersecurityJourney.css";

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

function TopicCard({ topic }: { topic: CyberTopic }) {
  const hasLabContent = topic.status === "completed" || topic.status === "in-progress";

  return (
    <article className="cyber-card panel">
      <h4>{topic.title}</h4>
      <p>{topic.summary}</p>
      {hasLabContent && topic.labs ? (
        <div className="cyber-card__block">
          <FlaskConical size={16} aria-hidden="true" />
          <span>
            <strong>Practical labs</strong>
            <br />
            {topic.labs}
          </span>
        </div>
      ) : null}
      {hasLabContent && topic.tools && topic.tools.length > 0 ? (
        <p className="cyber-card__tools">
          <Wrench size={14} aria-hidden="true" />
          <span>{topic.tools.join(" · ")}</span>
        </p>
      ) : null}
      {hasLabContent && topic.notes ? <p className="cyber-card__notes">{topic.notes}</p> : null}
      {hasLabContent && topic.image ? (
        <img
          className="cyber-card__shot"
          src={topic.image}
          alt={topic.imageAlt ?? `${topic.title} lab screenshot`}
          loading="lazy"
        />
      ) : null}
      {hasLabContent && topic.github !== undefined ? (
        topic.github ? (
          <a className="cyber-card__link" href={topic.github} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            Lab notes on GitHub
          </a>
        ) : (
          <span className="cyber-card__link cyber-card__link--muted">
            <GitHubIcon />
            Add GitHub link for lab write-ups
          </span>
        )
      ) : null}
      {topic.status === "upcoming" ? (
        <p className="cyber-card__upcoming">
          <BookOpen size={14} aria-hidden="true" />
          Scheduled for future study
        </p>
      ) : null}
    </article>
  );
}

export default function CybersecurityJourney() {
  return (
    <section className="section" id="cybersecurity" aria-labelledby="cybersecurity-title">
      <header className="center">
        <p className="eyebrow">Cybersecurity learning &amp; practical labs</p>
        <h2 id="cybersecurity-title">Structured security education alongside software development</h2>
        <p>{cybersecuritySectionIntro}</p>
      </header>
      {cyberStatusSections.map((section) => {
        const items = cyberTopics.filter((t) => t.status === section.status);
        if (items.length === 0) return null;
        return (
          <div className="cyber-section" key={section.status}>
            <h3 className={`cyber-section__title cyber-section__title--${section.status}`}>{section.heading}</h3>
            <div className="cyber-section__grid">
              {items.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}