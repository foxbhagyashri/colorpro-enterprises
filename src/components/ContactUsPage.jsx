import { useState } from 'react';
import { ABOUT_PAGE_DATA, SITE_INFO } from '../data/siteData';
import { AnimateOnScroll, SplitTextHeading } from './Animations';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from './Icons';
import { CtaSection } from './TestimonialBlogCtaFooter';

const SERVICE_OPTIONS = [
  'Epoxy Coating Systems',
  'Polyurethane (PU) Topcoats',
  'Zinc-Rich & Anti-Corrosion Primers',
  'Protective Coating Application',
  'Surface Preparation & Blasting',
  'Industrial Maintenance & Recoating',
];

export default function ContactUsPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    firstName: '',
    phone: '',
    email: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.email.trim()) return;
    setSubmitted(true);
    setFormData({
      firstName: '',
      phone: '',
      email: '',
      service: SERVICE_OPTIONS[0],
      message: '',
    });
  };

  return (
    <>
      {/* 1. Inner Hero Breadcrumb Banner */}
      <section
        className="inner-hero-banner"
        style={{ backgroundImage: `url(${ABOUT_PAGE_DATA.bannerImage})` }}
      >
        <div className="container">
          <div className="inner-hero-content">
            <SplitTextHeading text="Contact Us" as="h1" />
            <div className="breadcrumb-row">
              <button type="button" onClick={() => onNavigate('home')}>
                Home
              </button>
              <span>/</span>
              <span className="current">Contact Us</span>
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

      {/* 3. Contact Details Cards */}
      <section className="contact-details-section">
        <div className="container">
          <div className="contact-cards-grid">
            <AnimateOnScroll type="fade-up" delay={0}>
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h3>Office Number</h3>
                  <a href={`tel:${SITE_INFO.phone}`}>{SITE_INFO.phone}</a>
                  <a href={`tel:${SITE_INFO.secondaryPhone}`}>{SITE_INFO.secondaryPhone}</a>
                  {/* <p>{SITE_INFO.contactPerson}</p> */}
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll type="fade-up" delay={100}>
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3>Our Locations</h3>
                  <p>
                    <strong>Corporate Office:</strong> {SITE_INFO.address}
                  </p>
                  <p style={{ marginTop: '6px' }}>
                    <strong>Store (Colourpro Enterprises):</strong>{' '}
                    {SITE_INFO.storeAddress}
                  </p>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll type="fade-up" delay={200}>
              <div className="contact-info-card">
                <div className="contact-info-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h3>Our Email</h3>
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                  <p>Fast response within 24 hours</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* 4. Map & Contact Info Form */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-main-grid">
            <AnimateOnScroll type="fade-right">
              <div className="contact-map-box">
                <iframe
                  title="Colourpro Protective Pvt Ltd. Baner Pune Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30258.598!2d73.776!3d18.559!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2becdc1d7c5fd%3A0x6d3c84a8e27f6c3f!2sBaner%2C%20Pune%2C%20Maharashtra%20411045!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll type="fade-left" delay={100}>
              <div className="contact-form-card">
                <SplitTextHeading text="Contact Info" />
                <p>
                  Tell us about your rooms, surfaces, or wallpaper plans for a free,
                  no-obligation estimate.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="contact-form-grid">
                    <div className="contact-field">
                      <label htmlFor="firstName">First Name*</label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="phone">Phone Number*</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="email">Email Address*</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="service">Service Type*</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="contact-field full">
                      <label htmlFor="message">Message*</label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Type your message..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div style={{ marginTop: '22px' }}>
                    <button type="submit" className="vl-btn1">
                      <span>Send Now</span>
                      <ArrowRight size={17} />
                    </button>
                  </div>

                  {submitted && (
                    <div className="contact-success-banner" role="status">
                      <CheckCircle2 size={18} />
                      <span>
                        Thank you! Your inquiry has been received—our team will reach out
                        within 24 hours.
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
