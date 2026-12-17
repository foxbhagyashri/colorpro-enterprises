import { useRef, useState } from 'react';
import { PROJECTS_DATA, WHY_CHOOSE_DATA, WORK_STEPS } from '../data/siteData';
import {
  AnimateOnScroll,
  RevealImage,
  SplitTextHeading,
} from './Animations';
import { Sparkles } from './Icons';

export function WhyChooseSection() {
  return (
    <section className="choose1-section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <AnimateOnScroll type="zoom-in">
            <div className="sub-title">
              <Sparkles size={16} />
              <span>{WHY_CHOOSE_DATA.subtitle}</span>
            </div>
          </AnimateOnScroll>
          <SplitTextHeading text={WHY_CHOOSE_DATA.title} className="section-title" />
        </div>

        <div className="choose1-grid">
          <div className="choose-list">
            {WHY_CHOOSE_DATA.items.map((item, idx) => (
              <AnimateOnScroll key={item.num} type="fade-right" delay={idx * 100}>
                <div className="vl-choose1-content">
                  <div className="choose-num">{item.num}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <RevealImage
            src={WHY_CHOOSE_DATA.image}
            alt="Finished modern living room"
            className="choose-img"
          />
        </div>
      </div>
    </section>
  );
}

export function WorkProcessSection() {
  return (
    <section id="work" className="work1-section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
          <AnimateOnScroll type="zoom-in">
            <div className="sub-title">
              <Sparkles size={16} />
              <span>Execution Process</span>
            </div>
          </AnimateOnScroll>
          <SplitTextHeading
            text="Coating for Every Demanding Environment"
            className="section-title"
          />
        </div>

        <div className="work-grid">
          {WORK_STEPS.map((item, idx) => (
            <AnimateOnScroll key={item.step} type="zoom-in" delay={idx * 120}>
              <article className="work-card">
                <div className="work-thumb">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="work-step-num">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfterCard({ project }) {
  const [split, setSplit] = useState(50);
  const boxRef = useRef(null);

  const updateSplit = (clientX) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, pct)));
  };

  return (
    <article className="ba-card">
      <div
        ref={boxRef}
        className="ba-slider-box cursor-pointer"
        onMouseMove={(e) => updateSplit(e.clientX)}
        onTouchMove={(e) => {
          if (e.touches[0]) updateSplit(e.touches[0].clientX);
        }}
      >
        <img src={project.afterImage} alt={`${project.title} after`} />
        <div
          className="ba-before-layer"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <img src={project.beforeImage} alt={`${project.title} before`} />
        </div>

        <div className="ba-divider" style={{ left: `${split}%` }}>
          <div className="ba-handle">↔</div>
        </div>

        <span className="ba-badge before">Before</span>
        <span className="ba-badge after">After</span>
      </div>

      <div className="ba-card-footer">
        <h3>{project.title}</h3>
        <span>{project.location}</span>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="projects1-section">
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
          <AnimateOnScroll type="zoom-in">
            <div className="sub-title">
              <Sparkles size={16} />
              <span>Completed Work</span>
            </div>
          </AnimateOnScroll>
          <SplitTextHeading
            text="Industrial Asset Protection in Action"
            className="section-title"
          />
        </div>

        <div className="projects-grid">
          {PROJECTS_DATA.map((proj, idx) => (
            <AnimateOnScroll key={proj.id} type="fade-up" delay={idx * 140}>
              <BeforeAfterCard project={proj} />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
