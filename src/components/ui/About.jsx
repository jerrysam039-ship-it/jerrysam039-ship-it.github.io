import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../../utils/store';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const storyRef = useRef(null);
  const metaRef = useRef(null);
  const attributesRef = useRef(null);

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ctx = gsap.context(() => {
      // Trigger state change
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom center",
        onEnter: () => useStore.getState().setSceneState('ABOUT'),
        onEnterBack: () => useStore.getState().setSceneState('ABOUT'),
      });

      if (!isReducedMotion) {
        // Cinematic Entrance
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          }
        });

        tl.fromTo(imageRef.current, { clipPath: 'inset(100% 0 0 0)', scale: 1.1 }, { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.5, ease: 'power3.out' })
          .fromTo(titleRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=1')
          .fromTo(storyRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, '-=0.6')
          .fromTo(metaRef.current.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.6');

        if (attributesRef.current) {
          gsap.fromTo(attributesRef.current.children,
            { opacity: 0, y: 10 },
            {
              opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
              scrollTrigger: { trigger: attributesRef.current, start: 'top 85%' }
            }
          );
        }

        // Parallax scroll effect
        gsap.to(imageRef.current, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" ref={sectionRef}>
      <div className="container about-container">
        
        <div className="about-image-column">
          <div className="about-image-wrapper" ref={imageRef} data-cursor="EXPLORE">
            <picture>
              <source
                type="image/avif"
                srcSet="/cyril-sham-portrait-400.avif 400w, /cyril-sham-portrait-800.avif 800w, /cyril-sham-portrait.avif 1024w"
                sizes="(max-width: 1023px) 90vw, 420px"
              />
              <source
                type="image/webp"
                srcSet="/cyril-sham-portrait-400.webp 400w, /cyril-sham-portrait-800.webp 800w, /cyril-sham-portrait.webp 1024w"
                sizes="(max-width: 1023px) 90vw, 420px"
              />
              <img
                src="/cyril-sham-portrait.jpg"
                srcSet="/cyril-sham-portrait-400.jpg 400w, /cyril-sham-portrait-800.jpg 800w, /cyril-sham-portrait.jpg 1024w"
                sizes="(max-width: 1023px) 90vw, 420px"
                alt="Cyril Sham J — Final-year B.Sc. Computer Science student and Creative Developer"
                width="1024"
                height="1280"
                className="about-image"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="about-image-overlay"></div>
          </div>
        </div>

        <div className="about-content-column">
          <h2 className="display-text about-title" ref={titleRef}>
            THE PERSON BEHIND THE SYSTEM
          </h2>

          <div className="about-story" ref={storyRef}>
            <p className="about-paragraph">
              Cyril Sham J is a final-year B.Sc. Computer Science student at Loyola College of Arts and Science, Mettala, India, specializing in Creative Development, Frontend Engineering, and Network Systems.
            </p>
            <p className="about-paragraph">
              He builds production web applications—including Annu Domain Exports, AET Salem, Loyola Media Team, and Loyola Media Hub—using React, JavaScript, Three.js, WebGL, and GSAP ScrollTrigger.
            </p>
            <p className="about-paragraph">
              Combining network engineering fundamentals such as TCP/IP, routing, switching, VLANs, and topology design with modern UI architecture, Cyril Sham J treats every website as a connected, high-performance digital system.
            </p>
          </div>

          <div className="about-metadata" ref={metaRef}>
            <div className="meta-item">
              <span className="meta-label technical-text">IDENTITY</span>
              <span className="meta-value">CYRIL SHAM J</span>
            </div>
            <div className="meta-item">
              <span className="meta-label technical-text">FIELD</span>
              <span className="meta-value">COMPUTER SCIENCE</span>
            </div>
            <div className="meta-item">
              <span className="meta-label technical-text">CURRENT STAGE</span>
              <span className="meta-value">FINAL YEAR</span>
            </div>
            <div className="meta-item">
              <span className="meta-label technical-text">INSTITUTION</span>
              <span className="meta-value">LOYOLA COLLEGE OF ARTS AND SCIENCE</span>
            </div>
            <div className="meta-item">
              <span className="meta-label technical-text">CAMPUS</span>
              <span className="meta-value">METTALA</span>
            </div>
            <div className="meta-item">
              <span className="meta-label technical-text">LAST UPDATED</span>
              <span className="meta-value"><time dateTime="2026-12-14">DECEMBER 14, 2026</time></span>
            </div>
          </div>

          <div className="about-attributes" ref={attributesRef}>
            <span className="attribute-tag technical-text">FRONTEND ENGINEERING</span>
            <span className="attribute-tag technical-text">NETWORK SYSTEMS</span>
            <span className="attribute-tag technical-text">DIGITAL PRODUCTS</span>
            <span className="attribute-tag technical-text">INTERACTIVE EXPERIENCES</span>
            <span className="attribute-tag technical-text">WEBGL / 3D WEB</span>
            <span className="attribute-tag technical-text">MOTION DESIGN</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
