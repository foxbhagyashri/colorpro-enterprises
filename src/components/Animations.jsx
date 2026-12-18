import { useEffect, useRef, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SITE_INFO } from '../data/siteData';
import { ArrowUp, Phone, WhatsAppIcon } from './Icons';

export function AnimateOnScroll({
  children,
  type = 'fade-up',
  delay = 0,
  className = '',
}) {
  const [ref, isVisible] = useInView(0.14);

  return (
    <div
      ref={ref}
      data-animate={type}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function SplitTextHeading({ text, as = 'h2', className = '' }) {
  const [ref, isVisible] = useInView(0.2);
  const Tag = as;
  const words = text.split(' ');

  return (
    <Tag
      ref={ref}
      className={`${className} ${isVisible ? 'is-visible' : ''}`}
      aria-label={text}
    >
      {words.map((word, wIdx) => {
        const baseOffset = words
          .slice(0, wIdx)
          .reduce((sum, w) => sum + w.length, 0);
        return (
          <span
            key={wIdx}
            style={{
              display: 'inline-block',
              whiteSpace: 'nowrap',
              marginRight: '0.28em',
            }}
          >
            {word.split('').map((char, cIdx) => {
              const currentDelay = (baseOffset + cIdx) * 20;
              return (
                <span
                  key={cIdx}
                  className="split-char"
                  style={{ transitionDelay: `${currentDelay}ms` }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

export function AnimatedCounter({ target, suffix = '', duration = 1400 }) {
  const [ref, isVisible] = useInView(0.3);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = null;
    let frameId;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function RevealImage({ src, alt, className = '' }) {
  const [ref, isVisible] = useInView(0.18);

  return (
    <div ref={ref} className={`reveal-wrap ${isVisible ? 'is-visible' : ''}`}>
      <img src={src} alt={alt} className={className} />
    </div>
  );
}

export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${hidden ? 'preloader-hidden' : ''}`}>
      <div className="loader-ring" />
      <div className="loader-brand">Colourpro Protective Pvt Ltd.</div>
    </div>
  );
}

export function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const move = (e) => {
      const pos = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      outer.style.transform = pos;
      inner.style.transform = pos;
    };

    const over = (e) => {
      if (e.target.closest('a, button, .cursor-pointer')) {
        outer.classList.add('cursor-hover');
        inner.classList.add('cursor-hover');
      }
    };

    const out = (e) => {
      if (e.target.closest('a, button, .cursor-pointer')) {
        outer.classList.remove('cursor-hover');
        inner.classList.remove('cursor-hover');
      }
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
    };
  }, []);

  return (
    <>
      <div ref={outerRef} className="mouseCursor cursor-outer" />
      <div ref={innerRef} className="mouseCursor cursor-inner" />
    </>
  );
}

export function ScrollProgress() {
  const [active, setActive] = useState(false);
  const [offset, setOffset] = useState(307.9);
  const pathLength = 307.9;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? pathLength - (scrollTop * pathLength) / docHeight : pathLength;
      setOffset(progress);
      setActive(scrollTop > 80);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      className={`progress-wrap ${active ? 'active-progress' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg className="progress-circle" viewBox="-1 -1 102 102">
        <path
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
          strokeDasharray={`${pathLength} ${pathLength}`}
          strokeDashoffset={offset}
        />
      </svg>
      <ArrowUp size={18} strokeWidth={2.4} />
    </button>
  );
}

export function FloatingContactWidget() {
  const digits = SITE_INFO.phone.replace(/[^\d]/g, '');
  const message = encodeURIComponent(
    `Hello ${SITE_INFO.brand}, I would like to enquire about industrial protective coatings.`
  );
  const whatsappUrl = `https://wa.me/${digits}?text=${message}`;

  return (
    <div className="floating-actions" aria-label="Quick contact options">
      <a
        href={`tel:${SITE_INFO.phone}`}
        className="float-btn float-call"
        aria-label={`Call ${SITE_INFO.phone}`}
      >
        <Phone size={21} />
        <span className="float-tooltip">Call {SITE_INFO.phone}</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn float-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={24} />
        <span className="float-tooltip">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
