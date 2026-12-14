import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { articles } from '../data/writing';
import NotFound from './NotFound';

const ArticlePage = () => {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) return <NotFound />;

  const canonicalUrl = `https://cyrilsham.me/writing/${article.slug}`;
  const pageTitle = `${article.title.slice(0, 42)}… | Cyril Sham J`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: canonicalUrl,
    image: 'https://cyrilsham.me/og-image.png',
    author: { '@id': 'https://cyrilsham.me/#person' },
    publisher: { '@id': 'https://cyrilsham.me/#person' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cyrilsham.me/' },
      { '@type': 'ListItem', position: 2, name: 'Writing', item: 'https://cyrilsham.me/writing' },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <main className="container" style={{ paddingTop: '7rem', paddingBottom: '6rem', position: 'relative', zIndex: 10, maxWidth: '820px' }}>
      <Helmet>
        <html lang="en" />
        <title>{pageTitle}</title>
        <meta name="description" content={article.description.slice(0, 158)} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description.slice(0, 158)} />
        <meta property="og:image" content="https://cyrilsham.me/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.description.slice(0, 158)} />
        <meta name="twitter:image" content="https://cyrilsham.me/og-image.png" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <nav aria-label="Breadcrumb" className="technical-text" style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/writing">Writing</Link>
        <span aria-hidden="true">/</span>
        <span>{article.title}</span>
      </nav>

      <article>
        <header style={{ marginBottom: '2.5rem' }}>
          <div className="technical-text" style={{ marginBottom: '0.75rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <span>{article.category}</span>
            <span>•</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span>•</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, marginBottom: '1rem' }}>
            {article.title}
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            {article.description}
          </p>
        </header>

        <div style={{ display: 'grid', gap: '2rem', lineHeight: 1.8, color: 'var(--color-text-muted)' }}>
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 style={{ color: 'var(--color-text-primary)', fontSize: '1.4rem', marginBottom: '0.75rem' }}>
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} style={{ marginBottom: '1rem' }}>{p}</p>
              ))}
            </section>
          ))}
        </div>

        <aside style={{ marginTop: '3rem', padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: '8px', background: 'rgba(10,10,12,0.7)' }}>
          <p className="technical-text" style={{ marginBottom: '0.5rem' }}>WRITTEN BY</p>
          <p style={{ fontWeight: 600, marginBottom: '0.4rem' }}>Cyril Sham J</p>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
            Final-year B.Sc. Computer Science student at Loyola College of Arts and Science, Mettala, India. Explore more on the{' '}
            <Link to="/about" style={{ textDecoration: 'underline' }}>About Cyril Sham J</Link> page or{' '}
            <Link to="/contact" style={{ textDecoration: 'underline' }}>connect directly</Link>.
          </p>
        </aside>
      </article>

      <footer className="technical-text" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem', marginTop: '3rem' }}>
        <Link to="/writing">← All Articles</Link>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <span>© {Math.max(2027, new Date().getFullYear())} Cyril Sham J</span>
      </footer>
    </main>
  );
};

export default ArticlePage;
