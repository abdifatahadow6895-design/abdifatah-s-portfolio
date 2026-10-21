import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/profile";
import "./Contact.css";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const initial: ContactFormValues = { name: "", email: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(initial);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isFormField = (name: string): name is keyof ContactFormValues =>
    name === "name" || name === "email" || name === "message";

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    if (!isFormField(name)) return;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: ContactFormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "Enter a valid email address.";
    if (values.message.trim().length < 12) next.message = "Please write a short message.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    const body = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`);
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio inquiry")}&body=${body}`;
      setSubmitting(false);
      setValues(initial);
      setStatus("Your email app should open with this message.");
    }, 300);
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="contact panel">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let&apos;s build something memorable.</h2>
          <p>
            Whether you need a new product, a redesign, or engineering support for an existing idea, I would love to
            hear about it.
          </p>
          <div className="contact__details">
            <a href={`mailto:${profile.email}`}>
              <Mail size={16} />
              {profile.email}
            </a>
            <a href={profile.phoneHref}>
              <Phone size={16} />
              {profile.phone}
            </a>
            <div>
              <MapPin size={16} />
              {profile.location}
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <label>
            Name
            <input name="name" value={values.name} onChange={update} autoComplete="name" required />
            {errors.name && <small>{errors.name}</small>}
          </label>
          <label>
            Email
            <input name="email" type="email" value={values.email} onChange={update} autoComplete="email" required />
            {errors.email && <small>{errors.email}</small>}
          </label>
          <label>
            Message
            <textarea name="message" rows={5} value={values.message} onChange={update} required />
            {errors.message && <small>{errors.message}</small>}
          </label>
          <button className="button button-primary" type="submit" disabled={submitting}>
            {submitting ? "Sending..." : "Send message"}
          </button>
          {status && <p className="contact__status">{status}</p>}
        </form>
      </div>
    </section>
  );
}
