import { motion } from "framer-motion";
import "../styles/Skills.css";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiHtml5,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFigma,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { FaNetworkWired, FaUserAlt, FaCss3, FaNodeJs } from "react-icons/fa";
import { FiLayout } from "react-icons/fi";
import { MdDesignServices } from "react-icons/md";

export default function Skills() {
  const skills = [
    { label: "JavaScript", Icon: SiJavascript },
    { label: "TypeScript", Icon: SiTypescript },
    { label: "React", Icon: SiReact },
    { label: "Next.js", Icon: SiNextdotjs },
    { label: "HTML5", Icon: SiHtml5 },
    { label: "CSS3", Icon: FaCss3 },
    { label: "Tailwind CSS", Icon: SiTailwindcss },
    { label: "Node.js", Icon: FaNodeJs },
    { label: "Express.js", Icon: SiExpress },
    { label: "REST APIs", Icon: FaNetworkWired },
    { label: "MongoDB", Icon: SiMongodb },
    { label: "Figma", Icon: SiFigma },
    { label: "Git", Icon: SiGit },
    { label: "GitHub", Icon: SiGithub },
    { label: "Postman", Icon: SiPostman },
    { label: "Wireframing", Icon: FiLayout },
    { label: "Prototyping", Icon: MdDesignServices },
    { label: "User Research", Icon: FaUserAlt },
  ];

  return (
    <section id="skills" className="skills-container">
      <motion.div
        className="skills-heading"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3>Skills</h3>
        <p>Technologies I've Worked With</p>
      </motion.div>

      <motion.div
        className="skills-content"
        initial="hidden"
        whileInView="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.06,
            },
          },
        }}
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-pill"
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35 }}
          >
            <skill.Icon className="skill-icon" />
            <span className="skill-label">{skill.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
