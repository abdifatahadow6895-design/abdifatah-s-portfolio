export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "mohamed",
    quote: "The product felt polished from day one and the engineering quality was exceptional.",
    name: "A. Mohamed",
    role: "Founder, Studio North",
  },
  {
    id: "mursal",
    quote: "Clear communication, strong execution, and a genuinely premium final experience.",
    name: "S. Mursal",
    role: "Product Lead, Bright Labs",
  },
];
