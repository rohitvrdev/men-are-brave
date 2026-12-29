import React, { useState } from 'react';
import { TRACKS } from '../data/memories';
import { FloatingMotes, StarField } from './Atmosphere';
import { IconClose, IconHeart, IconPlay } from './Icons';
import './MoodScreen.css';

export function MoodScreen({ player, onComplete, allowClose = false, onClose }) {
  const [confirmingId, setConfirmingId] = useState(null);

  const handleChoose = async (track) => {
    if (confirmingId) return;
    setConfirmingId(track.id);
    // Start playback directly inside the user-gesture handler to satisfy browser autoplay rules
    player.selectAndPlay(track.id);
    window.setTimeout(() => {
      onComplete(track.id);
      setConfirmingId(null);
    }, 820);
  };

  return (
    <div className={`mood-screen ${confirmingId ? 'is-leaving' : ''}`} role="dialog" aria-modal="true" aria-label="Choose your mood">
      <StarField count={42} />
      <FloatingMotes count={18} tone="gold" />
      <div className="mood-screen__glow" aria-hidden="true" />

      {allowClose && onClose && (
        <button type="button" className="mood-screen__close" onClick={onClose} aria-label="Return to memory book">
          <IconClose size={20} />
        </button>
      )}

      <div className="mood-screen__inner">
        <div className="mood-screen__eyebrow">
          <span>Men Are Brave</span>
          <span className="mood-screen__dot" aria-hidden="true">·</span>
          <span>For Lechuu</span>
        </div>

        <h1 className="mood-screen__heading">
          Before we begin... choose a little mood. <span className="mood-screen__heart">♡</span>
        </h1>

        <p className="mood-screen__sub">
          Every memory has a feeling. Which one should we start with?
        </p>

        <div className="mood-grid">
          {TRACKS.map((track) => {
            const isSelected = confirmingId === track.id;
            const isDimmed = confirmingId && confirmingId !== track.id;
            const isCurrent = !confirmingId && player.selectedId === track.id;

            return (
              <article
                key={track.id}
                className={`mood-card ${isSelected ? 'is-selected' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                style={{ '--card-accent': track.accent, '--card-tint': track.tint }}
              >
                <div className="mood-card__top">
                  <div className={`mood-disc ${isSelected ? 'is-spinning' : ''}`} aria-hidden="true">
                    <span className="mood-disc__ring" />
                    <span className="mood-disc__core">
                      <IconPlay size={14} />
                    </span>
                  </div>
                  <div className="mood-card__badge">
                    {isSelected ? 'Setting the mood' : isCurrent ? 'Current mood' : track.durationLabel}
                  </div>
                </div>

                <div className="mood-card__titles">
                  <h2 className="mood-card__title">{track.title}</h2>
                  {track.subtitle && <span className="mood-card__movie">{track.subtitle}</span>}
                </div>

                <p className="mood-card__mood">{track.mood}</p>
                <p className="mood-card__desc">{track.description}</p>

                <button
                  type="button"
                  className="mood-card__btn"
                  onClick={() => handleChoose(track)}
                  disabled={Boolean(confirmingId)}
                >
                  {isSelected ? (
                    <>
                      <IconHeart size={15} filled />
                      <span>Starting {track.title}...</span>
                    </>
                  ) : (
                    <span>Let&apos;s feel this ♡</span>
                  )}
                </button>
              </article>
            );
          })}
        </div>

        <p className="mood-screen__note">
          You can pause, mute, or switch the song anytime while reading.
        </p>
      </div>
    </div>
  );
}
