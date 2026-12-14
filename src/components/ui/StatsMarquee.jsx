import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StatsMarquee.css';

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { target: 4, suffix: '+', label: 'PRODUCTION WEB SYSTEMS' },
  { target: 6, suffix: '+', label: 'LAB EXPLORATIONS' },
  { target: 24, suffix: '+', label: 'CORE TECHNOLOGIES' },
  { target: 100, suffix: '%', label: 'SYSTEM-FIRST ARCHITECTURE' },
];

const marqueeItems = [
  'REACT',
  'THREE.JS',
  'WEBGL',
  'GSAP SCROLLTRIGGER',
  'LENIS SMOOTH SCROLL',
  'NETWORK ENGINEERING',
  'TCP/IP & ROUTING',
  'DESIGN SYSTEMS',
  'FRONTEND ARCHITECTURE',
  'CREATIVE DEVELOPMENT',
];

const StatsMarquee = () => {
  const sectionRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    const ctx = gsap.context(() => {
      counterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const targetVal = metrics[idx].target;
        const suffix = metrics[idx].suffix;
        const obj = { val: 0 };

        gsap.to(obj, {
          val: targetVal,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="stats-marquee-section" ref={sectionRef} aria-label="Key metrics and technical stack">
      <div className="container stats-grid">
        {metrics.map((m, idx) => (
          <div key={m.label} className="stat-card">
            <div
              className="stat-value display-text"
              ref={(el) => (counterRefs.current[idx] = el)}
            >
              {m.target}{m.suffix}
            </div>
            <div className="stat-label technical-text">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="cinematic-marquee" aria-label="Core disciplines marquee">
        <div className="marquee-track">
          <div className="marquee-group">
            {marqueeItems.map((item) => (
              <React.Fragment key={`a-${item}`}>
                <span className="marquee-item">{item}</span>
                <span className="marquee-dot" aria-hidden="true">•</span>
              </React.Fragment>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {marqueeItems.map((item) => (
              <React.Fragment key={`b-${item}`}>
                <span className="marquee-item">{item}</span>
                <span className="marquee-dot">•</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsMarquee;
