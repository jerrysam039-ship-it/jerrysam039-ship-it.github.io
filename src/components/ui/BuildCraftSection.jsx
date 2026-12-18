import React from 'react';
import { Link } from 'react-router-dom';
import { handleCardTiltMove, handleCardTiltLeave } from '../../utils/tilt';
import './BuildCraftSection.css';

const buildPillars = [
  {
    step: '01',
    tag: 'ARCHITECTURE FIRST',
    title: 'SYSTEM & ROUTE DESIGN',
    body: 'Every site starts as a connected network: clean URL structure, semantic HTML5 landmarks, clear heading hierarchy, and zero orphan pages before a single animation is added.',
    points: ['Clean Semantic HTML5', 'Logical Internal Linking', 'Pre-Rendered Static Routes'],
  },
  {
    step: '02',
    tag: 'PERFORMANCE & CWV',
    title: 'FAST INITIAL DELIVERY',
    body: 'Heavy 3D WebGL scenes and detail routes load asynchronously while hero portraits ship in AVIF and WebP with explicit dimensions so LCP stays fast and CLS stays near zero.',
    points: ['AVIF / WebP Srcset', 'Code-Split Vendor Chunks', 'Font Display Swap'],
  },
  {
    step: '03',
    tag: 'MOTION & DEPTH',
    title: 'PURPOSEFUL INTERACTION',
    body: 'Smooth Lenis scrolling, GSAP ScrollTrigger timelines, and GPU-composited transforms guide attention naturally while honoring prefers-reduced-motion for accessibility.',
    points: ['60fps GPU Transforms', 'Lenis + ScrollTrigger', 'Reduced-Motion Fallbacks'],
  },
  {
    step: '04',
    tag: 'SEARCH & AI CLARITY',
    title: 'TECHNICAL SEO & GEO',
    body: 'Every page ships with unique titles, canonical URLs, JSON-LD identity and work schemas, XML sitemaps, and structured facts so search engines and AI assistants understand the work.',
    points: ['JSON-LD @graph Schemas', 'XML Sitemap + Robots', 'llms.txt & Clear Facts'],
  },
];

const BuildCraftSection = () => {
  return (
    <section className="build-craft-section" id="how-i-build" aria-label="How Cyril Sham J builds websites">
      <div className="container build-craft-container">
        <header className="build-craft-header">
          <p className="technical-text build-craft-eyebrow">ENGINEERING PLAYBOOK</p>
          <h2 className="build-craft-title">HOW I BUILD WEBSITES</h2>
          <p className="build-craft-intro">
            Cyril Sham J treats every website like network infrastructure: predictable layers, low-latency delivery, accessible semantics, and intentional motion from first byte to final frame.
          </p>
        </header>

        <div className="build-craft-grid">
          {buildPillars.map((pillar) => (
            <article
              key={pillar.step}
              className="build-craft-card"
              onMouseMove={handleCardTiltMove}
              onMouseLeave={handleCardTiltLeave}
            >
              <div className="build-craft-card-top">
                <span className="technical-text build-craft-step">{pillar.step}</span>
                <span className="technical-text build-craft-tag">{pillar.tag}</span>
              </div>
              <h3 className="build-craft-card-title">{pillar.title}</h3>
              <p className="build-craft-card-body">{pillar.body}</p>
              <ul className="build-craft-points">
                {pillar.points.map((pt) => (
                  <li key={pt} className="technical-text build-craft-point">{pt}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="build-craft-footer">
          <Link to="/writing/building-connected-web-systems" className="technical-text build-craft-link" data-cursor="LINK">
            READ FULL ARCHITECTURE NOTES →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BuildCraftSection;
