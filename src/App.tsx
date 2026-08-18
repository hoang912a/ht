import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Differentiators from "./components/Differentiators";
import ProcessTimeline from "./components/ProcessTimeline";
import ServicesGrid from "./components/ServicesGrid";
import ProjectShowcase from "./components/ProjectShowcase";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Differentiators />
        <ProcessTimeline />
        <ServicesGrid />
        <ProjectShowcase />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
