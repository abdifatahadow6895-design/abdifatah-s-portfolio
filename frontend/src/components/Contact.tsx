import { useState, type ChangeEvent, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { EXTERNAL_LINK_REL, profile } from "../data/profile";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
      />
    </svg>
  );
}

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
            <a href={profile.whatsapp} target="_blank" rel={EXTERNAL_LINK_REL} aria-label="Chat on WhatsApp">
              <WhatsAppIcon />
              WhatsApp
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
