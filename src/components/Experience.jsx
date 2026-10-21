import { experience } from "../data/experience";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="eyebrow">Experience</p>
        <h2 id="experience-title">Professional journey building real-world applications</h2>
        <p>
          From internship to full-time development, I&apos;ve gained hands-on experience building production-grade
          full-stack applications.
        </p>
      </header>
      <div className="timeline">
        <div className="timeline__line" aria-hidden="true" />
        {experience.map((item) => (
          <article className="timeline__item" key={item.id}>
            <span className="timeline__dot" aria-hidden="true" />
            <div className="timeline__card panel">
              <div className="timeline__top">
                <div>
                  <h3>
                    {item.title} <em>{item.badge}</em>
                  </h3>
                  <p>{item.company}</p>
                </div>
                <time>{item.dates}</time>
              </div>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
