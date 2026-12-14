import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './SiteNav.css';

const navLinks = [
  { to: '/', label: 'HOME' },
  { to: '/about', label: 'ABOUT' },
  { to: '/writing', label: 'WRITING' },
  { to: '/contact', label: 'CONTACT' },
];

const SiteNav = () => {
  const { pathname } = useLocation();

  return (
    <header className="site-nav-header">
      <div className="container site-nav-inner">
        <Link to="/" className="site-nav-brand technical-text" data-cursor="LINK">
          CYRIL SHAM J
        </Link>
        <nav className="site-nav-links" aria-label="Primary navigation">
          {navLinks.map((item) => {
            const isActive = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`site-nav-link technical-text ${isActive ? 'is-active' : ''}`}
                data-cursor="LINK"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default SiteNav;
