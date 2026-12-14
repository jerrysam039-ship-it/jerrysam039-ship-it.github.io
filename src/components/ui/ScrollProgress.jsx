import React, { useEffect, useRef } from 'react';
import './ScrollProgress.css';

const ScrollProgress = () => {
  const barRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      if (labelRef.current) {
        labelRef.current.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={barRef} />
      </div>
      <div className="scroll-progress-badge technical-text" ref={labelRef} aria-hidden="true">
        00%
      </div>
    </>
  );
};

export default ScrollProgress;
