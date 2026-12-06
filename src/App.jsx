import About from "./components/About";
import AnimatedSection from "./components/AnimatedSection";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import CursorGlitter from "./components/CursorGlitter";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hackathons from "./components/Hackathons";
import HeroSection from "./components/HeroSection";
import JourneyHighlights from "./components/JourneyHighlights";
import Leadership from "./components/Leadership";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";

function App() {
  return (
    <>
      <CursorGlitter />
      <Navbar />
      <HeroSection />
      <About />
      <AnimatedSection id="experience" className="experience-wrapper">
        <Experience />
      </AnimatedSection>
      <AnimatedSection id="projects" className="projects-wrapper">
        <Projects />
      </AnimatedSection>
      <AnimatedSection id="hackathons" className="hackathons-wrapper">
        <Hackathons />
      </AnimatedSection>
      <AnimatedSection id="skills" className="skills-wrapper">
        <Skills />
      </AnimatedSection>
      <AnimatedSection id="leadership" className="leadership-wrapper">
        <Leadership />
      </AnimatedSection>
      <AnimatedSection id="blog" className="blog-wrapper">
        <Blog />
      </AnimatedSection>
      <AnimatedSection id="certifications" className="certifications-wrapper">
        <Certifications />
      </AnimatedSection>
      <AnimatedSection id="journey-highlights" className="journey-wrapper">
        <JourneyHighlights />
      </AnimatedSection>
      <AnimatedSection id="contact" className="contact-wrapper">
        <Contact />
      </AnimatedSection>
      <Footer />
    </>
  );
}

export default App;
