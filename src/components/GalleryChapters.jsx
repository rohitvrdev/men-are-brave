import React, { useRef, useState } from 'react';
import {
  CALL_MEMORIES,
  CHAT_SCREENSHOTS,
  DANCE_CLIPS,
  OUR_PHOTOS,
  OUR_SNAP,
} from '../data/memories';
import { IconExpand, IconPause, IconPlay } from './Icons';
import { Reveal } from './Reveal';
import './GalleryChapters.css';

export function PhotoCornerSection({ onOpenLightbox, onVideoPlayChange }) {
  const [snapError, setSnapError] = useState(false);
  const [snapPlaying, setSnapPlaying] = useState(false);
  const [snapProgress, setSnapProgress] = useState(0);
  const [snapDuration, setSnapDuration] = useState(0);
  const snapRef = useRef(null);

  const openPhoto = (idx) => {
    const items = OUR_PHOTOS.map((p) => ({
      src: p.src,
      alt: p.alt,
      label: p.label,
      caption: p.caption,
      type: 'image',
    }));
    onOpenLightbox(items, idx);
  };

  const toggleSnap = async () => {
    const v = snapRef.current;
    if (!v || snapError) return;
    if (v.paused) {
      try {
        await v.play();
      } catch {
        // ignore
      }
    } else {
      v.pause();
    }
  };

  const handleSnapSeek = (e) => {
    const v = snapRef.current;
    if (!v || !snapDuration) return;
    const next = (Number(e.target.value) / 100) * snapDuration;
    v.currentTime = next;
    setSnapProgress(next);
  };

  const formatTime = (sec) => {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  return (
    <section id="photos" className="section paper-surface photos-section">
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label photos-label">Chapter 05 · Photo Corner</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg photos-heading">One picture, so many memories.</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="body-lead photos-intro">
              Some moments don&apos;t need a long explanation. Just one picture can bring back so
              many feelings.
            </p>
          </Reveal>
        </div>

        <div className="our-photos-grid">
          {OUR_PHOTOS.map((photo, idx) => (
            <Reveal
              key={photo.id}
              delay={140 + idx * 120}
              variant="scale"
              className="our-photo-wrap"
            >
              <figure
                className="our-photo-frame"
                style={{ '--frame-tilt': `${photo.tilt}deg` }}
              >
                <span className="washi-tape our-photo-tape" aria-hidden="true" />
                <button
                  type="button"
                  className="our-photo-btn"
                  onClick={() => openPhoto(idx)}
                  aria-label={`Open ${photo.alt} in full screen`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <span className="photo-expand-hint">
                    <IconExpand size={14} />
                    <span>View full</span>
                  </span>
                </button>
                <figcaption className="our-photo-caption">
                  <span className="our-photo-tag">{photo.label}</span>
                  <span className="hand-accent our-photo-note">{photo.caption}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={240} className="snap-wrap">
          <div className="snap-card">
            <div className="snap-card__text">
              <span className="snap-card__eyebrow">{OUR_SNAP.label}</span>
              <h3 className="heading-md snap-card__title">{OUR_SNAP.caption}</h3>
              <p className="snap-card__desc">
                Saved right alongside the photos because ten seconds of goofy energy deserves its
                own frame.
              </p>
              {!snapError && (
                <button type="button" className="snap-card__btn" onClick={toggleSnap}>
                  {snapPlaying ? <IconPause size={15} /> : <IconPlay size={15} />}
                  <span>{snapPlaying ? 'Pause clip' : 'Play clip'}</span>
                </button>
              )}
            </div>

            <div className="snap-card__media-col">
              <div className="snap-card__media snap-card__media--landscape">
                {snapError ? (
                  <div className="media-fallback">
                    <p>This browser couldn&apos;t decode our-snap.mp4 (HEVC codec).</p>
                    <a href={OUR_SNAP.src} download className="media-fallback__link">
                      Download clip to watch
                    </a>
                  </div>
                ) : (
                  <>
                    <video
                      ref={snapRef}
                      className="snap-card__video-rotated"
                      src={`${OUR_SNAP.src}#t=0.1`}
                      playsInline
                      preload="auto"
                      onClick={toggleSnap}
                      onLoadedMetadata={(e) => setSnapDuration(e.currentTarget.duration || 0)}
                      onTimeUpdate={(e) => setSnapProgress(e.currentTarget.currentTime || 0)}
                      onPlay={() => {
                        setSnapPlaying(true);
                        onVideoPlayChange('our-snap', true);
                      }}
                      onPause={() => {
                        setSnapPlaying(false);
                        onVideoPlayChange('our-snap', false);
                      }}
                      onEnded={() => {
                        setSnapPlaying(false);
                        setSnapProgress(0);
                        onVideoPlayChange('our-snap', false);
                      }}
                      onError={() => setSnapError(true)}
                    />
                    {!snapPlaying && (
                      <button
                        type="button"
                        className="dance-card__play-overlay"
                        onClick={toggleSnap}
                        aria-label="Play bonus snap clip"
                      >
                        <span className="dance-card__play-circle">
                          <IconPlay size={20} />
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>
              {!snapError && (
                <div className="snap-controls">
                  <button
                    type="button"
                    className="snap-controls__btn"
                    onClick={toggleSnap}
                    aria-label={snapPlaying ? 'Pause snap clip' : 'Play snap clip'}
                  >
                    {snapPlaying ? <IconPause size={13} /> : <IconPlay size={13} />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.5"
                    value={snapDuration ? (snapProgress / snapDuration) * 100 : 0}
                    onChange={handleSnapSeek}
                    className="snap-controls__bar"
                    aria-label="Seek snap clip"
                  />
                  <span className="snap-controls__time">
                    {formatTime(snapProgress)} / {formatTime(snapDuration)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function DanceClassSection({ onVideoPlayChange }) {
  const videoRefs = useRef({});
  const [playingId, setPlayingId] = useState(null);
  const [errors, setErrors] = useState({});

  const pauseOthers = (activeId) => {
    Object.entries(videoRefs.current).forEach(([id, el]) => {
      if (id !== activeId && el && !el.paused) {
        el.pause();
      }
    });
  };

  const toggleClip = async (id) => {
    const v = videoRefs.current[id];
    if (!v || errors[id]) return;
    if (v.paused) {
      pauseOthers(id);
      try {
        await v.play();
      } catch {
        // native controls remain accessible
      }
    } else {
      v.pause();
    }
  };

  return (
    <section id="dance" className="section espresso-surface dance-section">
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label dance-label">Chapter 06 · Behind The Scenes</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg dance-heading">Our little dance class.</h2>
          </Reveal>
          <Reveal delay={180}>
            <div className="dance-credits">
              <span>Teacher: <strong>Lechuu</strong></span>
              <span>Student: <strong>Me</strong></span>
              <span>Patience level: <strong>Unlimited?</strong></span>
              <span><em>Learning the steps... eventually.</em></span>
            </div>
          </Reveal>
        </div>

        <div className="dance-grid">
          {DANCE_CLIPS.map((clip, idx) => {
            const isPlaying = playingId === clip.id;
            return (
              <Reveal key={clip.id} delay={120 + idx * 120} variant="scale">
                <figure className="dance-card" style={{ '--clip-tilt': `${clip.tilt}deg` }}>
                  <div className="dance-card__head">
                    <span className="dance-card__take">{clip.take}</span>
                    <span className="dance-card__rec">{isPlaying ? 'Playing' : 'Tap to play'}</span>
                  </div>

                  <div className="dance-card__viewport">
                    {errors[clip.id] ? (
                      <div className="media-fallback media-fallback--dark">
                        <p>Clip unavailable ({clip.id}.mp4).</p>
                      </div>
                    ) : (
                      <>
                        <video
                          ref={(el) => {
                            videoRefs.current[clip.id] = el;
                          }}
                          src={`${clip.src}#t=0.2`}
                          controls={isPlaying}
                          playsInline
                          preload="auto"
                          onLoadedMetadata={(e) => {
                            if (e.currentTarget.paused && e.currentTarget.currentTime < 0.15) {
                              e.currentTarget.currentTime = 0.2;
                            }
                          }}
                          onPlay={() => {
                            pauseOthers(clip.id);
                            setPlayingId(clip.id);
                            onVideoPlayChange(clip.id, true);
                          }}
                          onPause={() => {
                            setPlayingId((prev) => (prev === clip.id ? null : prev));
                            onVideoPlayChange(clip.id, false);
                          }}
                          onEnded={() => {
                            setPlayingId(null);
                            onVideoPlayChange(clip.id, false);
                          }}
                          onError={() =>
                            setErrors((prev) => ({ ...prev, [clip.id]: true }))
                          }
                        />
                        {!isPlaying && (
                          <button
                            type="button"
                            className="dance-card__play-overlay"
                            onClick={() => toggleClip(clip.id)}
                            aria-label={`Play ${clip.take}`}
                          >
                            <span className="dance-card__play-circle">
                              <IconPlay size={20} />
                            </span>
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  <figcaption className="dance-card__caption hand-accent">
                    {clip.note}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ConversationsSection({ onOpenLightbox }) {
  const [mobileStack, setMobileStack] = useState(false);

  const wideShots = CHAT_SCREENSHOTS.filter((s) => s.layout === 'wide');
  const tallShots = CHAT_SCREENSHOTS.filter((s) => s.layout === 'tall');

  const lightboxItems = CHAT_SCREENSHOTS.map((shot) => ({
    src: shot.src,
    alt: `Chat memory screenshot ${shot.index} of ${CHAT_SCREENSHOTS.length}`,
    label: `Chat Memory #${String(shot.index).padStart(2, '0')}`,
    caption: 'Another cute memory.',
    type: 'image',
  }));

  return (
    <section id="conversations" className="section beige-surface chats-section">
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label chats-label">
              Chapter 07 · {CHAT_SCREENSHOTS.length} Saved Screenshots
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg chats-heading">Our little conversations.</h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="body-lead chats-intro">
              Random conversations, silly messages, little updates and moments that somehow became
              memories.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="chats-subnote hand-accent">Another cute memory — tap any screenshot to read closely.</p>
          </Reveal>
        </div>

        {/* Wide horizontal screenshots (01–03) kept completely uncropped */}
        <div className="chats-wide-band">
          {wideShots.map((shot, idx) => (
            <Reveal key={shot.id} delay={80 + idx * 90} variant="scale">
              <figure
                className="scrap-card scrap-card--wide"
                style={{ '--card-tilt': `${shot.tilt}deg` }}
              >
                <span className="washi-tape scrap-tape" aria-hidden="true" />
                <button
                  type="button"
                  className="scrap-btn"
                  onClick={() => onOpenLightbox(lightboxItems, shot.index - 1)}
                  aria-label={`Open chat memory ${shot.index}`}
                >
                  <img
                    src={shot.src}
                    alt={`Saved chat memory ${shot.index}`}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                  />
                </button>
                <figcaption className="scrap-caption">
                  <span className="scrap-num">#{String(shot.index).padStart(2, '0')}</span>
                  <span className="hand-accent scrap-label-text">Another cute memory.</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Mobile layout helper */}
        <div className="chats-mobile-bar">
          <span className="chats-mobile-hint">
            {mobileStack ? 'Showing memories 04–11 stacked' : 'Swipe sideways for 04–11 →'}
          </span>
          <button
            type="button"
            className="chats-toggle-btn"
            onClick={() => setMobileStack((s) => !s)}
          >
            {mobileStack ? 'Swipe view' : 'View all stacked'}
          </button>
        </div>

        {/* Tall portrait screenshots (04–11) preserving exact aspect ratios */}
        <div className={`chats-tall-grid ${mobileStack ? 'is-stacked' : ''}`}>
          {tallShots.map((shot, idx) => (
            <Reveal
              key={shot.id}
              delay={60 + (idx % 4) * 80}
              variant="scale"
              className="chats-tall-item"
            >
              <figure
                className="scrap-card scrap-card--tall"
                style={{ '--card-tilt': `${shot.tilt}deg` }}
              >
                <button
                  type="button"
                  className="scrap-btn"
                  onClick={() => onOpenLightbox(lightboxItems, shot.index - 1)}
                  aria-label={`Open chat memory ${shot.index}`}
                >
                  <img
                    src={shot.src}
                    alt={`Saved chat memory ${shot.index}`}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                  />
                </button>
                <figcaption className="scrap-caption">
                  <span className="scrap-num">#{String(shot.index).padStart(2, '0')}</span>
                  <span className="hand-accent scrap-label-text">Another cute memory.</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoCallsSection({ onOpenLightbox }) {
  const lightboxItems = CALL_MEMORIES.map((call) => ({
    src: call.src,
    alt: call.alt,
    label: call.tag,
    caption: call.caption,
    type: 'image',
  }));

  return (
    <section id="calls" className="section dark-surface calls-section">
      <div className="calls-glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head-center">
          <Reveal>
            <span className="chapter-label calls-label">Chapter 08 · Video Calls</span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="heading-lg calls-heading">Even the little calls became memories.</h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="body-lead calls-intro">
              Sometimes, it&apos;s the simplest moments that stay with us the longest.
            </p>
          </Reveal>
        </div>

        <div className="calls-grid">
          {CALL_MEMORIES.map((call, idx) => (
            <Reveal key={call.id} delay={140 + idx * 140} variant="scale">
              <figure className="call-polaroid" style={{ '--call-tilt': `${call.tilt}deg` }}>
                <span className="washi-tape call-tape" aria-hidden="true" />
                <button
                  type="button"
                  className="call-polaroid__btn"
                  onClick={() => onOpenLightbox(lightboxItems, idx)}
                  aria-label={`Open ${call.alt} in full screen`}
                >
                  <img
                    src={call.src}
                    alt={call.alt}
                    width={call.width}
                    height={call.height}
                    loading="lazy"
                  />
                  <span className="photo-expand-hint">
                    <IconExpand size={14} />
                    <span>View full</span>
                  </span>
                </button>
                <figcaption className="call-polaroid__caption">
                  <span className="call-polaroid__tag">{call.tag}</span>
                  <span className="hand-accent call-polaroid__note">{call.caption}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
