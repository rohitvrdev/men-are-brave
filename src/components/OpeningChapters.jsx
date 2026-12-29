import React from 'react';
import { BIRKENSTOCK_PHOTO } from '../data/memories';
import { FloatingMotes, StarField } from './Atmosphere';
import { IconExpand } from './Icons';
import { Reveal } from './Reveal';
import './OpeningChapters.css';

export function OpeningHero({ entered = true }) {
  const scrollToLetter = () => {
    const el = document.getElementById('letter');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="opening" className="section hero-section dark-surface">
      <StarField count={34} />
      <FloatingMotes count={14} tone="gold" />
      <div className="hero-section__halo" aria-hidden="true" />

      <div className="container-narrow hero-section__inner">
        <div className={`hero-section__seq ${entered ? 'is-entered' : ''}`}>
          <span className="hero-section__tag">A personal memory book</span>
          <h1 className="heading-xl hero-section__title">
            Hey, Lechuu... <span className="hero-section__heart">♡</span>
          </h1>
          <p className="hero-section__line">
            There&apos;s something I&apos;ve been wanting to show you.
          </p>
          <p className="hero-section__sub">
            So, take a little time, scroll slowly and enjoy this.
          </p>
          <div className="hero-section__cta">
            <button type="button" className="btn-soft btn-gold" onClick={scrollToLetter}>
              Let&apos;s begin ♡
            </button>
          </div>
        </div>
      </div>

      <div className="hero-section__scroll" aria-hidden="true">
        <span className="hero-section__scroll-line" />
      </div>
    </section>
  );
}

export function LetterSection() {
  return (
    <section id="letter" className="section paper-surface letter-section">
      <FloatingMotes count={9} tone="paper" />
      <div className="container-narrow">
        <Reveal>
          <span className="chapter-label letter-label">Chapter 02 · A Letter</span>
        </Reveal>

        <Reveal delay={120} variant="scale">
          <article className="letter-sheet">
            <span className="washi-tape letter-sheet__tape" aria-hidden="true" />

            <div className="letter-sheet__head">
              <span className="letter-sheet__salutation">Dear Lechuu,</span>
              <span className="letter-sheet__stamp">kept safely</span>
            </div>

            <div className="letter-sheet__body">
              <Reveal delay={180}>
                <p>
                  I don&apos;t really know where to begin, but I wanted to make something special
                  for you.
                </p>
              </Reveal>

              <Reveal delay={250}>
                <p>
                  Sometimes, there are people who make ordinary days feel a little more special
                  without even trying.
                </p>
              </Reveal>

              <Reveal delay={320}>
                <p>
                  And somehow, you&apos;ve become one of those people in my life.
                </p>
              </Reveal>

              <Reveal delay={390}>
                <p className="letter-sheet__emphasis">
                  You have a special place in my life, Lechuu.
                </p>
              </Reveal>

              <Reveal delay={450}>
                <p>And I hope you never forget that.</p>
              </Reveal>

              <Reveal delay={510}>
                <p>
                  This little website is my way of collecting some of those moments and giving them
                  a place where we can revisit them.
                </p>
              </Reveal>
            </div>

            <div className="letter-sheet__foot">
              <span className="hand-accent">— Rohit</span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export function Sept29Section() {
  return (
    <section id="sept-29" className="section dark-surface sept-section">
      <StarField count={20} />
      <div className="sept-section__glow" aria-hidden="true" />

      <div className="container-narrow sept-section__inner">
        <Reveal>
          <span className="chapter-label sept-label">Chapter 03 · Our First Meeting</span>
        </Reveal>

        <Reveal delay={120}>
          <div className="sept-marker" aria-hidden="true">
            <span className="sept-marker__line" />
            <span className="sept-marker__dot" />
            <span className="sept-marker__line" />
          </div>
        </Reveal>

        <Reveal delay={190} variant="scale">
          <div className="sept-date-pill">29.09.2026</div>
        </Reveal>

        <Reveal delay={260}>
          <h2 className="heading-xl sept-heading">September 29 2026.</h2>
        </Reveal>

        <div className="sept-copy">
          <Reveal delay={340}>
            <p>Some dates become special without us even realising it.</p>
          </Reveal>
          <Reveal delay={420}>
            <p className="sept-copy__date">September 29, 2026.</p>
          </Reveal>
          <Reveal delay={500}>
            <p>A day that holds a huge place of its own.</p>
          </Reveal>
          <Reveal delay={580}>
            <p>
              I didn&apos;t know that this date would become the beginning of so many memories.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function BirkenstockSection({ onOpenLightbox }) {
  const openPhoto = () => {
    onOpenLightbox(
      [
        {
          src: BIRKENSTOCK_PHOTO.src,
          alt: BIRKENSTOCK_PHOTO.alt,
          label: 'The Origin Story',
          caption: 'My Birkenstock — the most unexpected plot twist.',
        },
      ],
      0
    );
  };

  return (
    <section id="birkenstock" className="section beige-surface birk-section">
      <div className="container birk-grid">
        <Reveal variant="scale" className="birk-media-wrap">
          <figure className="birk-polaroid">
            <span className="washi-tape birk-tape-left" aria-hidden="true" />
            <span className="washi-tape birk-tape-right" aria-hidden="true" />

            <button
              type="button"
              className="birk-photo-btn"
              onClick={openPhoto}
              aria-label="Open Birkenstock photograph in full screen"
            >
              <img
                src={BIRKENSTOCK_PHOTO.src}
                alt={BIRKENSTOCK_PHOTO.alt}
                width={BIRKENSTOCK_PHOTO.width}
                height={BIRKENSTOCK_PHOTO.height}
                loading="lazy"
              />
              <span className="photo-expand-hint">
                <IconExpand size={14} />
                <span>Tap to view</span>
              </span>
            </button>

            <figcaption className="birk-caption">
              <span className="hand-accent">{BIRKENSTOCK_PHOTO.caption}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="birk-text">
          <Reveal>
            <span className="chapter-label birk-label">Chapter 04 · Origin Story</span>
          </Reveal>

          <Reveal delay={120}>
            <h2 className="heading-lg birk-heading">
              Well... it all started with this.
            </h2>
          </Reveal>

          <Reveal delay={240}>
            <p className="body-lead birk-body">
              Little did I know that something as random as my Birkenstock would become the reason
              our conversations started.
            </p>
          </Reveal>

          <Reveal delay={340}>
            <div className="birk-sticker">
              <span className="birk-sticker__title">Plot twist status</span>
              <span className="birk-sticker__note hand-accent">
                10/10 best accidental conversation starter.
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
