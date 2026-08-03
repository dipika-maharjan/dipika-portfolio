import "../styles/Hackathons.css";
import { FaAward, FaEye, FaGithub } from "react-icons/fa";

export default function Hackathons() {
  const events = [
    {
      title: "Hacking for a Carbon Neutral Future 2026",
      organization: "NeoKarma",
      meta: "Supported by the Royal Norwegian Embassy, UNESCO & UNICEF Nepal",
      year: "2026",
      description:
        "Finalist (Top 7 Teams) where we developed an AI-powered carbon footprint platform that enables students to measure, reduce, and offset emissions through gamification, personalized recommendations, and environmental insights.",
      techStack: [
        "Next.js",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
        "JWT",
        "PWA",
      ],
      links: [
        { label: "Live Demo", href: "https://neo-karma.vercel.app/" },
        {
          label: "GitHub",
          href: "https://github.com/dipika-maharjan/NeoKarma.git",
        },
        {
          label: "Certificate",
          href: "https://drive.google.com/file/d/1Px9cLBpz5cLbNyKsbd-x0F9O2e7DMV8t/view?usp=sharing",
        },
      ],
    },
    {
      title: "UNESCO Youth Hackathon 2025",
      organization: "Digital Guardian",
      meta: "UNESCO",
      year: "2025",
      description:
        "Designed a gamified cybersecurity education platform that helps children learn safe online practices through interactive missions while allowing parents to monitor learning progress.",
      techStack: ["Figma", "UX Research", "Design Thinking", "Prototyping"],
      links: [
        { label: "Live Demo", href: "https://youtu.be/3M4uA1MBFwA" },
        {
          label: "Certificate",
          href: "https://drive.google.com/file/d/1sY6tiamMwH_JTyh7x2wvVF13nZryIRBJ/view?usp=sharing",
        },
      ],
    },
    {
      title: "TriKode Hackathon",
      organization: "Sign Language Healthcare",
      meta: "Softwarica College",
      year: "2025",
      description:
        "Built an AI-powered healthcare communication platform that translates Nepali Sign Language into text and speech using computer vision, improving accessibility for deaf patients.",
      techStack: [
        "Next.js",
        "Node.js",
        "Python",
        "Flask",
        "MediaPipe",
        "MongoDB",
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/arunaguragain/Ctrl-freaks-.git",
        },
        {
          label: "Certificate",
          href: "https://drive.google.com/file/d/1t6Oem9KUodb74gUAw6EMQaDQEXb3S1G5/view?usp=sharing",
        },
      ],
    },
    {
      title: "Nepal-US Hackathon",
      organization: "MannKoKura",
      meta: "Nepali Leaders Network",
      year: "2025",
      description:
        "Developed an AI-assisted mental wellness platform for senior citizens featuring voice interaction, Nepali localization, and personalized wellness suggestions.",
      techStack: [
        "React",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Groq AI",
        "Vapi AI",
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/Shubham-K77/NepalUsHackathon.git",
        },
        {
          label: "Certificate",
          href: "https://drive.google.com/file/d/12SPKH9JQ4ccJt1mUBbaS-hwTgNv3h3YY/view?usp=sharing",
        },
      ],
    },
  ];

  return (
    <section className="hackathons-section">
      <div className="hackathons-inner">
        <h3>Hackathons & Competitions</h3>
        <div className="hackathon-list">
          {events.map((event, index) => (
            <article className="hackathon-entry" key={index}>
              <h4>{event.title}</h4>
              <p className="hackathon-meta">
                <strong>{event.organization}</strong>
                {event.meta && <> | {event.meta}</>}
                {event.year && <> | {event.year}</>}
              </p>
              {event.result && (
                <p className="hackathon-result">{event.result}</p>
              )}
              <p className="hackathon-description">{event.description}</p>
              {event.techStack && (
                <p className="hackathon-tech">
                  <span className="hackathon-label">Tech Stack:</span>{" "}
                  {event.techStack.join(" • ")}
                </p>
              )}
              {event.links && (
                <div className="hackathon-links">
                  {event.links.map((link, linkIndex) => {
                    if (!link.href) return null;

                    const icon =
                      link.label === "GitHub" ? (
                        <FaGithub />
                      ) : link.label === "Live Demo" ? (
                        <FaEye />
                      ) : (
                        <FaAward />
                      );

                    return (
                      <a
                        key={linkIndex}
                        className="hackathon-icon"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} link`}
                      >
                        {icon}
                      </a>
                    );
                  })}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
