import { timeline } from "../data/experience";
import "./Timeline.css";

export default function Timeline() {
  return (
    <section className="section" id="timeline" aria-labelledby="timeline-title">
      <header className="center">
        <p className="eyebrow">Timeline</p>
        <h2 id="timeline-title">My journey in software engineering</h2>
        <p>From self-taught developer to professional full-stack engineer — here&apos;s the path that shaped my career.</p>
      </header>
      <div className="journey">
        <div className="journey__line" aria-hidden="true" />
        {timeline.map((item, index) => (
          <article className={`journey__item ${index % 2 ? "journey__item--right" : ""}`} key={item.id}>
            <span className="journey__dot" aria-hidden="true" />
            <div className="panel">
              <small>{item.year}</small>
              <h3>{item.title}</h3>
              <p className="journey__place">{item.place}</p>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
