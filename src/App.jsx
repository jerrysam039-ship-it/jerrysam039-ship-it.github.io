import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CustomCursor from './components/ui/CustomCursor';
import ScrollProgress from './components/ui/ScrollProgress';
import Home from './pages/Home';

const GlobalCanvas = lazy(() => import('./components/canvas/GlobalCanvas'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const ExperimentDetail = lazy(() => import('./pages/ExperimentDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

gsap.registerPlugin(ScrollTrigger);

const ScrollManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
};

const AnimatedRoutes = ({ introFinished, setIntroFinished }) => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-transition-wrapper">
      <Suspense fallback={<div className="container" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}><span className="technical-text">LOADING SCENE...</span></div>}>
        <Routes location={location}>
          <Route path="/" element={<Home introFinished={introFinished} setIntroFinished={setIntroFinished} />} />
          <Route path="/contact" element={<Home introFinished={introFinished} setIntroFinished={setIntroFinished} />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
          <Route path="/lab/:slug" element={<ExperimentDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
};

function App() {
  // If landing on a deep link, skip intro
  const [introFinished, setIntroFinished] = useState(
    window.location.pathname !== '/'
  );

  return (
    <HelmetProvider>
      <Router>
        <ScrollManager />
        <ScrollProgress />
        <CustomCursor />
        <div className="ambient-glow" aria-hidden="true" />
        <div className="light-leak" aria-hidden="true" />
        <div className="film-grain" aria-hidden="true" />

        {/* The Global WebGL Scene (lazy-loaded for faster LCP/INP) */}
        <Suspense fallback={null}>
          <GlobalCanvas />
        </Suspense>

        {/* HTML Content Overlay */}
        <div className="app-content">
          <AnimatedRoutes introFinished={introFinished} setIntroFinished={setIntroFinished} />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
