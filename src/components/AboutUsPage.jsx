import { useState } from 'react';
import { ABOUT_PAGE_DATA, TESTIMONIALS_DATA } from '../data/siteData';
import {
  AnimateOnScroll,
  AnimatedCounter,
  RevealImage,
  SplitTextHeading,
} from './Animations';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Paintbrush,
  Sparkles,
  Star,
} from './Icons';
import { CtaSection } from './TestimonialBlogCtaFooter';

export default function AboutUsPage({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(0);
  const { bannerImage, marqueeBrands, intro, choose, team, faqs } = ABOUT_PAGE_DATA;

  return (
    <>
      {/* 1. Inner Hero Breadcrumb Banner */}
      <section
        className="inner-hero-banner"
        style={{ backgroundImage: `url(${bannerImage})` }}
      >
        <div className="container">
          <div className="inner-hero-content">
            <SplitTextHeading text="About Us" as="h1" />
            <div className="breadcrumb-row">
              <button type="button" onClick={() => onNavigate('home')}>
                Home
              </button>
              <span>/</span>
              <span className="current">About Us</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Infinite Brand Marquee */}
      <div className="brand-marquee-section" aria-label="Featured partner brands">
        <div className="brand-marquee-track">
          {[...marqueeBrands, ...marqueeBrands].map((brand, idx) => (
            <div key={`${brand}-${idx}`} className="brand-marquee-item">
              <Sparkles size={20} />
              <span>{brand}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. About Us Intro + Happy Customer + Counters */}
      <section className="about3-section">
        <div className="container">
          <div className="about3-grid">
            <div className="about3-media-grid">
              <AnimateOnScroll type="fade-right">
                <div className="happy-customer-card">
                  <div className="happy-avatars">
                    {TESTIMONIALS_DATA.map((t) => (
                      <img key={t.id} src={t.avatar} alt={t.name} />
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '4px', color: 'var(--accent)' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} />
                    ))}
                  </div>
                  <h3>{intro.happyCount} Industrial Projects</h3>
                  <p>
                    Trusted by fabricators, EPC contractors, and plant heads across Pune
                    & Maharashtra for warranty-backed coatings.
                  </p>
                </div>
              </AnimateOnScroll>

              <div className="about3-thumb-stack">
                <RevealImage src={intro.images[0]} alt="Expert wall painting" />
                <RevealImage src={intro.images[1]} alt="Modern painted interior" />
              </div>
            </div>

            <div>
              <AnimateOnScroll type="fade-left">
                <div className="sub-title">
                  <Sparkles size={16} />
                  <span>{intro.subtitle}</span>
                </div>
              </AnimateOnScroll>

              <SplitTextHeading text={intro.title} className="section-title" />

              <AnimateOnScroll type="fade-left" delay={100}>
                <p className="about-desc">{intro.description}</p>
              </AnimateOnScroll>

              <AnimateOnScroll type="fade-up" delay={160}>
                <div className="about3-checklist">
                  {intro.checklist.map((item) => (
                    <div key={item} className="about3-check-item">
                      <CheckCircle2 size={18} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll type="fade-up" delay={220}>
                <div className="about3-counter-row">
                  {intro.stats.map((stat) => (
                    <div key={stat.label} className="about3-counter-box">
                      <h2>
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </h2>
                      <p>{stat.label}</p>
                    </div>
                  ))}
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll type="fade-up" delay={280}>
                <a
                  href="#contact"
                  className="vl-btn1"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                >
                  <span>Contact Us</span>
                  <ArrowRight size={17} />
                </a>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us — Vision & Mission Mosaic */}
      <section className="about-choose-section">
        <div className="container">
          <div className="about-choose-top">
            <div>
              <AnimateOnScroll type="fade-right">
                <div className="sub-title">
                  <Sparkles size={16} />
                  <span>{choose.subtitle}</span>
                </div>
              </AnimateOnScroll>
              <SplitTextHeading text={choose.title} className="section-title" />
            </div>
            <AnimateOnScroll type="fade-left">
              <p>{choose.description}</p>
            </AnimateOnScroll>
          </div>

          <div className="about-choose-grid">
            <RevealImage
              src={choose.mainImage}
              alt="Freshly renovated living space"
              className="about-choose-main-img"
            />

            <div className="about-choose-mosaic">
              <AnimateOnScroll type="zoom-in" delay={60}>
                <div className="mosaic-card">
                  <div className="about-icon-badge">
                    <Paintbrush size={22} />
                  </div>
                  <h3>{choose.visionTitle}</h3>
                  <p>{choose.visionDesc}</p>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll type="zoom-in" delay={120}>
                <div className="mosaic-img">
                  <img src={choose.miniImages[0]} alt="Color palette detail" />
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll type="zoom-in" delay={180}>
                <div className="mosaic-img">
                  <img src={choose.miniImages[1]} alt="Wallpaper texture detail" />
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll type="zoom-in" delay={240}>
                <div className="mosaic-card">
                  <div className="about-icon-badge">
                    <CheckCircle2 size={22} />
                  </div>
                  <h3>{choose.missionTitle}</h3>
                  <p>{choose.missionDesc}</p>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <AnimateOnScroll type="fade-right">
                <div className="sub-title">
                  <Sparkles size={16} />
                  <span>Our Team</span>
                </div>
              </AnimateOnScroll>
              <SplitTextHeading
                text="Behind Every Beautiful Wall Is a Great Team"
                className="section-title"
              />
            </div>

            <AnimateOnScroll type="fade-left">
              <a href="#contact" className="vl-btn1">
                <span>See More Team</span>
                <ArrowRight size={17} />
              </a>
            </AnimateOnScroll>
          </div>

          <div className="team-grid">
            {team.map((member, idx) => (
              <AnimateOnScroll key={member.name} type="fade-up" delay={idx * 100}>
                <article className="team-card">
                  <div className="team-thumb">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="team-info">
                    <h3>{member.name}</h3>
                    <span>{member.role}</span>
                  </div>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion Section */}
      <section className="faq-section">
        <div className="container">
          <div className="faq-grid">
            <AnimateOnScroll type="fade-right">
              <div className="faq-list">
                {faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className={`faq-item ${isOpen ? 'open' : ''}`}
                    >
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown size={18} />
                      </button>
                      {isOpen && <div className="faq-body">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </AnimateOnScroll>

            <div>
              <AnimateOnScroll type="fade-left">
                <div className="sub-title">
                  <Sparkles size={16} />
                  <span>Frequently Asked Questions</span>
                </div>
              </AnimateOnScroll>
              <SplitTextHeading
                text="Industrial Coating & Specification FAQs"
                className="section-title"
              />
              <RevealImage
                src="https://plus.unsplash.com/premium_photo-1749010177160-b18db410e3c3?auto=format&fit=crop&w=900&q=80"
                alt="Industrial coating application"
                className="faq-right-img"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
