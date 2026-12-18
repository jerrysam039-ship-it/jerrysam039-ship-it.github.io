import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import JsonLd from '../components/seo/JsonLd';
import { faqItems } from '../data/faq';
import { projects } from '../data/projects';

const AboutPage = () => {
  const canonicalUrl = 'https://cyrilsham.me/about';
  const pageTitle = 'About Cyril Sham J — Developer & Network Engineer';
  const pageDesc =
    'Learn about Cyril Sham J, final-year B.Sc. Computer Science student at Loyola College of Arts and Science, Mettala, building web & network systems.';

  const primaryProjects = projects.filter((p) => p.weight === 'PRIMARY');

  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateModified: '2026-12-19T01:25:00+05:30',
    mainEntity: { '@id': 'https://cyrilsham.me/#person' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cyrilsham.me/' },
      { '@type': 'ListItem', position: 2, name: 'About Cyril Sham J', item: canonicalUrl },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <main className="container" style={{ paddingTop: '7rem', paddingBottom: '6rem', position: 'relative', zIndex: 10, maxWidth: '960px' }}>
      <Helmet>
        <html lang="en" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content="https://cyrilsham.me/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content="https://cyrilsham.me/og-image.png" />
      </Helmet>
      <JsonLd data={profileSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <nav aria-label="Breadcrumb" className="technical-text" style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}>
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>About Cyril Sham J</span>
      </nav>

      <header style={{ marginBottom: '3rem' }}>
        <p className="technical-text" style={{ marginBottom: '0.75rem' }}>PROFILE // LAST UPDATED DECEMBER 14, 2026</p>
        <h1 className="display-text" style={{ marginBottom: '1.5rem' }}>ABOUT CYRIL SHAM J</h1>
        <p style={{ fontSize: '1.15rem', lineHeight: 1.75, color: 'var(--color-text-primary)' }}>
          Cyril Sham J is a final-year B.Sc. Computer Science student at Loyola College of Arts and Science, Mettala, Tamil Nadu, India, working as a Creative Developer, Frontend Engineer, and Network Engineer.
        </p>
      </header>

      <section style={{ display: 'grid', gap: '1.5rem', marginBottom: '3.5rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
        <h2>Background and Engineering Philosophy</h2>
        <p>
          Cyril Sham J builds digital products the same way a network engineer builds infrastructure: with precision, clear layering, and an understanding of how every component connects to the next. Rather than treating visual design and systems architecture as separate steps, he designs web interfaces whose motion, typography, and data flow reflect the underlying system.
        </p>
        <p>
          At Loyola College of Arts and Science, Mettala, Cyril Sham J leads digital operations for the Loyola Media Team and architected Loyola Media Hub, turning campus event coverage into a permanent digital archive. Alongside academic study in computer science and network engineering—covering TCP/IP, routing, switching, VLANs, subnetting, and topology design—he builds production websites using React, JavaScript, Vite, Three.js, WebGL, GSAP ScrollTrigger, and Lenis.
        </p>
      </section>

      <section style={{ marginBottom: '3.5rem' }}>
        <h2 style={{ marginBottom: '1.25rem' }}>Production Work by Cyril Sham J</h2>
        <ul style={{ listStyle: 'none', display: 'grid', gap: '1rem' }}>
          {primaryProjects.map((p) => (
            <li key={p.id} style={{ border: '1px solid var(--color-border)', borderRadius: '6px', padding: '1.25rem', background: 'rgba(10,10,12,0.7)' }}>
              <Link to={`/project/${p.slug}`} style={{ fontWeight: 600, fontSize: '1.1rem' }}>
                {p.title} — {p.category}
              </Link>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>{p.shortDescription}</p>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: '3.5rem' }}>
        <h2 style={{ marginBottom: '1.25rem' }}>Frequently Asked Questions About Cyril Sham J</h2>
        <div style={{ display: 'grid', gap: '1.25rem' }}>
          {faqItems.map((item) => (
            <article key={item.question} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>{item.question}</h3>
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="technical-text" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
        <Link to="/">Home</Link>
        <Link to="/writing">Writing &amp; Articles</Link>
        <Link to="/contact">Contact Cyril Sham J</Link>
        <a href="https://www.linkedin.com/in/cyril-sham-0892b03a4/" target="_blank" rel="me noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/jerrysam039-ship-it" target="_blank" rel="me noopener noreferrer">GitHub</a>
        <a href="https://www.instagram.com/__sxm._.zip__/" target="_blank" rel="me noopener noreferrer">Instagram</a>
        <span>© {Math.max(2027, new Date().getFullYear())} Cyril Sham J</span>
      </footer>
    </main>
  );
};

export default AboutPage;
