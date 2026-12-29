import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Lightbox } from './components/Lightbox';
import { MoodScreen } from './components/MoodScreen';
import { MusicPlayer } from './components/MusicPlayer';
import { Navigation } from './components/Navigation';
import {
  BirkenstockSection,
  LetterSection,
  OpeningHero,
  Sept29Section,
} from './components/OpeningChapters';
import {
  ConversationsSection,
  DanceClassSection,
  PhotoCornerSection,
  VideoCallsSection,
} from './components/GalleryChapters';
import {
  RemindersSection,
  SmileNotesSection,
  SurprisesSection,
  TimelineSection,
} from './components/InteractiveChapters';
import {
  FinalLetterSection,
  GoodbyeSection,
  NewYearWishSection,
  NewYearWithYouSection,
  NeverForgetSection,
  UnspokenSection,
} from './components/HeartChapters';
import { useAudioPlayer } from './hooks/useAudioPlayer';

export default function App() {
  const player = useAudioPlayer();
  const [entered, setEntered] = useState(false);
  const [moodOverlayOpen, setMoodOverlayOpen] = useState(true);
  const [lightbox, setLightbox] = useState({ items: [], index: null });
  const playingVideosRef = useRef(new Set());

  useEffect(() => {
    if (moodOverlayOpen) {
      document.body.classList.add('has-modal');
    } else {
      document.body.classList.remove('has-modal');
    }
    return () => document.body.classList.remove('has-modal');
  }, [moodOverlayOpen]);

  const handleMoodComplete = useCallback(() => {
    setMoodOverlayOpen(false);
    setEntered(true);
  }, []);

  const handleOpenLightbox = useCallback((items, index) => {
    setLightbox({ items, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox({ items: [], index: null });
  }, []);

  const handleNavigateLightbox = useCallback((index) => {
    setLightbox((prev) => ({ ...prev, index }));
  }, []);

  const handleVideoPlayChange = useCallback(
    (videoId, isPlaying) => {
      if (isPlaying) {
        playingVideosRef.current.add(videoId);
      } else {
        playingVideosRef.current.delete(videoId);
      }
      player.setDucked(playingVideosRef.current.size > 0);
    },
    [player]
  );

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      {moodOverlayOpen && (
        <MoodScreen
          player={player}
          onComplete={handleMoodComplete}
          allowClose={entered}
          onClose={() => setMoodOverlayOpen(false)}
        />
      )}

      {entered && (
        <>
          <Navigation onOpenMoodPicker={() => setMoodOverlayOpen(true)} />
          <MusicPlayer player={player} />
        </>
      )}

      <main aria-hidden={moodOverlayOpen && !entered}>
        <OpeningHero entered={entered} />
        <LetterSection />
        <Sept29Section />
        <BirkenstockSection onOpenLightbox={handleOpenLightbox} />
        <PhotoCornerSection
          onOpenLightbox={handleOpenLightbox}
          onVideoPlayChange={handleVideoPlayChange}
        />
        <DanceClassSection onVideoPlayChange={handleVideoPlayChange} />
        <ConversationsSection onOpenLightbox={handleOpenLightbox} />
        <VideoCallsSection onOpenLightbox={handleOpenLightbox} />
        <RemindersSection />
        <SmileNotesSection />
        <TimelineSection />
        <SurprisesSection />
        <NeverForgetSection />
        <UnspokenSection />
        <NewYearWishSection />
        <NewYearWithYouSection />
        <FinalLetterSection />
        <GoodbyeSection onOpenMoodPicker={() => setMoodOverlayOpen(true)} />
      </main>

      <Lightbox
        items={lightbox.items}
        currentIndex={lightbox.index}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </>
  );
}
