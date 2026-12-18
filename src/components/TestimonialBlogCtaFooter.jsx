import { useEffect, useState } from 'react';
import {
  BLOG_POSTS,
  GALLERY_IMAGES,
  SITE_INFO,
  STATS_DATA,
  TESTIMONIALS_DATA,
} from '../data/siteData';
import {
  AnimateOnScroll,
  AnimatedCounter,
  SplitTextHeading,
} from './Animations';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from './Icons';

export function TestimonialSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setActive((i) => (i + 1) % TESTIMONIALS_DATA.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = TESTIMONIALS_DATA[active];

  const prev = () =>
    setActive(
      (i) => (i - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length
    );
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS_DATA.length);

  return (
    <section className="testimonial1-section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
          <AnimateOnScroll type="zoom-in">
            <div className="sub-title">
              <Sparkles size={16} />
              <span>Testimonials</span>
            </div>
          </AnimateOnScroll>
          <SplitTextHeading
            text="What Our Clients Are Saying"
            className="section-title"
          />
        </div>

        <AnimateOnScroll type="fade-up" delay={120}>
          <div
            className="testimonial-card"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div key={current.id} className="testimonial-slide-inner">
              <div className="testimonial-stars">
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star key={idx} size={18} />
                ))}
              </div>

              <p className="testimonial-quote">{current.quote}</p>

              <div className="testimonial-author">
                <img src={current.avatar} alt={current.name} />
                <div className="testimonial-author-info">
                  <h4>{current.name}</h4>
                  <span>{current.role}</span>
                </div>
              </div>
            </div>

            <div className="testimonial-dots" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS_DATA.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === active}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`testimonial-dot ${idx === active ? 'active' : ''}`}
                  onClick={() => setActive(idx)}
                />
              ))}
            </div>

            <div className="carousel-nav-row" style={{ marginTop: 0, marginBottom: '28px' }}>
              <button
                type="button"
                className="circle-arrow-btn dark"
                aria-label="Previous testimonial"
                onClick={prev}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="circle-arrow-btn dark"
                aria-label="Next testimonial"
                onClick={next}
              >
                <ArrowRight size={18} />
              </button>
            </div>

            <div className="stats-row">
              {STATS_DATA.map((stat) => (
                <div key={stat.label} className="stat-box">
                  <h3>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

export function BlogSection() {
  return (
    <section id="blog" className="blog1-section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
          <AnimateOnScroll type="zoom-in">
            <div className="sub-title">
              <Sparkles size={16} />
              <span>Technical Insights</span>
            </div>
          </AnimateOnScroll>
          <SplitTextHeading
            text="Coating Engineering & Specification Guides"
            className="section-title"
          />
        </div>

        <div className="blog-grid">
          {BLOG_POSTS.map((post, idx) => (
            <AnimateOnScroll
              key={post.id}
              type={idx % 2 === 0 ? 'fade-right' : 'fade-left'}
              delay={idx * 80}
            >
              <article className="blog-card">
                <div className="blog-img">
                  <img src={post.image} alt={post.title} />
                </div>
                <div className="blog-body">
                  <div className="blog-meta">
                    <span>{post.tag}</span>
                    <span>•</span>
                    <span style={{ color: 'var(--muted)' }}>{post.date}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <a href="#contact" className="service-read-more">
                    <span>Read Article</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section id="contact" className="cta1-section">
      <div className="container">
        <AnimateOnScroll type="zoom-in">
          <div className="cta-banner">
            <div>
              <SplitTextHeading text="Protect. Perform. Last Longer." />
              <p>
                Whether you need a C2–C5 coating specification, competitive wholesale
                pricing across five authorised brands, or site application support—request
                a free consultation today.
              </p>
              <a href={`tel:${SITE_INFO.phone}`} className="vl-btn2">
                <span>Request a Free Coating Spec</span>
                <ArrowRight size={17} />
              </a>
            </div>
            <div className="cta-banner-img">
              <img
                src="https://plus.unsplash.com/premium_photo-1749010177160-b18db410e3c3?auto=format&fit=crop&w=900&q=80"
                alt="Industrial protective coating application"
              />
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}

const CURRENT_YEAR = new Date().getFullYear();

export function FooterSection({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleFooterLink = (e, href) => {
    if (!onNavigate) return;
    e.preventDefault();
    if (href === '#about') {
      onNavigate('about');
    } else if (href === '#contact') {
      onNavigate('contact');
    } else if (href === '#services') {
      onNavigate('services');
    } else {
      onNavigate('home', href);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer1-section">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <a
              href="#home"
              className="vl-logo"
              style={{ color: '#fff', marginBottom: '16px' }}
            >
              <img src="/colorpro-logo.png" alt="COLOURPRO ENTERPRISES Logo" className="vl-logo-img" />
              <span className="vl-logo-text">
                <span>{SITE_INFO.shortBrand}</span>
                <span className="vl-logo-sub" style={{ color: 'var(--accent)' }}>
                  {SITE_INFO.subBrand}
                </span>
              </span>
            </a>
            <p>
              Authorised dealer and application contractor for Grauer & Weil (Growel),
              Berger Paints, Kansai Nerolac, AkzoNobel, and Nippon Paints across Pune &
              Maharashtra.
            </p>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home" onClick={(e) => handleFooterLink(e, '#home')}>Home</a></li>
              <li><a href="#about" onClick={(e) => handleFooterLink(e, '#about')}>About Us</a></li>
              <li><a href="#services" onClick={(e) => handleFooterLink(e, '#services')}>Our Services</a></li>
              <li><a href="#projects" onClick={(e) => handleFooterLink(e, '#projects')}>Before & After</a></li>
              <li><a href="#blog" onClick={(e) => handleFooterLink(e, '#blog')}>Tips & Inspiration</a></li>
              <li><a href="#contact" onClick={(e) => handleFooterLink(e, '#contact')}>Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Gallery</h3>
            <div className="footer-gallery">
              {GALLERY_IMAGES.map((src, idx) => (
                <div key={idx} className="footer-gallery-item">
                  <img src={src} alt={`Project gallery ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h3>Contact Details</h3>
            {/* <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form> */}
            {subscribed && (
              <p style={{ color: 'var(--accent)', fontSize: '13px', marginBottom: '12px' }}>
                Thanks for subscribing! We’ll send seasonal color guides soon.
              </p>
            )}

            <div className="footer-contact-list">
              <div className="header-top-item">
                <Mail size={15} />
                <span>{SITE_INFO.email}</span>
              </div>
              <div className="header-top-item" style={{ alignItems: 'flex-start' }}>
                <MapPin size={15} style={{ marginTop: '3px', flexShrink: 0 }} />
                <span>
                  <strong>Office:</strong> {SITE_INFO.address}
                  <br />
                  <strong>Store:</strong> {SITE_INFO.storeAddress}
                </span>
              </div>
              <div className="header-top-item">
                <Phone size={15} />
                <span>{SITE_INFO.phone}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} {SITE_INFO.brand}. All Rights Reserved.</span>
          <span>{SITE_INFO.hours[0]}</span>
        </div>
      </div>
    </footer>
  );
}
