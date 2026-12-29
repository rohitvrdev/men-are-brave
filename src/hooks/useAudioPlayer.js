import { useCallback, useEffect, useRef, useState } from 'react';
import { TRACKS } from '../data/memories';

const SESSION_KEY = 'mab_selected_track';
const BASE_VOLUME = 0.72;
const DUCK_VOLUME = 0.14;
const FADE_MS = 520;

export function useAudioPlayer() {
  const audioRefs = useRef({});
  const fadeTimersRef = useRef({});
  const duckedRef = useRef(false);
  const mutedRef = useRef(false);
  const activeIdRef = useRef(null);

  const [selectedId, setSelectedId] = useState(() => {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      const valid = TRACKS.some((t) => t.id === saved) ? saved : null;
      activeIdRef.current = valid;
      return valid;
    } catch {
      return null;
    }
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const [isDucked, setIsDucked] = useState(false);

  const clearFade = useCallback((trackId) => {
    if (trackId) {
      if (fadeTimersRef.current[trackId]) {
        window.clearInterval(fadeTimersRef.current[trackId]);
        delete fadeTimersRef.current[trackId];
      }
      return;
    }
    Object.values(fadeTimersRef.current).forEach((timer) => window.clearInterval(timer));
    fadeTimersRef.current = {};
  }, []);

  const targetVolume = useCallback(() => (duckedRef.current ? DUCK_VOLUME : BASE_VOLUME), []);

  const fadeTrackTo = useCallback(
    (trackId, el, target, duration = FADE_MS, onDone) => {
      clearFade(trackId);
      const start = el.volume;
      const steps = 16;
      const stepTime = Math.max(16, duration / steps);
      let step = 0;

      fadeTimersRef.current[trackId] = window.setInterval(() => {
        step += 1;
        const progress = Math.min(1, step / steps);
        const eased = 1 - Math.pow(1 - progress, 2);
        el.volume = Math.max(0, Math.min(1, start + (target - start) * eased));
        if (progress >= 1) {
          clearFade(trackId);
          if (onDone) onDone();
        }
      }, stepTime);
    },
    [clearFade]
  );

  const getAudio = useCallback((trackId) => {
    if (audioRefs.current[trackId]) return audioRefs.current[trackId];
    const track = TRACKS.find((t) => t.id === trackId);
    if (!track) return null;

    const el = new Audio(track.src);
    el.loop = true;
    el.preload = 'metadata';
    el.volume = 0;
    el.muted = mutedRef.current;

    el.addEventListener('playing', () => {
      if (activeIdRef.current === trackId) {
        setIsPlaying(true);
        setIsSwitching(false);
        setAudioError(null);
      }
    });

    el.addEventListener('pause', () => {
      if (activeIdRef.current === trackId) {
        setIsPlaying(false);
        setIsSwitching(false);
      }
    });

    el.addEventListener('error', () => {
      if (activeIdRef.current === trackId) {
        setAudioError(`Couldn't load "${track.title}". You can still explore every memory freely.`);
        setIsPlaying(false);
        setIsSwitching(false);
      }
    });

    audioRefs.current[trackId] = el;
    return el;
  }, []);

  const stopOtherTracks = useCallback(
    (keepId) => {
      Object.entries(audioRefs.current).forEach(([id, el]) => {
        if (id !== keepId) {
          clearFade(id);
          try {
            el.pause();
            el.volume = 0;
          } catch {
            // ignore
          }
        }
      });
    },
    [clearFade]
  );

  const selectAndPlay = useCallback(
    async (trackId) => {
      const track = TRACKS.find((t) => t.id === trackId);
      if (!track) return false;

      setAudioError(null);
      const prevId = activeIdRef.current;
      const prevAudio = prevId && prevId !== trackId ? audioRefs.current[prevId] : null;
      const nextAudio = getAudio(trackId);
      if (!nextAudio) return false;

      activeIdRef.current = trackId;
      setSelectedId(trackId);
      try {
        sessionStorage.setItem(SESSION_KEY, trackId);
      } catch {
        // ignore storage errors
      }

      // Immediately pause the previous track cleanly after quick drop so two songs never clash
      if (prevAudio && !prevAudio.paused) {
        setIsSwitching(true);
        fadeTrackTo(prevId, prevAudio, 0, 220, () => {
          try {
            prevAudio.pause();
            prevAudio.volume = 0;
          } catch {
            // ignore
          }
        });
      } else {
        stopOtherTracks(trackId);
      }

      // Start the next track synchronously inside the user-gesture call stack
      nextAudio.muted = mutedRef.current;
      nextAudio.volume = 0;
      try {
        const playPromise = nextAudio.play();
        if (playPromise && typeof playPromise.then === 'function') {
          await playPromise;
        }
        if (activeIdRef.current === trackId) {
          setIsPlaying(true);
          setIsSwitching(false);
          fadeTrackTo(trackId, nextAudio, targetVolume(), FADE_MS);
        }
        return true;
      } catch {
        if (activeIdRef.current === trackId) {
          setIsPlaying(false);
          setIsSwitching(false);
          setAudioError('Tap play in the little music bar whenever you want to hear the song.');
        }
        return false;
      }
    },
    [getAudio, fadeTrackTo, stopOtherTracks, targetVolume]
  );

  const togglePlay = useCallback(async () => {
    const id = activeIdRef.current;
    if (!id) return;
    const current = getAudio(id);
    if (!current) return;

    setAudioError(null);
    setIsSwitching(false);

    if (!current.paused) {
      clearFade(id);
      fadeTrackTo(id, current, 0, 260, () => {
        current.pause();
        if (activeIdRef.current === id) setIsPlaying(false);
      });
    } else {
      stopOtherTracks(id);
      current.muted = mutedRef.current;
      try {
        await current.play();
        if (activeIdRef.current === id) {
          setIsPlaying(true);
          setIsSwitching(false);
          fadeTrackTo(id, current, targetVolume(), 380);
        }
      } catch {
        if (activeIdRef.current === id) {
          setIsPlaying(false);
          setIsSwitching(false);
          setAudioError(`Couldn't play "${TRACKS.find((t) => t.id === id)?.title || 'song'}".`);
        }
      }
    }
  }, [getAudio, clearFade, fadeTrackTo, stopOtherTracks, targetVolume]);

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setIsMuted(next);
    Object.values(audioRefs.current).forEach((el) => {
      el.muted = next;
    });
  }, []);

  const setDucked = useCallback(
    (duck) => {
      if (duckedRef.current === duck) return;
      duckedRef.current = duck;
      setIsDucked(duck);
      const id = activeIdRef.current;
      const current = id ? audioRefs.current[id] : null;
      if (current && !current.paused) {
        fadeTrackTo(id, current, duck ? DUCK_VOLUME : BASE_VOLUME, 340);
      }
    },
    [fadeTrackTo]
  );

  const currentTrack = TRACKS.find((t) => t.id === selectedId) || null;

  useEffect(() => {
    return () => {
      clearFade();
      Object.values(audioRefs.current).forEach((el) => {
        try {
          el.pause();
        } catch {
          // ignore
        }
      });
    };
  }, [clearFade]);

  return {
    selectedId,
    currentTrack,
    isPlaying,
    isMuted,
    isSwitching,
    isDucked,
    audioError,
    selectAndPlay,
    togglePlay,
    toggleMute,
    setDucked,
    clearError: () => setAudioError(null),
  };
}
