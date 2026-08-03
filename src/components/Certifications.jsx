import "../styles/Certifications.css";
import { FaAward, FaLaptopCode, FaPencilRuler, FaBrain } from "react-icons/fa";

const certifications = [
  {
    title: "Frontend Development",
    skills:
      "React • JavaScript • HTML & CSS • Responsive Web Design • Modern Frontend Development",
    credential: "4+ Professional Certificates",
    icon: FaLaptopCode,
    label: "View Frontend Certificates",
    href: "https://drive.google.com/drive/folders/1T-KFg8lcKfu4g1pDrrInuJWVh0h3_zSu?usp=sharing",
  },
  {
    title: "UI/UX Design",
    skills:
      "Google UX Design • Wireframing • Prototyping • User Research • Usability",
    credential: "4+ Professional Certificates",
    icon: FaPencilRuler,
    label: "View UI/UX Certificates",
    href: "https://drive.google.com/drive/folders/14A9wxUgH9qHa0RsdvVvwATmFhoiCvSbD?usp=sharing",
  },
  {
    title: "AI & Data",
    skills: "Python • Data Analysis • AI Ethics • Responsible AI",
    credential: "Multiple Professional Certificates",
    icon: FaBrain,
    href: "https://drive.google.com/drive/folders/1QETSzhG9VnC73FD7KNlzVfIa3av6zipo?usp=sharing",
    label: "View AI & Data Certificates",
  },
  {
    title: "Project Management",
    skills:
      "Project Planning • Agile • Scrum • Stakeholder Management • Risk Management",
    credential: "Professional Certificates",
    icon: FaAward,
    label: "View Project Management Certificates",
    href: "https://drive.google.com/drive/folders/1FhRE_m4M1k_orHfvvgiomo8RnMZuUsJ9?usp=sharing",
  },
];

export default function Certifications() {
  return (
    <section className="certifications-section">
      <div className="certifications-inner">
        <div className="certifications-heading">
          <h3>Certifications</h3>
        </div>
        <div className="certifications-grid">
          {certifications.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="certification-card" key={index}>
                <div className="certification-card-top">
                  <div>
                    <h4>{item.title}</h4>
                    <p className="certification-skills">{item.skills}</p>
                  </div>
                </div>
                <div className="certification-footer">
                  <p className="certification-credential">
                    <strong>Credential:</strong> {item.credential}
                  </p>
                  <a
                    className="certification-icon-button"
                    href={item.href || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                  >
                    <Icon />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
