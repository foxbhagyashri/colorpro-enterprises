import { useEffect, useState } from 'react';
import { NAV_LINKS, SITE_INFO } from '../data/siteData';
import {
  ArrowRight,
  CloseIcon,
  Mail,
  MapPin,
  MenuIcon,
  Phone,
} from './Icons';

export default function Header({ currentPage = 'home', onNavigate }) {
  const [sticky, setSticky] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, href) => {
    if (!onNavigate) return;
    if (href === '#about') {
      e.preventDefault();
      onNavigate('about');
      setMobileOpen(false);
      return;
    }
    if (href === '#contact') {
      e.preventDefault();
      onNavigate('contact');
      setMobileOpen(false);
      return;
    }
    if (href === '#services') {
      e.preventDefault();
      onNavigate('services');
      setMobileOpen(false);
      return;
    }
    if (currentPage !== 'home' || href === '#home') {
      e.preventDefault();
      onNavigate('home', href);
      setMobileOpen(false);
    }
  };

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 90);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`vl-header-area ${sticky ? 'header-sticky' : ''}`}>
        <div className="header-top-area">
          <div className="container">
            <div className="header-top-main">
              <a href="#contact" className="header-top-item">
                <MapPin size={16} />
                <span>{SITE_INFO.address}</span>
              </a>
              <div className="header-phn-area">
                <a href={`mailto:${SITE_INFO.email}`} className="header-top-item">
                  <Mail size={16} />
                  <span>{SITE_INFO.email}</span>
                </a>
                <span className="header-top-line">|</span>
                <a href={`tel:${SITE_INFO.phone}`} className="header-top-item">
                  <Phone size={16} />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="header-main-bar">
          <div className="container">
            <div className="header-main-inner">
              <a
                href="#home"
                className="vl-logo"
                onClick={(e) => handleLinkClick(e, '#home')}
              >
                <img src="/colorpro-logo.png" alt="COLOURPRO ENTERPRISES Logo" className="vl-logo-img" />
                <span className="vl-logo-text">
                  <span>{SITE_INFO.shortBrand}</span>
                  <span className="vl-logo-sub">{SITE_INFO.subBrand}</span>
                </span>
              </a>

              <nav className="vl-main-menu" aria-label="Main navigation">
                <ul>
                  {NAV_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        style={
                          (item.href === '#about' && currentPage === 'about') ||
                            (item.href === '#contact' && currentPage === 'contact') ||
                            (item.href === '#services' && currentPage === 'services') ||
                            (item.href === '#home' && currentPage === 'home')
                            ? { color: 'var(--primary)' }
                            : undefined
                        }
                      >
                        <span>{item.label}</span>

                      </a>
                      {item.children && (
                        <div className="vl-dropdown">
                          {item.children.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={(e) => handleLinkClick(e, sub.href)}
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="header-cta-wrap">
                <a
                  href="#contact"
                  className="vl-btn1"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                >
                  <span>Request a Quote</span>
                  <ArrowRight size={17} />
                </a>
              </div>

              <button
                type="button"
                className="mobile-toggle-btn"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
              >
                <MenuIcon size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={`vl-offcanvas-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />
      <aside className={`vl-offcanvas ${mobileOpen ? 'open' : ''}`}>
        <div className="vl-offcanvas-head">
          <a href="#home" className="vl-logo" onClick={() => setMobileOpen(false)}>
            <img src="/colorpro-logo.png" alt="COLOURPRO ENTERPRISES Logo" className="vl-logo-img" />
            <span className="vl-logo-text">
              <span>{SITE_INFO.shortBrand}</span>
              <span className="vl-logo-sub">{SITE_INFO.subBrand}</span>
            </span>
          </a>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <nav className="vl-offcanvas-nav">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                handleLinkClick(e, item.href);
                setMobileOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', display: 'grid', gap: '10px', fontSize: '14px' }}>
          <strong>Contact Us</strong>
          <span>{SITE_INFO.address}</span>
          <span>{SITE_INFO.email}</span>
          <span>{SITE_INFO.phone}</span>
          <a
            href="#contact"
            className="vl-btn1"
            style={{ justifyContent: 'center', marginTop: '8px' }}
            onClick={() => setMobileOpen(false)}
          >
            <span>Get Free Estimate</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </aside>
    </>
  );
}
