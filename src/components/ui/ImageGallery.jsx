import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ImageGallery.css';

gsap.registerPlugin(ScrollTrigger);

const ImageGallery = ({ media }) => {
  const containerRef = useRef(null);
  const touchStartX = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const validMedia = (media || []).filter((m) => Boolean(m.src));

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev === null || validMedia.length === 0 ? null : (prev - 1 + validMedia.length) % validMedia.length));
  }, [validMedia.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null || validMedia.length === 0 ? null : (prev + 1) % validMedia.length));
  }, [validMedia.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    if (!containerRef.current) return;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReducedMotion) return;

    let ctx = gsap.context(() => {
      const items = containerRef.current.querySelectorAll('.media-item');

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)', opacity: 0, y: 40 },
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [media]);

  if (!media || media.length === 0) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  const activeItem = lightboxIndex !== null ? validMedia[lightboxIndex] : null;

  return (
    <>
      <div className="image-gallery-container" ref={containerRef}>
        {media.map((item, index) => {
          const validIdx = validMedia.indexOf(item);
          return (
            <div key={index} className={`media-item ${item.type === 'hero' ? 'is-hero' : ''}`}>
              <div
                className={`media-visual ${item.src ? 'is-clickable' : ''}`}
                style={{ aspectRatio: item.aspectRatio || '16/9' }}
                onClick={() => item.src && validIdx !== -1 && setLightboxIndex(validIdx)}
                role={item.src ? 'button' : undefined}
                tabIndex={item.src ? 0 : undefined}
                aria-label={item.src ? `Open ${item.alt || item.title || 'image'} in lightbox` : undefined}
                onKeyDown={(e) => {
                  if (item.src && validIdx !== -1 && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    setLightboxIndex(validIdx);
                  }
                }}
              >
                {item.src ? (
                  <img
                    src={item.src}
                    srcSet={item.srcSet}
                    sizes={item.sizes}
                    width={item.width || 1600}
                    height={item.height || 900}
                    alt={item.alt || 'Cyril Sham J project showcase'}
                    className="media-image"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="media-placeholder">
                    <div className="placeholder-content">
                      <div className="placeholder-icon"></div>
                      <div className="placeholder-text technical-text">{item.caption || 'PROJECT MEDIA PENDING'}</div>
                      <div className="placeholder-sub technical-text">VISUAL DOCUMENTATION COMING SOON</div>
                    </div>
                  </div>
                )}
              </div>
              {(item.title || item.caption) && (
                <div className="media-meta">
                  {item.title && <h3 className="media-title technical-text">{item.title}</h3>}
                  {item.caption && item.src && <p className="media-caption">{item.caption}</p>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt || 'Image Lightbox'}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            className="lightbox-close technical-text"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            CLOSE [ESC]
          </button>

          {validMedia.length > 1 && (
            <button
              className="lightbox-nav lightbox-prev technical-text"
              onClick={(e) => { e.stopPropagation(); showPrev(); }}
              aria-label="Previous image"
            >
              ←
            </button>
          )}

          <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeItem.src}
              alt={activeItem.alt || 'Expanded project view'}
              className="lightbox-image"
            />
            <div className="lightbox-caption technical-text">
              <span>{activeItem.title || activeItem.caption || activeItem.alt}</span>
              <span>{lightboxIndex + 1} / {validMedia.length}</span>
            </div>
          </div>

          {validMedia.length > 1 && (
            <button
              className="lightbox-nav lightbox-next technical-text"
              onClick={(e) => { e.stopPropagation(); showNext(); }}
              aria-label="Next image"
            >
              →
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default ImageGallery;
