import React, { useEffect, useState } from 'react';
import { CHAPTERS } from '../data/memories';
import { IconArrowUp, IconClose, IconMenu } from './Icons';
import './Navigation.css';

export function Navigation({ onOpenMoodPicker }) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
      setShowTop(scrollTop > 540);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!elements.length || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target?.id) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-28% 0px -68% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    document.body.classList.add('has-modal');
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('has-modal');
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const jumpTo = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeChapter = CHAPTERS.find((c) => c.id === activeId) || CHAPTERS[0];

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress__bar" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className="floating-nav">
        <button
          type="button"
          className="floating-nav__chapter"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open chapters menu"
        >
          <span className="floating-nav__num">{activeChapter.numeral}</span>
          <span className="floating-nav__label">{activeChapter.label}</span>
          <IconMenu size={16} />
        </button>
      </header>

      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <IconArrowUp size={17} />
      </button>

      {drawerOpen && (
        <div className="chapter-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <nav
            className="chapter-drawer"
            aria-label="Memory book chapters"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="chapter-drawer__head">
              <div>
                <span className="chapter-drawer__eyebrow">Men Are Brave</span>
                <h2 className="chapter-drawer__title">Chapters</h2>
              </div>
              <button
                type="button"
                className="chapter-drawer__close"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close chapters menu"
              >
                <IconClose size={19} />
              </button>
            </div>

            <ol className="chapter-drawer__list">
              {CHAPTERS.map((chapter) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    className={`chapter-drawer__item ${activeId === chapter.id ? 'is-active' : ''}`}
                    onClick={() => jumpTo(chapter.id)}
                  >
                    <span className="chapter-drawer__num">{chapter.numeral}</span>
                    <span className="chapter-drawer__name">{chapter.label}</span>
                  </button>
                </li>
              ))}
            </ol>

            <div className="chapter-drawer__foot">
              <button
                type="button"
                className="chapter-drawer__mood-btn"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenMoodPicker();
                }}
              >
                Revisit song mood screen
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
