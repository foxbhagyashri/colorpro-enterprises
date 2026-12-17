import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/siteData';
import { ArrowLeft, ArrowRight } from './Icons';

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIdx];
  const prevSlide = () =>
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section id="home" className="hero1-section">
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={`${slide.id}-${idx === activeIdx ? activeIdx : 'idle'}`}
          className={`hero-bg-slide ${idx === activeIdx ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}

      <div className="container">
        <div className="hero-inner">
          <div key={current.id} className="vl-hero-box">
            <div className="vl-hero-subtitle">
              <span className="vl-hero-subtitle-line" />
              <span>{current.subtitle}</span>
            </div>

            <h1 className="hero-title">
              {current.title.map((line, i) => (
                <span key={i} style={{ display: 'block' }}>
                  {line}
                </span>
              ))}
            </h1>

            <div className="vl-hero-checklist">
              {current.checklist.map((item) => (
                <div key={item} className="vl-hero-check-item">
                  <span className="vl-hero-check-icon" aria-hidden="true">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="vl-btn1">
              <span>Request a Quote</span>
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className="circle-arrow-btn"
              aria-label="Previous hero slide"
              onClick={prevSlide}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              className="circle-arrow-btn"
              aria-label="Next hero slide"
              onClick={nextSlide}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
