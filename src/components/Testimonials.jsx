import { Quote } from "lucide-react";
import { testimonials } from "../data/testimonials";
import "./Testimonials.css";

export default function Testimonials() {
  return (
    <section className="section" id="testimonials" aria-labelledby="testimonials-title">
      <header>
        <p className="eyebrow">Testimonials</p>
        <h2 id="testimonials-title">Trusted by founders and product teams</h2>
        <p>I care deeply about communication, reliability, and leaving clients with a product they are proud to ship.</p>
      </header>
      <div className="testimonials__grid">
        {testimonials.map((item) => (
          <article className="testimonial panel" key={item.id}>
            <Quote size={22} />
            <p>“{item.quote}”</p>
            <div>
              <b>{item.name}</b>
              <small>{item.role}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
