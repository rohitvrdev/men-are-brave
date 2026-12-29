import React, { useEffect, useState } from 'react';
import { NEVER_FORGET_ITEMS, UNSPOKEN_NOTES } from '../data/memories';
import { useReveal } from '../hooks/useReveal';
import { FloatingMotes, StarField } from './Atmosphere';
import { Reveal } from './Reveal';
import './HeartChapters.css';

export function NeverForgetSection() {
  return (
    <section id="never-forget" className="section dark-surface nf-section">
      <div className="nf-glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label nf-label">Chapter 13 · Reminders</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg nf-heading">Things I hope you never forget.</h2>
          </Reveal>
        </div>

        <div className="nf-grid">
          {NEVER_FORGET_ITEMS.map((line, idx) => (
            <Reveal key={line} delay={90 + idx * 100} variant="scale">
              <div className={`nf-card ${idx === NEVER_FORGET_ITEMS.length - 1 ? 'nf-card--last' : ''}`}>
                <span className="nf-card__num">{String(idx + 1).padStart(2, '0')}</span>
                <p className="nf-card__text">{line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UnspokenSection() {
  return (
    <section id="unspoken" className="section paper-surface unspoken-section">
      <FloatingMotes count={10} tone="paper" />
      <div className="unspoken-lamp" aria-hidden="true" />

      <div className="container-narrow">
        <div className="unspoken-head">
          <Reveal>
            <span className="chapter-label unspoken-label">Chapter 14 · Unfiltered</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg unspoken-heading">
              Okay... there&apos;s something more. <span className="unspoken-heart">♡</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="unspoken-sub">Enikk parayaan ullath kurach und...</p>
          </Reveal>
        </div>

        <article className="unspoken-notes" aria-label="Personal handwritten notes from Rohit">
          {UNSPOKEN_NOTES.map((note, idx) => (
            <Reveal key={idx} delay={70} threshold={0.08} className="unspoken-note">
              <span className="unspoken-note__index" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="unspoken-note__text">{note}</p>
            </Reveal>
          ))}

          <Reveal delay={160} variant="scale" className="unspoken-finale">
            <span className="unspoken-finale__line" aria-hidden="true" />
            <div className="unspoken-finale__words">LOVE YOU</div>
            <span className="unspoken-finale__line" aria-hidden="true" />
          </Reveal>
        </article>
      </div>
    </section>
  );
}

export function NewYearWishSection() {
  const [sectionRef, visible] = useReveal({ threshold: 0.22 });
  const [is2027, setIs2027] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;
    const timer = window.setTimeout(() => setIs2027(true), 780);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const replayYear = () => {
    setIs2027(false);
    window.setTimeout(() => setIs2027(true), 420);
  };

  return (
    <section id="new-year" ref={sectionRef} className="section midnight-surface ny-section">
      <StarField count={54} />
      <FloatingMotes count={16} tone="gold" />
      <div className="ny-horizon" aria-hidden="true" />

      <div className="container-narrow ny-inner">
        <Reveal>
          <span className="chapter-label ny-label">Chapter 15 · Midnight</span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="heading-lg ny-heading">A Little New Year Wish</h2>
        </Reveal>

        <Reveal delay={180}>
          <p className="ny-opening">Before we step into 2027...</p>
        </Reveal>

        <button
          type="button"
          className={`year-dial ${is2027 ? 'is-2027' : ''}`}
          onClick={replayYear}
          title="Tap to replay the transition"
          aria-label="Year transition from 2026 to 2027"
        >
          <span className="year-dial__static">202</span>
          <span className="year-dial__wheel">
            <span className="year-dial__track">
              <span>6</span>
              <span>7</span>
            </span>
          </span>
        </button>

        <div className="ny-copy">
          <Reveal delay={220}>
            <p>Another year is waiting for us.</p>
          </Reveal>
          <Reveal delay={300}>
            <p>
              I don&apos;t know what this new year has planned, but I genuinely hope it brings you
              beautiful moments, endless reasons to smile, peace, happiness and everything your
              heart wishes for.
            </p>
          </Reveal>
          <Reveal delay={380}>
            <p>Thank you for being one of the beautiful parts of my year.</p>
          </Reveal>
          <Reveal delay={460}>
            <p>
              I hope the coming year gives us more little memories, more random conversations, more
              laughter and more moments worth remembering.
            </p>
          </Reveal>
          <Reveal delay={540}>
            <p className="ny-signoff">Happy New Year, Naiza! ♡</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function NewYearWithYouSection() {
  return (
    <section id="with-you" className="section midnight-surface wy-section">
      <StarField count={60} />
      <FloatingMotes count={14} tone="rose" />
      <div className="wy-aura" aria-hidden="true" />

      <div className="container-narrow wy-inner">
        <Reveal>
          <span className="chapter-label wy-label">Chapter 16 · A New Year, With You</span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="heading-lg wy-heading">One thing I wish for this New Year...</h2>
        </Reveal>

        <div className="wy-copy">
          <Reveal delay={180}>
            <p>As another year begins, there&apos;s something I want you to know.</p>
          </Reveal>
          <Reveal delay={260}>
            <p>
              I don&apos;t know what this new year has waiting for us. I don&apos;t know what all
              the days ahead will look like.
            </p>
          </Reveal>
          <Reveal delay={340}>
            <p>But one thing I know is that</p>
          </Reveal>

          <Reveal delay={480} variant="scale">
            <blockquote className="wy-centerpiece">
              I want to start this year with you.
            </blockquote>
          </Reveal>

          <Reveal delay={580}>
            <p>
              More conversations, more silly moments, more laughter, more memories, and hopefully
              many more reasons to smile together.
            </p>
          </Reveal>
          <Reveal delay={660}>
            <p>
              I don&apos;t need every day to be perfect. I just hope we get to share a few more
              beautiful moments along the way.
            </p>
          </Reveal>
          <Reveal delay={740}>
            <p className="wy-manglish">
              Adtha kollam ormich agatt thodiyaalooww hhehheee mindll theri parayaaykkmleee
            </p>
          </Reveal>
          <Reveal delay={820}>
            <p className="wy-signoff">Happy New Year, Lechuu. ♡</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FinalLetterSection() {
  return (
    <section id="final-letter" className="section paper-surface final-letter-section">
      <div className="container-narrow">
        <Reveal>
          <span className="chapter-label fl-label">Chapter 17 · Final Letter</span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="heading-lg fl-heading">One Last Thing...</h2>
        </Reveal>

        <Reveal delay={180} variant="scale">
          <article className="fl-sheet">
            <p className="fl-salutation">Lechuu,</p>

            <Reveal delay={100}>
              <p>
                Maybe this website isn&apos;t enough to tell you everything, but I hope it gives you
                a little idea of how much you mean to me.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p>
                I wanted to make something that could hold some of our memories, the little moments,
                the random conversations and all those things that I always cherish.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <p>
                I know I might not always express everything properly. Sometimes, there are so many
                things I want to say, but the words just don&apos;t come out the way I want them to.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <p>
                But I hope you understand at least a little of what I wanted to show you through
                this.
              </p>
            </Reveal>

            <Reveal delay={340}>
              <p className="fl-emphasis">
                You have a place in my heart that no one else could ever take.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <p>
                I hope you stay happy. I hope life gives you beautiful reasons to smile. And I hope
                you never forget how much you are appreciated.
              </p>
            </Reveal>

            <Reveal delay={460}>
              <p className="fl-promise">You will never be unloved by me.</p>
            </Reveal>

            <Reveal delay={520}>
              <p className="fl-close">Some things are better understood than explained. ♡</p>
            </Reveal>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export function GoodbyeSection({ onOpenMoodPicker }) {
  return (
    <footer id="goodbye" className="section goodbye-section">
      <StarField count={28} />
      <div className="goodbye-glow" aria-hidden="true" />

      <div className="container-narrow goodbye-inner">
        <Reveal>
          <p className="heading-xl goodbye-title">
            Love you, Lechuu. <span className="goodbye-heart">♡</span>
          </p>
        </Reveal>

        <Reveal delay={180}>
          <p className="goodbye-sub">Made with love, for my Lechuu.</p>
        </Reveal>

        <Reveal delay={320}>
          <p className="goodbye-line">End of the website. Not the memories.</p>
        </Reveal>

        <Reveal delay={460}>
          <p className="goodbye-sign hand-accent">Lovingly, Rohit</p>
        </Reveal>

        <Reveal delay={600}>
          <div className="brave-seal">MEN ARE BRAVE.</div>
        </Reveal>

        <Reveal delay={720}>
          <div className="goodbye-actions">
            <button
              type="button"
              className="goodbye-link"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to the beginning
            </button>
            <span className="goodbye-sep" aria-hidden="true">·</span>
            <button
              type="button"
              className="goodbye-link"
              onClick={onOpenMoodPicker}
            >
              Change song mood
            </button>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
