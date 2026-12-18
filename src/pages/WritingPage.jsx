import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import JsonLd from '../components/seo/JsonLd';
import { articles } from '../data/writing';

const WritingPage = () => {
  const canonicalUrl = 'https://cyrilsham.me/writing';
  const pageTitle = 'Writing & Notes | Cyril Sham J';
  const pageDesc =
    'Technical essays and notes by Cyril Sham J on frontend architecture, WebGL, GSAP motion systems, and network engineering.';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cyrilsham.me/' },
      { '@type': 'ListItem', position: 2, name: 'Writing', item: canonicalUrl },
    ],
  };

  return (
    <main className="container" style={{ paddingTop: '7rem', paddingBottom: '6rem', position: 'relative', zIndex: 10, maxWidth: '960px' }}>
      <Helmet>
        <html lang="en" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:image" content="https://cyrilsham.me/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content="https://cyrilsham.me/og-image.png" />
      </Helmet>
      <JsonLd data={breadcrumbSchema} />

      <nav aria-label="Breadcrumb" className="technical-text" style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem' }}>
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span>Writing</span>
      </nav>

      <header style={{ marginBottom: '3rem' }}>
        <p className="technical-text" style={{ marginBottom: '0.75rem' }}>ENGINEERING NOTES // CYRIL SHAM J</p>
        <h1 className="display-text" style={{ marginBottom: '1.25rem' }}>WRITING &amp; SYSTEMS NOTES</h1>
        <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.75, maxWidth: '64ch' }}>
          Articles by Cyril Sham J exploring how network engineering principles, Core Web Vitals, React architecture, WebGL, and GSAP motion come together to form resilient, connected digital products.
        </p>
      </header>

      <section style={{ display: 'grid', gap: '1.5rem', marginBottom: '4rem' }}>
        {articles.map((article) => (
          <article key={article.slug} style={{ border: '1px solid var(--color-border)', borderRadius: '8px', padding: '2rem', background: 'rgba(10,10,12,0.75)' }}>
            <div className="technical-text" style={{ marginBottom: '0.75rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span>{article.category}</span>
              <span>•</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span>•</span>
              <span>{article.readingTime}</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '0.75rem' }}>
              <Link to={`/writing/${article.slug}`}>{article.title}</Link>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              {article.description}
            </p>
            <Link to={`/writing/${article.slug}`} className="technical-text" style={{ color: 'var(--color-accent)' }}>
              READ ARTICLE →
            </Link>
          </article>
        ))}
      </section>

      <section style={{ marginBottom: '3.5rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
        <h2 style={{ color: 'var(--color-text-primary)', fontSize: '1.35rem', marginBottom: '0.75rem' }}>
          Core Topics Covered by Cyril Sham J
        </h2>
        <p style={{ marginBottom: '0.9rem' }}>
          Writing on cyrilsham.me focuses on practical lessons from building production web systems and studying computer science and network engineering at Loyola College of Arts and Science, Mettala, India. Every article connects architectural decisions—such as semantic HTML pre-rendering, structured data graphs, and bundle splitting—to measurable user experience and search visibility.
        </p>
        <p>
          Topics include React 19 and Vite static pre-rendering for GitHub Pages, GPU-friendly GSAP ScrollTrigger and Lenis smooth scrolling, Three.js and WebGL performance budgets, TCP/IP and routing mental models applied to frontend state, and Generative Engine Optimization (GEO) for AI search engines.
        </p>
      </section>

      <footer className="technical-text" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
        <Link to="/">Home</Link>
        <Link to="/about">About Cyril Sham J</Link>
        <Link to="/contact">Contact Cyril Sham J</Link>
        <span>© {Math.max(2027, new Date().getFullYear())} Cyril Sham J</span>
      </footer>
    </main>
  );
};

export default WritingPage;
