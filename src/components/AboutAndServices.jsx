import { useState } from 'react';
import { ABOUT_DATA, SERVICES_DATA } from '../data/siteData';
import {
  AnimateOnScroll,
  AnimatedCounter,
  RevealImage,
  SplitTextHeading,
} from './Animations';
import { ArrowLeft, ArrowRight, CheckCircle2, Paintbrush, Sparkles } from './Icons';

export function AboutSection() {
  return (
    <section id="about" className="about1-section">
      <div className="container">
        <div className="about1-grid">
          <div className="about-media-col">
            <RevealImage
              src={ABOUT_DATA.mainImage}
              alt="Professional interior painting"
              className="about-main-img"
            />
            <AnimateOnScroll type="zoom-out" delay={200} className="about-exp-card">
              <div className="counter-num">
                <AnimatedCounter target={ABOUT_DATA.years} suffix="+" />
              </div>
              <p>{ABOUT_DATA.yearsCaption}</p>
            </AnimateOnScroll>
          </div>

          <div>
            <AnimateOnScroll type="fade-left" delay={60}>
              <div className="sub-title">
                <Sparkles size={16} />
                <span>{ABOUT_DATA.subtitle}</span>
              </div>
            </AnimateOnScroll>

            <SplitTextHeading text={ABOUT_DATA.title} className="section-title" />

            <AnimateOnScroll type="fade-left" delay={140}>
              <p className="about-desc">{ABOUT_DATA.description}</p>
            </AnimateOnScroll>

            <div className="about-info-boxes">
              {ABOUT_DATA.features.map((feat, idx) => (
                <AnimateOnScroll
                  key={feat.title}
                  type="fade-left"
                  delay={200 + idx * 100}
                >
                  <div className="about1-info-contentbox">
                    <div className="about-icon-badge">
                      {idx === 0 ? <Paintbrush size={22} /> : <CheckCircle2 size={22} />}
                    </div>
                    <div>
                      <h4>{feat.title}</h4>
                      <p>{feat.desc}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            <AnimateOnScroll type="fade-left" delay={360}>
              <a href="#services" className="vl-btn1">
                <span>Explore Our Solutions</span>
                <ArrowRight size={17} />
              </a>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({ onNavigate }) {
  const [startIdx, setStartIdx] = useState(0);

  const visibleServices = Array.from({ length: 3 }, (_, i) => {
    const idx = (startIdx + i) % SERVICES_DATA.length;
    return SERVICES_DATA[idx];
  });

  const handlePrev = () =>
    setStartIdx((prev) => (prev - 1 + SERVICES_DATA.length) % SERVICES_DATA.length);
  const handleNext = () =>
    setStartIdx((prev) => (prev + 1) % SERVICES_DATA.length);

  return (
    <section id="services" className="services1-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <AnimateOnScroll type="fade-right">
              <div className="sub-title">
                <Sparkles size={16} />
                <span>Our Services</span>
              </div>
            </AnimateOnScroll>
            <SplitTextHeading
              text="Industrial Coating Systems & Application Services"
              className="section-title"
            />
          </div>

          <AnimateOnScroll type="fade-left">
            <a
              href="#services"
              className="vl-btn1"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate('services');
              }}
            >
              <span>View Services</span>
              <ArrowRight size={17} />
            </a>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll type="fade-up" delay={120}>
          <div className="services-track">
            {visibleServices.map((srv) => (
              <article key={srv.id} className="service-card">
                <div className="service-card-img">
                  <img src={srv.image} alt={srv.title} />
                  <span className="service-cat-pill">{srv.category}</span>
                </div>
                <div className="service-card-body">
                  <h3>{srv.title}</h3>
                  <p>{srv.desc}</p>
                  <a
                    href="#service-detail"
                    className="service-read-more"
                    onClick={(e) => {
                      if (!onNavigate) return;
                      e.preventDefault();
                      onNavigate('service-detail', srv.id);
                    }}
                  >
                    <span>Learn More</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </AnimateOnScroll>

        <div className="carousel-nav-row">
          <button
            type="button"
            className="circle-arrow-btn dark"
            aria-label="Previous services"
            onClick={handlePrev}
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            className="circle-arrow-btn dark"
            aria-label="Next services"
            onClick={handleNext}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
