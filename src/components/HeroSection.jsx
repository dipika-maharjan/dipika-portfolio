import "../styles/HeroSection.css";
import { motion } from "framer-motion";

export default function HeroSection() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.3,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="hero-section">
      <motion.div
        className="hero-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        custom={0}
      >
        <motion.h2 variants={fadeInUp} custom={1}>
          Hi, I'm Dipika
        </motion.h2>

        <motion.p variants={fadeInUp} custom={2}>
          Computing Undergraduate | Technology Enthusiast
        </motion.p>

        <motion.div className="hero-button" variants={fadeInUp} custom={3}>
          <a href="/Dipika_Maharjan_Resume.pdf" download>
            <button className="download-btn">
              <i className="fa-solid fa-arrow-down"></i>
              Download Resume
            </button>
          </a>
          <a href="#contact">
            <button className="contact-btn">
              <i className="fa-regular fa-paper-plane"></i>
              Contact
            </button>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
