import React from 'react';
import { Helmet } from 'react-helmet-async';
import IntroSequence from '../components/ui/IntroSequence';
import Hero from '../components/ui/Hero';
import StatsMarquee from '../components/ui/StatsMarquee';
import About from '../components/ui/About';
import SkillsSection from '../components/ui/SkillsSection';
import BuildCraftSection from '../components/ui/BuildCraftSection';
import Philosophy from '../components/ui/Philosophy';
import Journey from '../components/ui/Journey';
import ProcessSection from '../components/ui/ProcessSection';
import ProjectUniverse from '../components/ui/ProjectUniverse';
import LoyolaMediaSection from '../components/ui/LoyolaMediaSection';
import NetworkSection from '../components/ui/NetworkSection';
import LabSection from '../components/ui/LabSection';
import FaqSection from '../components/ui/FaqSection';
import ContactSection from '../components/ui/ContactSection';
import { useLocation } from 'react-router-dom';

const Home = ({ introFinished, setIntroFinished }) => {
  const location = useLocation();
  const isContactRoute = location.pathname === '/contact';
  const pageTitle = isContactRoute
    ? 'Contact Cyril Sham J — Creative Developer & Engineer'
    : 'Cyril Sham J — Creative Developer & Network Engineer';
  const pageDescription = isContactRoute
    ? 'Connect with Cyril Sham J via email, WhatsApp, GitHub, or Instagram for web development, WebGL experiences, and network engineering collaborations.'
    : 'Portfolio of Cyril Sham J, final-year B.Sc. Computer Science student at Loyola College of Arts and Science, Mettala, building web & network systems.';
  const canonicalUrl = isContactRoute
    ? 'https://cyrilsham.me/contact'
    : 'https://cyrilsham.me/';

  React.useEffect(() => {
    if (isContactRoute && introFinished) {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [isContactRoute, introFinished]);

  return (
    <main className="page-home">
      <Helmet>
        <html lang="en" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content={isContactRoute ? 'website' : 'profile'} />
        {!isContactRoute && <meta property="profile:first_name" content="Cyril Sham" />}
        {!isContactRoute && <meta property="profile:last_name" content="J" />}
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content="https://cyrilsham.me/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="https://cyrilsham.me/og-image.png" />
        <meta name="theme-color" content="#030305" />
      </Helmet>
      
      {!introFinished && <IntroSequence onComplete={() => setIntroFinished(true)} />}
      
      <div className="home-content is-visible">
        <Hero />
        <StatsMarquee />
        <About />
        <SkillsSection />
        <BuildCraftSection />
        <Philosophy />
        <Journey />
        <ProcessSection />
        <ProjectUniverse />
        <LoyolaMediaSection />
        <NetworkSection />
        <LabSection />
        <FaqSection />
        <ContactSection />
      </div>
    </main>
  );
};
export default Home;
