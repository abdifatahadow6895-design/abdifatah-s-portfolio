import { services } from "../data/services";
import "./Services.css";

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <header>
        <p className="eyebrow">Services</p>
        <h2 id="services-title">High-impact solutions for ambitious teams</h2>
        <p>
          Whether you need a launch-ready product or a strategic app upgrade, I bring both engineering depth and product
          attention.
        </p>
      </header>
      <div className="services__grid">
        {services.map((service) => (
          <article className="panel" key={service.id}>
            <span aria-hidden="true" />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
