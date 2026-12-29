import React, { useState } from 'react';
import {
  BRAVE_STATES,
  HIDDEN_SLIPS,
  REMINDER_CARDS,
  SMILE_ENVELOPES,
  STAR_WHISPERS,
  TIMELINE_ITEMS,
} from '../data/memories';
import { FloatingMotes, StarField } from './Atmosphere';
import { IconHeart, IconSparkle, IconStar } from './Icons';
import { Reveal } from './Reveal';
import './InteractiveChapters.css';

export function RemindersSection() {
  const [openIds, setOpenIds] = useState({});

  const toggle = (id) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="reminders" className="section beige-surface reminders-section">
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label reminders-label">Chapter 09 · Little Reminders</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg reminders-heading">Things that remind me of you.</h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lead reminders-intro">
              Tap any card to peek underneath.
            </p>
          </Reveal>
        </div>

        <div className="reminders-grid">
          {REMINDER_CARDS.map((card, idx) => {
            const isOpen = Boolean(openIds[card.id]);
            return (
              <Reveal key={card.id} delay={80 + idx * 75} variant="scale">
                <button
                  type="button"
                  className={`reminder-card ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggle(card.id)}
                  aria-expanded={isOpen}
                >
                  <span className="reminder-card__tag">{card.tag}</span>
                  <h3 className="reminder-card__title">{card.heading}</h3>

                  <div className="reminder-card__drawer">
                    <p className="reminder-card__reveal">{card.reveal}</p>
                  </div>

                  <span className="reminder-card__hint hand-accent">
                    {isOpen ? 'tap to tuck away' : 'tap to reveal'}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SmileNotesSection() {
  const [opened, setOpened] = useState({});

  const toggleEnvelope = (id) => {
    setOpened((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="smile-notes" className="section paper-surface smile-section">
      <FloatingMotes count={10} tone="rose" />
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label smile-label">Chapter 10 · Sealed Notes</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg smile-heading">
              Open whenever you need a smile. <span className="smile-heart">♡</span>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lead smile-intro">
              Five small sealed envelopes. Break any seal whenever you want a gentle reminder.
            </p>
          </Reveal>
        </div>

        <div className="envelopes-grid">
          {SMILE_ENVELOPES.map((env, idx) => {
            const isOpen = Boolean(opened[env.id]);
            return (
              <Reveal key={env.id} delay={70 + idx * 80} variant="scale">
                <button
                  type="button"
                  className={`envelope ${isOpen ? 'is-open' : ''}`}
                  onClick={() => toggleEnvelope(env.id)}
                  aria-expanded={isOpen}
                >
                  <div className="envelope__frame">
                    <div className="envelope__back" aria-hidden="true" />
                    <div className="envelope__letter">
                      <span className="envelope__letter-label">{env.label}</span>
                      <p className="envelope__letter-msg">{env.message}</p>
                    </div>
                    <div className="envelope__front" aria-hidden="true" />
                    <div className="envelope__flap" aria-hidden="true" />
                    <span className="envelope__seal" aria-hidden="true">
                      <IconHeart size={13} filled />
                    </span>
                  </div>
                  <div className="envelope__meta">
                    <span className="envelope__name">{env.label}</span>
                    <span className="envelope__stamp">
                      {isOpen ? 'Tap to fold back' : env.stamp}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TimelineSection() {
  return (
    <section id="timeline" className="section dark-surface timeline-section">
      <StarField count={18} />
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label timeline-label">Chapter 11 · Timeline</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg timeline-heading">How the little moments lined up.</h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lead timeline-intro">
              Only the memories themselves — no made-up dates, just the story as it unfolded.
            </p>
          </Reveal>
        </div>

        <ol className="timeline">
          {TIMELINE_ITEMS.map((item, idx) => (
            <Reveal
              as="li"
              key={item.id}
              delay={90 + idx * 90}
              className={`timeline-item ${idx % 2 === 0 ? 'is-left' : 'is-right'}`}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <span className="timeline-date">{item.date}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-note">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SurprisesSection() {
  const [secretOpen, setSecretOpen] = useState(false);
  const [openSlips, setOpenSlips] = useState({});
  const [revealPercent, setRevealPercent] = useState(0);
  const [whisperIndex, setWhisperIndex] = useState(-1);
  const [sparks, setSparks] = useState([]);
  const [braveIdx, setBraveIdx] = useState(0);

  const toggleSlip = (id) => {
    setOpenSlips((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const triggerStar = () => {
    setWhisperIndex((prev) => (prev + 1) % STAR_WHISPERS.length);
    const burst = Array.from({ length: 7 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      sx: `${(i - 3) * 24 + (i % 2 === 0 ? -6 : 6)}px`,
      sy: `${-58 - (i % 3) * 24}px`,
      kind: i % 2 === 0 ? 'star' : 'heart',
    }));
    setSparks(burst);
    window.setTimeout(() => setSparks([]), 1050);
  };

  const cycleBrave = () => {
    setBraveIdx((prev) => (prev + 1) % BRAVE_STATES.length);
  };

  const braveState = BRAVE_STATES[braveIdx];
  const blurAmount = Math.max(0, 10 - revealPercent / 10);

  return (
    <section id="surprises" className="section beige-surface surprises-section">
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label surprises-label">Chapter 12 · Little Surprises</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg surprises-heading">A few little surprises.</h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lead surprises-intro">
              Go on, tap around — there are small things tucked into the corners here.
            </p>
          </Reveal>
        </div>

        <div className="surprises-grid">
          {/* 1. Clickable secret envelope */}
          <Reveal delay={60} variant="scale">
            <div className="surprise-box">
              <span className="surprise-box__tag">Secret Envelope</span>
              <button
                type="button"
                className={`mini-env ${secretOpen ? 'is-open' : ''}`}
                onClick={() => setSecretOpen((v) => !v)}
                aria-expanded={secretOpen}
              >
                <span className="mini-env__flap" aria-hidden="true" />
                <span className="mini-env__seal" aria-hidden="true">♡</span>
                <div className="mini-env__content">
                  {secretOpen ? (
                    <p className="hand-accent mini-env__msg">
                      P.S. You are genuinely one of the nicest parts of my days.
                    </p>
                  ) : (
                    <span className="mini-env__prompt">Tap to break the seal</span>
                  )}
                </div>
              </button>
            </div>
          </Reveal>

          {/* 2. Hidden little notes */}
          <Reveal delay={140} variant="scale">
            <div className="surprise-box">
              <span className="surprise-box__tag">Hidden Little Notes</span>
              <div className="slips-stack">
                {HIDDEN_SLIPS.map((slip) => {
                  const open = Boolean(openSlips[slip.id]);
                  return (
                    <button
                      key={slip.id}
                      type="button"
                      className={`slip ${open ? 'is-open' : ''}`}
                      onClick={() => toggleSlip(slip.id)}
                      aria-expanded={open}
                    >
                      <span className="slip__tab">{slip.tab}</span>
                      <span className="slip__body">
                        {open ? slip.text : 'Tap to unfold...'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* 3. Fogged revealable message */}
          <Reveal delay={200} variant="scale">
            <div className="surprise-box">
              <span className="surprise-box__tag">Fogged Glass Note</span>
              <div className="fog-card">
                <p
                  className="fog-card__message"
                  style={{
                    filter: `blur(${blurAmount.toFixed(1)}px)`,
                    opacity: 0.28 + (revealPercent / 100) * 0.72,
                  }}
                >
                  You make even quiet days feel worth remembering.
                </p>
              </div>
              <label className="fog-slider-label">
                <span>Slide to clear the glass ({revealPercent}%)</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={revealPercent}
                  onChange={(e) => setRevealPercent(Number(e.target.value))}
                  className="fog-slider"
                />
              </label>
            </div>
          </Reveal>

          {/* 4. Wishing star charm */}
          <Reveal delay={260} variant="scale">
            <div className="surprise-box surprise-box--center">
              <span className="surprise-box__tag">Little Wishing Star</span>
              <div className="star-charm-wrap">
                <button
                  type="button"
                  className="star-charm"
                  onClick={triggerStar}
                  aria-label="Tap the wishing star for a little note"
                >
                  <IconStar size={28} filled />
                  <span className="star-charm__sparkles" aria-hidden="true">
                    {sparks.map((s) => (
                      <span
                        key={s.id}
                        className="spark-piece"
                        style={{ '--sx': s.sx, '--sy': s.sy }}
                      >
                        {s.kind === 'star' ? (
                          <IconSparkle size={12} />
                        ) : (
                          <IconHeart size={11} filled />
                        )}
                      </span>
                    ))}
                  </span>
                </button>
              </div>
              <p className="hand-accent star-whisper">
                {whisperIndex >= 0
                  ? STAR_WHISPERS[whisperIndex]
                  : 'Tap the star a few times.'}
              </p>
            </div>
          </Reveal>

          {/* 5. Playful Brave Meter */}
          <Reveal delay={320} variant="scale" className="surprise-wide">
            <div className="surprise-box surprise-box--brave">
              <div>
                <span className="surprise-box__tag">Playful Check</span>
                <h3 className="brave-heading">How brave is Rohit while making this?</h3>
                <p className="brave-detail">
                  <strong className="brave-level">{braveState.level}:</strong>{' '}
                  {braveState.label} — <em>{braveState.detail}</em>
                </p>
              </div>
              <div className="brave-right">
                <div className="brave-meter" aria-hidden="true">
                  {BRAVE_STATES.map((st, idx) => (
                    <span
                      key={st.level}
                      className={`brave-meter__step ${idx <= braveIdx ? 'is-lit' : ''}`}
                    />
                  ))}
                </div>
                <button type="button" className="brave-btn" onClick={cycleBrave}>
                  Check again
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
