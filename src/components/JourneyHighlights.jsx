import { useEffect, useState } from "react";
import "../styles/JourneyHighlights.css";
import youthclub from "../assets/images/youthclub.png";
import youthclubSession from "../assets/images/youthclub-session.png";
import robowar from "../assets/images/robowar.png";
import codefest1 from "../assets/images/codefest.png";
import hackathon1 from "../assets/images/hackathon1.png";
import hackathon2 from "../assets/images/hackathon2.png";
import hackathon3 from "../assets/images/hackathon3.png";
import healthcamp from "../assets/images/healthcamp.png";

const slides = [
  {
    title: "Youth Club",
    src: youthclub,
  },
  {
    title: "Youth Club Session",
    src: youthclubSession,
  },
  {
    title: "Health Camp",
    src: healthcamp,
  },
  {
    title: "RoboWar",
    src: robowar,
  },
  {
    title: "Codefest 1",
    src: codefest1,
  },
  {
    title: "Hackathon 1",
    src: hackathon1,
  },
  {
    title: "Hackathon 2",
    src: hackathon2,
  },
  {
    title: "Hackathon 3",
    src: hackathon3,
  },
];

export default function JourneyHighlights() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minDistance = 50;
    if (distance > minDistance) nextSlide();
    if (distance < -minDistance) prevSlide();
    setTouchStart(null);
    setTouchEnd(null);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="journey-highlights" className="journey-section">
      <div className="journey-inner">
        <div className="journey-header">
          <h3>Journey Highlights</h3>
          <p>Swipe or use the arrows to move through the moments.</p>
        </div>
        <div
          className="journey-carousel"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <button className="journey-nav journey-prev" onClick={prevSlide}>
            ‹
          </button>
          <div className="journey-slide">
            <img
              src={slides[currentIndex].src}
              alt={slides[currentIndex].title}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = codefest1;
              }}
            />
          </div>
          <button className="journey-nav journey-next" onClick={nextSlide}>
            ›
          </button>
        </div>
        <div className="journey-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              className={`journey-dot ${index === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`View ${slide.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
