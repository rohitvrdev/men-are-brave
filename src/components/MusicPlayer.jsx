import React from 'react';
import { TRACKS } from '../data/memories';
import { IconClose, IconMute, IconPause, IconPlay, IconSwitch, IconVolume } from './Icons';
import './MusicPlayer.css';

export function MusicPlayer({ player }) {
  const {
    currentTrack,
    isPlaying,
    isMuted,
    isSwitching,
    audioError,
    togglePlay,
    toggleMute,
    selectAndPlay,
    clearError,
  } = player;

  if (!currentTrack) return null;

  const otherTrack = TRACKS.find((t) => t.id !== currentTrack.id);

  return (
    <div className="music-dock" role="region" aria-label="Music controls">
      {audioError && (
        <div className="music-dock__toast" role="status">
          <span>{audioError}</span>
          <button type="button" onClick={clearError} aria-label="Dismiss audio message">
            <IconClose size={13} />
          </button>
        </div>
      )}

      <div className="music-dock__pill">
        <div className={`music-eq ${isPlaying && !isMuted ? 'is-active' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="music-dock__meta">
          <span className="music-dock__title">{currentTrack.title}</span>
          <span className="music-dock__state">
            {isSwitching ? 'Switching...' : isMuted ? 'Muted' : isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>

        <div className="music-dock__actions">
          <button
            type="button"
            className="music-dock__btn music-dock__btn--primary"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
          >
            {isPlaying ? <IconPause size={15} /> : <IconPlay size={15} />}
          </button>

          <button
            type="button"
            className="music-dock__btn"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute song' : 'Mute song'}
          >
            {isMuted ? <IconMute size={15} /> : <IconVolume size={15} />}
          </button>

          {otherTrack && (
            <button
              type="button"
              className="music-dock__btn music-dock__btn--switch"
              onClick={() => selectAndPlay(otherTrack.id)}
              title={`Switch to ${otherTrack.title}`}
              aria-label={`Switch song to ${otherTrack.title}`}
            >
              <IconSwitch size={14} />
              <span className="music-dock__switch-label">{otherTrack.title}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
