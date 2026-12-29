import React, { useEffect, useRef } from 'react';
import { IconChevronLeft, IconChevronRight, IconClose } from './Icons';
import './Lightbox.css';

export function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const isOpen = currentIndex !== null && items && items[currentIndex];
  const item = isOpen ? items[currentIndex] : null;
  const hasMultiple = items && items.length > 1;

  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.classList.add('has-modal');

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.classList.remove('has-modal');
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, hasMultiple, items, onClose, onNavigate]);

  if (!isOpen || !item) return null;

  const goPrev = () => onNavigate((currentIndex - 1 + items.length) % items.length);
  const goNext = () => onNavigate((currentIndex + 1) % items.length);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 48) {
      if (dx > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || item.alt || 'Memory viewer'}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="lightbox__topbar" onClick={(e) => e.stopPropagation()}>
        <span className="lightbox__counter">
          {hasMultiple ? `${currentIndex + 1} / ${items.length}` : item.label || 'Memory'}
        </span>
        <button type="button" className="lightbox__icon-btn" onClick={onClose} aria-label="Close viewer">
          <IconClose size={20} />
        </button>
      </div>

      {hasMultiple && (
        <>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous memory"
          >
            <IconChevronLeft size={24} />
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next memory"
          >
            <IconChevronRight size={24} />
          </button>
        </>
      )}

      <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
        {item.type === 'video' ? (
          <video
            key={item.src}
            className="lightbox__media"
            src={item.src}
            controls
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            key={item.src}
            className="lightbox__media"
            src={item.src}
            alt={item.alt || item.caption || 'Memory'}
          />
        )}
        {(item.label || item.caption) && (
          <div className="lightbox__caption">
            {item.label && <span className="lightbox__caption-tag">{item.label}</span>}
            {item.caption && <p>{item.caption}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
