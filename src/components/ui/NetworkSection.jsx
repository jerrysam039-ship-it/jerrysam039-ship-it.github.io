import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../../utils/store';
import './NetworkSection.css';

gsap.registerPlugin(ScrollTrigger);

const conceptSentence =
  'Network engineering shapes how I think about all digital systems — every layer of abstraction matters, every connection has a cost, and the architecture you choose determines everything that comes after.';

const NetworkSection = () => {
  const sectionRef = useRef(null);
  const textRefs = useRef([]);
  const scrubTextRef = useRef(null);

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top center",
        end: "bottom center",
        onEnter: () => useStore.getState().setSceneState('NETWORK'),
        onEnterBack: () => useStore.getState().setSceneState('NETWORK'),
      });

      if (!isReducedMotion && scrubTextRef.current) {
        const words = scrubTextRef.current.querySelectorAll('.scrub-word');
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
              trigger: scrubTextRef.current,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: true,
            },
          }
        );
      }
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".network-philosophy",
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        }
      });

      if (textRefs.current.length > 0) {
          textRefs.current.forEach((el, index) => {
              tl.fromTo(el, 
                  { opacity: 0, y: 50 },
                  { opacity: 1, y: 0, duration: 1 }
              );
              
              if (index < textRefs.current.length - 1) {
                   tl.to(el, { opacity: 0.1, duration: 0.5 });
              }
          });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="network-section" ref={sectionRef}>
      <div className="container network-container">
        
        <header className="network-header">
          <h2 className="display-text section-title">NETWORK ENGINEERING</h2>
          <p className="technical-text">SYSTEMS BECOME MEANINGFUL THROUGH THEIR CONNECTIONS.</p>
        </header>
        
        <div className="network-topology-spacer"></div>

        <div className="network-concepts">
          <h3 className="technical-text network-concepts-label">INFRASTRUCTURE THINKING</h3>
          <div className="network-concept-tags">
            {['TCP/IP', 'ROUTING', 'SWITCHING', 'VLANS', 'SUBNETTING', 'NETWORK SECURITY', 'TOPOLOGY DESIGN', 'PACKET ANALYSIS'].map(concept => (
              <span key={concept} className="technical-text network-concept-tag">{concept}</span>
            ))}
          </div>
          <p className="network-concept-text" ref={scrubTextRef} aria-label={conceptSentence}>
            {conceptSentence.split(' ').map((word, i) => (
              <span key={i} className="scrub-word" style={{ display: 'inline-block', marginRight: '0.3em' }}>
                {word}
              </span>
            ))}
          </p>
        </div>

        <div className="network-philosophy">
           <h2 className="display-text" ref={el => textRefs.current[0] = el}>THINK IN SYSTEMS.</h2>
           <h2 className="display-text" ref={el => textRefs.current[1] = el}>TRACE THE CONNECTION.</h2>
           <h2 className="display-text" ref={el => textRefs.current[2] = el}>UNDERSTAND THE FLOW.</h2>
           <h2 className="display-text" ref={el => textRefs.current[3] = el}>BUILD WITH PURPOSE.</h2>
        </div>

        <div className="sr-only">
           Interactive 3D network topology visualization representing infrastructure thinking.
           Contains core routers, distribution switches, access points, and endpoints connected in a hierarchical model.
        </div>
        
        <div className="future-lab-hook technical-text">
            [ EXPERIMENTAL NODES DETECTED ]
        </div>

      </div>
    </section>
  );
};

export default NetworkSection;
