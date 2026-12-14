import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <main className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', gap: '1.5rem', position: 'relative', zIndex: 10 }}>
      <Helmet>
        <html lang="en" />
        <title>404 — Page Not Found | Cyril Sham J</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <p className="technical-text">ERROR 404 // NODE NOT FOUND</p>
      <h1 className="display-text">LOST IN THE NETWORK</h1>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: '48ch' }}>
        The route you requested does not exist on cyrilsham.me. Return to the main system to explore projects, experiments, and contact channels.
      </p>
      <Link to="/" className="btn-primary" data-cursor="LINK">
        <span className="btn-text">RETURN TO HOME</span>
        <span className="btn-bg" />
      </Link>
    </main>
  );
};

export default NotFound;
