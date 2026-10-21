import { githubStats, languages } from "../data/services";
import "./Github.css";

export default function Github() {
  return (
    <section className="section" id="github" aria-labelledby="github-title">
      <header className="center">
        <p className="eyebrow">GitHub activity</p>
        <h2 id="github-title">Open source contributions &amp; development activity</h2>
        <p>Active contributor building full-stack applications and exploring modern technologies on GitHub.</p>
      </header>
      <div className="github__stats">
        {githubStats.map((item) => (
          <article className="panel" key={item.id}>
            <b>{item.value}</b>
            <span>{item.label}</span>
          </article>
        ))}
      </div>
      <div className="github__langs panel">
        <h3>Top Languages</h3>
        {languages.map((language) => (
          <div className="lang" key={language.name}>
            <span>{language.name}</span>
            <div>
              <i style={{ width: `${language.level}%`, background: language.color }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
