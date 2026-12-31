import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Github from "./components/Github";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import CybersecurityJourney from "./components/CybersecurityJourney";
import LiveDeployments from "./components/LiveDeployments";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Timeline from "./components/Timeline";
import { useLoading } from "./hooks/useLoading";
import "./App.css";

export default function App() {
  const isLoading = useLoading(900);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Timeline />
        <Projects />
        <LiveDeployments />
        <CybersecurityJourney />
        <Services />
        <Certifications />
        <Testimonials />
        <Github />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
