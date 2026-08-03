import { useEffect, useState } from "react";
import "../styles/Projects.css";
import { motion } from "framer-motion";
import { FaEye, FaGithub } from "react-icons/fa";
import askaiImage from "../assets/images/askai.png";
import deepfakeImage from "../assets/images/deepfake.png";
import neokarmaImage from "../assets/images/neokarma.png";
import nepalstayhubImage from "../assets/images/nepalstayhub.png";
import signnepalImage from "../assets/images/signnepal.png";
import skillmatchImage from "../assets/images/skillmatch.png";

const projectData = [
  {
    title: "Deepfake Detection System (Research Project)",
    image: deepfakeImage,
    description:
      "A trustworthy AI system for detecting deepfake videos in social media feeds, with a focus on transparency and responsible AI.",
    tools:
      "Python, PyTorch, Deep Learning, Computer Vision, FaceForensics++ Dataset",
    features: [
      "Developed a deep learning-based deepfake detection model",
      "Performed dataset preparation and model evaluation using classification metrics",
      "Explored explainable AI techniques to improve model transparency",
      "Conducted literature review on trustworthy AI and deepfake detection approaches",
    ],
    liveLink: "#",
    githubLink: "#",
  },
  {
    title: "SkillMatch",
    image: skillmatchImage,
    description:
      "An AI-powered career platform that helps students and career professionals discover relevant jobs, improve their resumes and identify skill gaps.",
    tools:
      "React, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, Figma, FigJam, Trello, GitHub, OpenRouter API",
    features: [
      "Built a full-stack platform with AI-powered resume analysis, career assistance, and personalized job recommendations.",
      "Followed a complete User-Centered Design process, including surveys, interviews, personas, affinity & empathy mapping, and usability testing.",
      "Designed low and high-fidelity prototypes in Figma and managed development using Agile Scrum across seven sprints with Trello.",
    ],
    liveLink: "#",
    githubLink: "https://github.com/dipika-maharjan/SkillMatch.git",
  },
  {
    title: "NepalStayHub",
    image: nepalstayhubImage,
    description:
      "A secure homestay booking platform to connect travelers with verified hosts across Nepal, improving trust through authentication and host verification.",
    tools:
      "Next.js, TypeScript, React, Node.js, Express.js, MongoDB, Tailwind CSS",
    features: [
      "Developed a full-stack booking platform with separate user roles",
      "Implemented authentication and authorization mechanisms",
      "Integrated payment functionality with eSewa",
      "Added host verification workflows to improve platform trust",
      "Designed responsive user interfaces with interactive maps",
    ],
    githubLink: "https://github.com/dipika-maharjan/NepalStay-Hub.git",
  },
  {
    title: "AskAI (AI Chat Assistant)",
    image: askaiImage,
    description:
      "A conversational AI assistant built with modern language model APIs for chat-based responses.",
    tools: "React, JavaScript, Node.js, Express.js, OpenAI API, Tailwind CSS",
    features: [
      "Integrated AI language model APIs for conversational responses",
      "Designed a responsive chat-based interface",
      "Implemented user interaction flows similar to modern AI assistants",
      "Explored practical applications of generative AI technology",
    ],
    liveLink: "https://ask-ai-mauve.vercel.app/",
    githubLink: "https://github.com/dipika-maharjan/AskAI.git",
  },
  {
    title: "NeoKarma Carbon Awareness Platform",
    image: neokarmaImage,
    description:
      "An AI-assisted sustainability platform built during NeoKarma Hackathon 2026 to raise carbon awareness among students.",
    tools: "Next.js, Node.js, MongoDB, AI Integration",
    features: [
      "Developed an interactive platform focused on sustainability education",
      "Applied AI concepts to improve user engagement and awareness",
      "Collaborated in a multidisciplinary team during a hackathon environment",
      "Contributed to product ideation, UX planning, development, and presentation",
    ],
    liveLink: "https://neo-karma.vercel.app/",
    githubLink: "https://github.com/dipika-maharjan/NeoKarma.git",
  },
  {
    title: "SignNepal",
    image: signnepalImage,
    description:
      "A Nepali sign language interpreter that uses computer vision to support communication for the deaf community.",
    tools: "Python, OpenCV, Computer Vision, Machine Learning",
    features: [
      "Developed a computer vision-based sign recognition system",
      "Focused on improving accessibility through technology",
      "Worked collaboratively on model development and solution design",
      "Designed a technology solution addressing communication barriers",
    ],
    githubLink: "https://github.com/arunaguragain/Ctrl-freaks-.git",
  },
  
];

export default function Projects() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const updateMatch = () => setIsMobile(mediaQuery.matches);

    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);

    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  const SectionWrapper = isMobile ? "section" : motion.section;
  const ContentWrapper = isMobile ? "div" : motion.div;
  const CardWrapper = isMobile ? "div" : motion.div;

  return (
    <SectionWrapper
      id="projects"
      className="projects-container"
      {...(!isMobile
        ? {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.7, delay: 0.2 },
          }
        : {})}
    >
      <ContentWrapper
        className="projects-content"
        {...(!isMobile
          ? {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: 0.3 },
            }
          : {})}
      >
        <h3>Featured Projects</h3>
        <br />

        <div className="project-card">
          {projectData.map((project, index) => (
            <CardWrapper
              className="project-box"
              key={index}
              {...(!isMobile
                ? {
                    initial: { opacity: 0, scale: 0.9 },
                    whileInView: { opacity: 1, scale: 1 },
                    whileHover: { y: -6 },
                    viewport: { once: true },
                    transition: { duration: 0.5, delay: index * 0.1 },
                  }
                : {})}
            >
              <div className="project-details">
                <h4>{project.title}</h4>
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <p>{project.description}</p>
                <br />
                <p>
                  <strong>Tools Used:</strong> {project.tools}
                </p>
                <ul className="project-features">
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
                <div className="project-action-row">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-icon-link"
                    aria-label="Live Demo"
                  >
                    <FaEye />
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-icon-link"
                    aria-label="GitHub Repository"
                  >
                    <FaGithub />
                  </a>
                </div>
              </div>
            </CardWrapper>
          ))}
        </div>
      </ContentWrapper>
    </SectionWrapper>
  );
}
