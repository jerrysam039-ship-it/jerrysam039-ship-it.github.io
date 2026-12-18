import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../../utils/store';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const tagsRef = useRef(null);
  const statementRef = useRef(null);
  const ctaRef = useRef(null);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top center",
        end: "bottom center",
        onEnter: () => useStore.getState().setSceneState('HERO'),
        onEnterBack: () => useStore.getState().setSceneState('HERO'),
      });

      const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      // Intro sequence sets initial visibility, we use a tiny delay for hero entrance
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', duration: 1.2 },
        delay: 0.2
      });

      if (!isReducedMotion) {
        const chars = titleRef.current ? titleRef.current.querySelectorAll('.hero-char') : [];
        tl.fromTo(imageRef.current, { clipPath: 'inset(100% 0 0 0)', scale: 1.1 }, { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.5 })
          .fromTo(chars, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.035, ease: 'power3.out' }, '-=1.1')
          .fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.8')
          .fromTo(tagsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.9')
          .fromTo(statementRef.current, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1 }, '-=0.7')
          .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, '-=0.6');
      }

      // Scroll Transition & Photo Parallax Animation
      if (!isReducedMotion) {
        gsap.to(imageRef.current?.querySelector('.hero-image'), {
          scale: 1.08,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        z: -200,
        opacity: 0,
        yPercent: 20,
        ease: "none"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" ref={containerRef} id="hero">
      <div className="container hero-container">
        
        <div className="hero-image-wrapper" ref={imageRef}>
          <picture>
            <source
              type="image/avif"
              srcSet="/cyril-sham-portrait-400.avif 400w, /cyril-sham-portrait-800.avif 800w, /cyril-sham-portrait.avif 1024w"
              sizes="(max-width: 1023px) 280px, 360px"
            />
            <source
              type="image/webp"
              srcSet="/cyril-sham-portrait-400.webp 400w, /cyril-sham-portrait-800.webp 800w, /cyril-sham-portrait.webp 1024w"
              sizes="(max-width: 1023px) 280px, 360px"
            />
            <img
              src="/cyril-sham-portrait.jpg"
              srcSet="/cyril-sham-portrait-400.jpg 400w, /cyril-sham-portrait-800.jpg 800w, /cyril-sham-portrait.jpg 1024w"
              sizes="(max-width: 1023px) 280px, 360px"
              alt="Cyril Sham J, creative developer and network engineer"
              width="1024"
              height="1280"
              className="hero-image"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
          <div className="hero-image-overlay"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title-group" ref={titleRef} aria-label="Cyril Sham J — Creative Developer & Network Engineer">
            <span className="display-text hero-title" style={{ display: 'block' }}>
              {'CYRIL SHAM J'.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="hero-char"
                  aria-hidden="true"
                  style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                >
                  {char}
                </span>
              ))}
            </span>
            <span className="hero-subtitle technical-text" style={{ display: 'block', marginTop: '0.75rem' }}>
              CREATIVE DEVELOPER &amp; NETWORK ENGINEER
            </span>
          </h1>
          
          <p className="hero-subtitle technical-text" ref={subtitleRef}>
            B.SC. COMPUTER SCIENCE — FINAL YEAR
          </p>
          
          <div className="hero-tags technical-text" ref={tagsRef}>
            <span>NETWORK ENGINEERING</span>
            <span>DIGITAL SYSTEMS</span>
            <span>CREATIVE DEVELOPMENT</span>
          </div>

          <div className="hero-statement" ref={statementRef}>
            BUILDING CONNECTIONS.
          </div>

          <div className="hero-cta-group" ref={ctaRef}>
            <button
              className="btn-primary"
              data-cursor="PROJECT"
              onClick={scrollToProjects}
              aria-label="Explore my projects"
            >
              <span className="btn-text">EXPLORE MY WORK</span>
              <div className="btn-bg"></div>
            </button>
            <button
              className="btn-secondary"
              data-cursor="LINK"
              onClick={scrollToProjects}
              aria-label="View my selected work"
            >
              VIEW WORK
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
