import { useEffect, useState } from "react";
import heroOne from "@/assets/hero-generated-1.webp";
import heroTwo from "@/assets/hero-generated-2.webp";
import heroThree from "@/assets/hero-generated-3.webp";
import heroFour from "@/assets/hero-generated-4.webp";
import "./hero-carousel.css";

const INTERVAL = 7000;

const slides = [
  {
    image: heroOne,
    eyebrow: "Products  /  AI  /  Innovation",
    title: "Building Technology.",
    accent: "Delivering Business Solutions.",
    description:
      "Zayron Infotech builds intelligent digital products, AI-powered platforms and enterprise applications tailored to the way modern businesses work.",
  },
  {
    image: heroTwo,
    eyebrow: "Development  /  Testing  /  Security",
    title: "Quality at every stage.",
    accent: "Confidence at every launch.",
    description:
      "From architecture and development to testing, security and validation, we deliver reliable applications built for real business demands.",
  },
  {
    image: heroThree,
    eyebrow: "Products  /  Automation  /  Engineering",
    title: "Our products.",
    accent: "Our technology. Your advantage.",
    description:
      "We create and improve our own products, AI-enabled platforms and automation tools, bringing hands-on engineering experience to every client solution.",
  },
  {
    image: heroFour,
    eyebrow: "Consulting  /  Digital Transformation",
    title: "From requirements",
    accent: "to working solutions.",
    description:
      "We turn business needs into tailored technology through application development, cybersecurity, quality assurance and digital transformation services.",
  },
];

export const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  const goToSlide = (index: number) => {
    setCurrent((index + slides.length) % slides.length);
  };

  useEffect(() => {
    const next = window.setTimeout(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearTimeout(next);
  }, [current]);

  return (
    <section className="hero-carousel" aria-label="Zayron Infotech highlights" aria-roledescription="carousel">
      <div className="hero-carousel__backgrounds" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            className={`hero-carousel__background ${index === current ? "is-active" : ""}`}
            key={slide.image}
          >
            <img src={slide.image} alt="" fetchPriority={index === 0 ? "high" : "auto"} />
          </div>
        ))}
      </div>
      <div className="hero-carousel__shade" aria-hidden="true" />

      <div className="hero-carousel__content">
        {slides.map((slide, index) => (
          <div
            className={`hero-carousel__slide ${index === current ? "is-active" : ""}`}
            key={slide.title}
            aria-hidden={index !== current}
          >
            <div className="hero-carousel__eyebrow"><span />{slide.eyebrow}</div>
            <h1 className="hero-carousel__title">
              <span>{slide.title}</span>
              <span className="hero-carousel__accent">{slide.accent}</span>
            </h1>
            <p className="hero-carousel__description">{slide.description}</p>
          </div>
        ))}
      </div>

      <div className="hero-carousel__footer">
        <div className="hero-carousel__pagination" aria-label="Choose a highlight">
          {slides.map((slide, index) => (
            <button
              type="button"
              key={slide.title}
              onClick={() => goToSlide(index)}
              className={`hero-carousel__page ${index === current ? "is-active" : ""}`}
              aria-label={`Show slide ${index + 1}: ${slide.title}`}
              aria-current={index === current ? "true" : undefined}
            >
              <span className="hero-carousel__page-track">
                {index === current && <span className="hero-carousel__page-progress" style={{ animationDuration: `${INTERVAL}ms` }} />}
              </span>
            </button>
          ))}
          <span className="hero-carousel__count">{String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
        </div>

      </div>
    </section>
  );
};
