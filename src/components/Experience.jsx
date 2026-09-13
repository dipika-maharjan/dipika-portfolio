import "../styles/Experience.css";
import { FaEye, FaGithub } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-inner">
        <h3>Experience</h3>
        <div className="experience-card">
          <div className="experience-header">
            <div>
              <p className="experience-role">Software Developer</p>
              <p className="experience-company">GoDokan Pvt. Ltd.</p>
            </div>
            <span className="experience-date">
              Kathmandu, Nepal | Aug 2026 - Present
            </span>
          </div>
          <ul>
            <li>
              Developing and maintaining software solutions for a growing B2B
              platform.
            </li>
            <li>
              Collaborating with the team to translate business requirements
              into practical technical solutions.
            </li>
            <li>
              Working in a fast-paced environment involving both product and
              technical problem-solving.
            </li>
          </ul>
        </div>

        <div className="experience-card">
          <div className="experience-header">
            <div>
              <p className="experience-role">
                Full Stack Web Development Internship (Virtual)
              </p>
              <p className="experience-company">We Intern</p>
            </div>
            <span className="experience-date">Dec 2025 – Mar 2026</span>
          </div>
          <ul>
            <li>
              Completed a full-stack web development internship focused on
              building practical web applications.
            </li>
            <li>
              Developed frontend and backend features using React, Node.js, and
              RESTful APIs.
            </li>
            <li>
              Applied Git version control and Agile development practices while
              working through project-based tasks.
            </li>
            <li>
              Designed, implemented, and presented web application projects as
              part of the internship evaluation.
            </li>
          </ul>

          <div className="selected-projects">
            <h4>Selected Projects</h4>

            <article className="project-item">
              <div className="project-summary">
                <p className="project-title">
                  Smart Food Waste Management System
                </p>
                <p className="project-tag">
                  Group Project | Full Stack Web Application
                </p>
              </div>
              <p className="project-stack">
                React, Node.js, Express.js, MongoDB
              </p>
              <div className="project-links">
                <a
                  href="https://smart-food-waste-management.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="View Smart Food Waste Management System live demo"
                >
                  <FaEye className="project-link-icon" />
                </a>
                <a
                  href="https://github.com/dipika-maharjan/SmartShop.git"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="View Smart Food Waste Management System GitHub repository"
                >
                  <FaGithub className="project-link-icon" />
                </a>
              </div>
            </article>

            <article className="project-item">
              <div className="project-summary">
                <p className="project-title">SaaS Blog Generator</p>
                <p className="project-tag">
                  Individual Project | AI-Powered Full-Stack Application
                </p>
              </div>
              <p className="project-stack">
                Next.js, TypeScript, Tailwind CSS, Firebase Authentication,
                Firestore, OpenAI GPT-4 Mini, Stripe
              </p>
              <div className="project-links">
                <a
                  href="https://github.com/dipika-maharjan/saas-blog-generator.git"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-link"
                  aria-label="View SaaS Blog Generator GitHub repository"
                >
                  <FaGithub className="project-link-icon" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
