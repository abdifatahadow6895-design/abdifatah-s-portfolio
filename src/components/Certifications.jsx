import { certifications } from "../data/services";
import "./Certifications.css";

export default function Certifications() {
  return (
    <section className="section" id="certifications" aria-labelledby="certifications-title">
      <header>
        <p className="eyebrow">Certifications</p>
        <h2 id="certifications-title">Recognized learning, applied in real-world products</h2>
        <p>Continuous learning keeps my work current, effective, and aligned with modern engineering practices.</p>
      </header>
      <div className="certs">
        {certifications.map((item) => (
          <article className="cert" key={item.id}>
            <p>{item.issuer}</p>
            <h3>{item.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
