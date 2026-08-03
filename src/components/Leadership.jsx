import { motion } from "framer-motion";
import { FaAward, FaEye } from "react-icons/fa";
import { FileText } from "lucide-react";
import "../styles/Leadership.css";

const experiences = [
  {
    title: "Youth Club, Softwarica College",
    role: "Volunteer Member",
    description: "",
    contributions: [
      "Participated in a digital literacy initiative in Gorkha, supporting a rural school through technology education resources and computer equipment support.",
      "Contributed to community outreach activities focused on improving access to technology and learning opportunities.",
      "Assisted in organizing social impact initiatives, including health camps and community support programs.",
    ],
    links: [
      {
        label: "Certificate",
        type: "award",
        href: "https://drive.google.com/file/d/1O0lGP6njt7aMXfWEyeD_Q_pm3lCoaAff/view?usp=sharing",
      },
      {
        label: "Appreciation Letter",
        type: "certificate",
        href: "https://drive.google.com/file/d/1cflwvFAH_TIijAwfoYkMvONFhyB-Tlj9/view?usp=sharing",
      },
    ],
  },
  {
    title: "TechX 2024",
    role: "Volunteer",
    description:
      "Supported the planning and execution of TechX 2024, a multi-day technology event organized at Softwarica College.",
    contributions: [
      "Assisted with event coordination, participant support, and operational activities.",
      "Collaborated with volunteers and organizers to ensure smooth event execution.",
      "Strengthened teamwork, communication, and organizational skills.",
    ],
    links: [
      {
        label: "Certificate",
        type: "award",
        href: "https://drive.google.com/file/d/1kcyJkSQ4PfP1gjqHO5kF9hU1SVqRimxK/view?usp=sharing",
      },
    ],
  },
  {
    title: "RoboWar Competition",
    role: "Team Member - Team Rampage Titans",
    description:
      "Participated in a robotics competition as part of Team Rampage Titans, gaining practical experience in robotics, teamwork, and problem-solving.",
    contributions: [
      "Collaborated with team members to design and prepare a combat robot for competition.",
      "Applied basic robotics and problem-solving concepts in a competitive environment.",
    ],
    links: [
      {
        label: "Link",
        type: "eye",
        href: "https://www.linkedin.com/posts/dipika-maharjan-50b019291_rampagetitans-warriors-robowarriors-activity-7236034178050387968-o6R8?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEao4JsBXW6vvRBIsVCjF4KwZSr-VgSkXH0",
      },
    ],
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="leadership-section">
      <div className="leadership-inner">
        <motion.div
          className="leadership-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>Volunteering & Leadership</h3>
        </motion.div>

        <div className="leadership-grid">
          {experiences.map((item, index) => (
            <motion.article
              key={index}
              className="leadership-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4>{item.title}</h4>
              <p className="leadership-role">{item.role}</p>
              {item.description && (
                <p className="leadership-description">{item.description}</p>
              )}
              <div className="leadership-list">
                <p className="leadership-list-title">Key Contributions:</p>
                <ul>
                  {item.contributions.map((contribution, idx) => (
                    <li key={idx}>{contribution}</li>
                  ))}
                </ul>
              </div>
              <div className="leadership-links">
                {item.links.map((link, idx) => {
                  const Icon =
                    link.type === "award"
                      ? FaAward
                      : link.type === "eye"
                        ? FaEye
                        : FileText;

                  return (
                    <a
                      key={idx}
                      className={`leadership-icon-button ${link.type}`}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                    >
                      <Icon className="leadership-icon" />
                      <span className="sr-only">{link.label}</span>
                    </a>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
