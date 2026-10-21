import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/services";
import "./Faq.css";

export default function Faq() {
  const [open, setOpen] = useState<string>(faqs[0]?.id ?? "");

  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <header className="center">
        <p className="eyebrow">FAQ</p>
        <h2 id="faq-title">Frequently asked questions</h2>
        <p>Common questions about my services, development process, and availability.</p>
      </header>
      <div className="faq">
        {faqs.map((item) => {
          const isOpen = open === item.id;
          return (
            <article className={isOpen ? "is-open" : ""} key={item.id}>
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "" : item.id)}>
                {item.question}
                <ChevronDown size={18} />
              </button>
              {isOpen && <p>{item.answer}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
