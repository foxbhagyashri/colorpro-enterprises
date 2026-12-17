import { useState } from 'react';
import {
  ABOUT_PAGE_DATA,
  SERVICE_PAGE_DATA,
  SITE_INFO,
} from '../data/siteData';
import {
  AnimateOnScroll,
  RevealImage,
  SplitTextHeading,
} from './Animations';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  Paintbrush,
  Phone,
  Sparkles,
} from './Icons';
import { CtaSection } from './TestimonialBlogCtaFooter';

export default function ServiceDetailPage({
  selectedServiceId = 2,
  onSelectService,
  onNavigate,
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const services = SERVICE_PAGE_DATA.items;
  const activeService =
    services.find((s) => s.id === selectedServiceId) || services[1];

  return (
    <>
      {/* 1. Inner Hero Breadcrumb Banner */}
      <section
        className="inner-hero-banner"
        style={{ backgroundImage: `url(${ABOUT_PAGE_DATA.bannerImage})` }}
      >
        <div className="container">
          <div className="inner-hero-content">
            <SplitTextHeading text="Our Services Details" as="h1" />
            <div className="breadcrumb-row">
              <button type="button" onClick={() => onNavigate('home')}>
                Home
              </button>
              <span>/</span>
              <button type="button" onClick={() => onNavigate('services')}>
                Services
              </button>
              <span>/</span>
              <span className="current">{activeService.title}</span>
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

      {/* 3. Main Content + Sticky Sidebar */}
      <section className="service-detail-section">
        <div className="container">
          <div className="service-detail-layout">
            {/* Main Column */}
            <div className="service-detail-main">
              <RevealImage
                key={activeService.id}
                src={activeService.image}
                alt={activeService.title}
                className="service-detail-hero-img"
              />

              <SplitTextHeading
                key={`title-${activeService.id}`}
                text={activeService.title}
                className="section-title"
              />

              <AnimateOnScroll type="fade-up">
                <h3 className="service-detail-subhead">
                  Engineering Resilience Through Every Micrometer
                </h3>
                <p className="service-detail-copy">{activeService.desc}</p>
                <p className="service-detail-copy">
                  Our technical team guides primer, intermediate, and topcoat
                  selection based on substrate, C2–C5 exposure conditions, and
                  manufacturer Technical Data Sheets—ensuring valid warranty
                  coverage and zero specification errors.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll type="fade-up" delay={80}>
                <h3 className="service-detail-subhead">
                  Surface Preparation & DFT Verification
                </h3>
                <p className="service-detail-copy">
                  Every project follows disciplined Sa/St surface preparation,
                  wet-film thickness (WFT) monitoring during application, and
                  calibrated dry-film thickness (DFT) inspection before handover.
                </p>
              </AnimateOnScroll>

              <div className="service-detail-boxes">
                <AnimateOnScroll type="fade-up" delay={100}>
                  <div className="service-detail-box">
                    <div className="about-icon-badge">
                      <Paintbrush size={22} />
                    </div>
                    <h3>Batch-Certified Supply</h3>
                    <p>
                      Genuine, traceable material from Growel, Berger, Nerolac,
                      AkzoNobel, and Nippon Paints.
                    </p>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll type="fade-up" delay={180}>
                  <div className="service-detail-box">
                    <div className="about-icon-badge">
                      <CheckCircle2 size={22} />
                    </div>
                    <h3>ISO 12944 & NACE Alignment</h3>
                    <p>
                      Coating systems engineered for Steel Fabrication, Oil &
                      Gas, Power, Pharma, and Marine assets.
                    </p>
                  </div>
                </AnimateOnScroll>
              </div>

              <AnimateOnScroll type="fade-up">
                <h3 className="service-detail-subhead">
                  Protect Today. Perform Tomorrow.
                </h3>
                <p className="service-detail-copy">
                  Whether supplying bulk drums for an EPC turnaround or
                  executing site application, COLOURPRO ENTERPRISES delivers
                  dependable schedules and audit-ready paperwork.
                </p>
              </AnimateOnScroll>

              <div className="service-detail-gallery">
                <RevealImage
                  src="https://plus.unsplash.com/premium_photo-1664300608028-15bcc4da4996?auto=format&fit=crop&w=800&q=80"
                  alt="Structural steel protective coating"
                />
                <RevealImage
                  src="https://plus.unsplash.com/premium_photo-1664299488927-4352e3d2a71e?auto=format&fit=crop&w=800&q=80"
                  alt="Industrial storage tank coating"
                />
              </div>

              <AnimateOnScroll type="fade-up">
                <h3 className="service-detail-subhead">
                  Seamless Application. Effortless Elegance
                </h3>
                <div className="faq-list" style={{ marginTop: '18px' }}>
                  {ABOUT_PAGE_DATA.faqs.map((item, idx) => {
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
            </div>

            {/* Sticky Sidebar */}
            <aside className="service-sidebar">
              <div className="service-sidebar-card">
                <h3>All Services</h3>
                <div className="service-sidebar-list">
                  {services.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      className={`service-sidebar-btn ${
                        srv.id === activeService.id ? 'active' : ''
                      }`}
                      onClick={() => {
                        onSelectService?.(srv.id);
                        window.scrollTo({ top: 180, behavior: 'smooth' });
                      }}
                    >
                      <span>{srv.title}</span>
                      <ArrowRight size={16} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="service-sidebar-cta">
                <h3>Need Expert Help?</h3>
                <p>
                  Speak directly with our lead estimators for color guidance,
                  wallpaper roll math, and a free written quote.
                </p>
                <div className="footer-contact-list">
                  <a href={`tel:${SITE_INFO.phone}`} className="header-top-item">
                    <Phone size={16} />
                    <span>{SITE_INFO.phone}</span>
                  </a>
                  <a href={`mailto:${SITE_INFO.email}`} className="header-top-item">
                    <Mail size={16} />
                    <span>{SITE_INFO.email}</span>
                  </a>
                </div>
                <a
                  href="#contact"
                  className="vl-btn2"
                  style={{ justifyContent: 'center' }}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                >
                  <span>Request Free Quote</span>
                  <ArrowRight size={17} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
