import { useEffect, useState } from "react";
import firstBanner from "../../assets/hero-first-banner.jpg";
import bikeBanner from "../../assets/hero-bike-banner.jpg";
import laptopBanner from "../../assets/hero-laptop-banner.jpg";

import "./hero.css";

const slides = [
  {
    label: "Гроші на руки",
    href: "#calculator",
    image: firstBanner
  },
  {
    label: "Знижка на велосипеди",
    href: "#shop",
    image: bikeBanner
  },
  {
    label: "Знижка на ноутбуки",
    href: "#shop",
    image: laptopBanner
  }
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) =>
        current === slides.length - 1
          ? 0
          : current + 1
      );
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-slider-shell">
          <div
            className="hero-slider-track"
            style={{
              transform: `translateX(-${activeSlide * 100}%)`
            }}
          >
            {slides.map((slide) => (
              <a
                href={slide.href}
                className="hero-full-banner"
                key={slide.label}
              >
                <img src={slide.image} alt={slide.label} />
              </a>
            ))}
          </div>

          <div className="hero-slider-dots" aria-label="Перемикання банерів">
            {slides.map((slide, index) => (
              <button
                key={slide.label}
                type="button"
                className={activeSlide === index ? "active" : ""}
                aria-label={`Показати банер ${index + 1}`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
