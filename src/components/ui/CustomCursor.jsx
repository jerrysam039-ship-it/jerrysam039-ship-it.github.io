import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);
  const [cursorState, setCursorState] = useState('DEFAULT'); // DEFAULT, LINK, PROJECT, IMAGE, NAVIGATION
  const [text, setText] = useState('');

  useEffect(() => {
    // Mobile check (prefers-reduced-motion or touch fine)
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchDevice || isReducedMotion) return;

    const cursorEl = cursorRef.current;
    const trailEl = trailRef.current;
    if (!cursorEl) return;

    // Center cursor initially by moving it off screen until first move
    gsap.set(cursorEl, { xPercent: -50, yPercent: -50, opacity: 0 });
    if (trailEl) gsap.set(trailEl, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.16, ease: 'power3.out' });
    const trailXTo = trailEl ? gsap.quickTo(trailEl, 'x', { duration: 0.42, ease: 'power3.out' }) : null;
    const trailYTo = trailEl ? gsap.quickTo(trailEl, 'y', { duration: 0.42, ease: 'power3.out' }) : null;

    let isFirstMove = true;
    let activeMagnetic = null;

    const onMouseMove = (e) => {
      if (isFirstMove) {
        gsap.to(cursorEl, { opacity: 1, duration: 0.3 });
        if (trailEl) gsap.to(trailEl, { opacity: 0.55, duration: 0.4 });
        isFirstMove = false;
      }

      if (activeMagnetic) {
        const rect = activeMagnetic.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        gsap.to(activeMagnetic, {
          x: relX * 0.22,
          y: relY * 0.22,
          duration: 0.35,
          ease: 'power2.out'
        });
        xTo(e.clientX - relX * 0.08);
        yTo(e.clientY - relY * 0.08);
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }
      if (trailXTo && trailYTo) {
        trailXTo(e.clientX);
        trailYTo(e.clientY);
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor]');
      const magneticTarget = e.target.closest('[data-magnetic], .btn-primary, .btn-secondary, .filter-btn');

      if (activeMagnetic && activeMagnetic !== magneticTarget) {
        gsap.to(activeMagnetic, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
        activeMagnetic = null;
      }
      if (magneticTarget) {
        activeMagnetic = magneticTarget;
      }

      if (!target) {
        setCursorState('DEFAULT');
        setText('');
        return;
      }
      
      const type = target.getAttribute('data-cursor') || 'LINK';
      setCursorState(type);
      
      if (type === 'PROJECT' || type === 'EXPLORE') setText('EXPLORE');
      else if (type === 'IMAGE' || type === 'VIEW') setText('VIEW');
      else if (type === 'NAVIGATION' || type === 'OPEN') setText('OPEN');
      else if (type === 'INSPECT') setText('INSPECT');
      else if (type === 'TRACE') setText('TRACE');
      else if (type === 'SCROLL') setText('SCROLL');
      else if (type === 'DISCOVER') setText('DISCOVER');
      else if (type === 'CONNECT') setText('CONNECT');
      else if (type === 'FOLLOW') setText('FOLLOW');
      else setText('');
    };

    const handleCustomCursor = (e) => {
      const type = e.detail;
      if (!type) {
        setCursorState('DEFAULT');
        setText('');
        return;
      }
      setCursorState(type);
      if (type === 'PROJECT' || type === 'EXPLORE') setText('EXPLORE');
      else if (type === 'IMAGE' || type === 'VIEW') setText('VIEW');
      else if (type === 'NAVIGATION' || type === 'OPEN') setText('OPEN');
      else if (type === 'INSPECT') setText('INSPECT');
      else if (type === 'TRACE') setText('TRACE');
      else if (type === 'SCROLL') setText('SCROLL');
      else if (type === 'DISCOVER') setText('DISCOVER');
      else if (type === 'CONNECT') setText('CONNECT');
      else if (type === 'FOLLOW') setText('FOLLOW');
      else setText('');
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('set-cursor', handleCustomCursor);

    return () => {
      if (activeMagnetic) {
        gsap.set(activeMagnetic, { x: 0, y: 0 });
      }
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('set-cursor', handleCustomCursor);
    };
  }, []);

  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouchDevice || isReducedMotion) return null;

  return (
    <>
      <div className="cursor-trail" ref={trailRef} aria-hidden="true" />
      <div className={`custom-cursor state-${cursorState.toLowerCase()}`} ref={cursorRef}>
        <div className="cursor-dot"></div>
        <div className="cursor-text">{text}</div>
      </div>
    </>
  );
};

export default CustomCursor;
