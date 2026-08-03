import "../styles/About.css";
import AnimatedSection from "./AnimatedSection";
import { FaGraduationCap } from "react-icons/fa";
import { MdSchool } from "react-icons/md";
import aboutImage from "../assets/images/about.PNG";

export default function About() {
  return (
    <>
      <AnimatedSection
        id="about"
        className="about-container"
        threshold={0.18}
        delay={0.05}
      >
        <div className="about-image">
          <img src={aboutImage} alt="about-image" />
        </div>
        <div className="about-me">
          <h3>About Me</h3>
          <h4 className="about-intro">
            Driven by curiosity, grounded in purpose.
          </h4>
          <p>
            I believe technology is more than writing code, it's about
            understanding people, solving meaningful problems, and creating
            solutions that make a lasting impact. Every project, challenge, and
            experience is an opportunity to learn, grow, and become a better
            version of myself.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection
        id="education"
        className="education-section"
        threshold={0.18}
        delay={0.08}
      >
        <div className="education-inner">
          <h3>Education</h3>
          <div className="education-timeline">
            <div className="education-item">
              <span className="education-icon">
                <FaGraduationCap />
              </span>
              <div className="education-card">
                <time>2023 - Present</time>
                <h4>BSc (Hons) Computing</h4>
                <p>Softwarica College of IT & E-Commerce</p>
                <div className="education-meta">
                  <span>Affiliated with Coventry University, UK</span>
                </div>

                <div className="education-meta">
                  {/* <span>Academic focus: Front-end & UI/UX</span>
                  <span>Current GPA: 3.8+</span> */}
                </div>
              </div>
            </div>

            <div className="education-item">
              <span className="education-icon">
                <MdSchool />
              </span>
              <div className="education-card">
                <time>2020 - 2022</time>
                <h4>Higher Secondary Education</h4>
                <p>Kathmandu Bernhardt College</p>
                <div className="education-meta">
                  <span>Major: Science</span>
                  <span>GPA: 3.25</span>
                </div>
              </div>
            </div>

            <div className="education-item">
              <span className="education-icon">
                <MdSchool />
              </span>
              <div className="education-card">
                <time>2020</time>
                <h4>Secondary Education Examination (SEE)</h4>
                <p>Mangal Secondary School</p>
                <div className="education-meta">
                  <span>GPA: 3.65</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
