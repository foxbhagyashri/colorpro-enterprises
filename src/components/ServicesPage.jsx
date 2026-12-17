import { useState } from 'react';
import { ABOUT_PAGE_DATA, SERVICE_PAGE_DATA } from '../data/siteData';
import { AnimateOnScroll, SplitTextHeading } from './Animations';
import { ArrowRight, Sparkles } from './Icons';
import { CtaSection } from './TestimonialBlogCtaFooter';

export default function ServicesPage({ onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All Solutions');
  const { categories, items } = SERVICE_PAGE_DATA;

  const filteredItems =
    activeCategory === 'All Solutions'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* 1. Inner Hero Breadcrumb Banner */}
      <section
        className="inner-hero-banner"
        style={{ backgroundImage: `url(${ABOUT_PAGE_DATA.bannerImage})` }}
      >
        <div className="container">
          <div className="inner-hero-content">
            <SplitTextHeading text="Our Services" as="h1" />
            <div className="breadcrumb-row">
              <button type="button" onClick={() => onNavigate('home')}>
                Home
              </button>
              <span>/</span>
              <span className="current">Our Services</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Infinite Brand Marquee */}
      <div className="brand-marquee-section" aria-label="Featured partner brands">
        <div className="brand-marquee-track">
          {[...ABOUT_PAGE_DATA.marqueeBrands, ...ABOUT_PAGE_DATA.marqueeBrands].map(
            (brand, idx) => (
              <div key={`${brand}-${idx}`} className="brand-marquee-item">
                <Sparkles size={20} />
                <span>{brand}</span>
              </div>
            )
          )}
        </div>
      </div>

      {/* 3. Services Filter & 3-Column Grid */}
      <section className="services-page-section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
            <AnimateOnScroll type="zoom-in">
              <div className="sub-title">
                <Sparkles size={16} />
                <span>What We Offer</span>
              </div>
            </AnimateOnScroll>
            <SplitTextHeading
              text="Industrial Coating Systems & Application Services"
              className="section-title"
            />
          </div>

          <div className="services-filter-bar" role="tablist" aria-label="Service categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`services-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="services-page-grid">
            {filteredItems.map((srv, idx) => (
              <AnimateOnScroll key={srv.id} type="fade-up" delay={(idx % 3) * 90}>
                <article className="service-card">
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
                        e.preventDefault();
                        onNavigate('service-detail', srv.id);
                      }}
                    >
                      <span>View Details</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
