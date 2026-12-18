import { useEffect, useState } from 'react';
import './styles/saiin.css';
import {
  CustomCursor,
  FloatingContactWidget,
  Preloader,
  ScrollProgress,
} from './components/Animations';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import { AboutSection, ServicesSection } from './components/AboutAndServices';
import {
  ProjectsSection,
  WhyChooseSection,
  WorkProcessSection,
} from './components/ChooseWorkProjects';
import {
  BlogSection,
  CtaSection,
  FooterSection,
  TestimonialSection,
} from './components/TestimonialBlogCtaFooter';
import AboutUsPage from './components/AboutUsPage';
import ContactUsPage from './components/ContactUsPage';
import ServicesPage from './components/ServicesPage';
import ServiceDetailPage from './components/ServiceDetailPage';

function getPageFromHash() {
  if (window.location.hash === '#/about-us') return 'about';
  if (window.location.hash === '#/contact') return 'contact';
  if (window.location.hash === '#/services') return 'services';
  if (window.location.hash === '#/service-detail') return 'service-detail';
  return 'home';
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash);
  const [selectedServiceId, setSelectedServiceId] = useState(2);

  useEffect(() => {
    const onHashChange = () => setPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (targetPage, sectionHash) => {
    setPage(targetPage);
    if (targetPage === 'about') {
      window.history.replaceState(null, '', '#/about-us');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'contact') {
      window.history.replaceState(null, '', '#/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'services') {
      window.history.replaceState(null, '', '#/services');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (targetPage === 'service-detail') {
      if (typeof sectionHash === 'number') {
        setSelectedServiceId(sectionHash);
      }
      window.history.replaceState(null, '', '#/service-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.replaceState(null, '', sectionHash || '#home');
    if (sectionHash && sectionHash !== '#home') {
      setTimeout(() => {
        document.querySelector(sectionHash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <FloatingContactWidget />

      <Header currentPage={page} onNavigate={navigateTo} />
      <main>
        {page === 'about' ? (
          <AboutUsPage onNavigate={navigateTo} />
        ) : page === 'contact' ? (
          <ContactUsPage onNavigate={navigateTo} />
        ) : page === 'services' ? (
          <ServicesPage onNavigate={navigateTo} />
        ) : page === 'service-detail' ? (
          <ServiceDetailPage
            selectedServiceId={selectedServiceId}
            onSelectService={setSelectedServiceId}
            onNavigate={navigateTo}
          />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <ServicesSection onNavigate={navigateTo} />
            <WhyChooseSection />
            <WorkProcessSection />
            <ProjectsSection />
            <TestimonialSection />
            <BlogSection />
            <CtaSection />
          </>
        )}
      </main>
      <FooterSection onNavigate={navigateTo} />
    </>
  );
}
