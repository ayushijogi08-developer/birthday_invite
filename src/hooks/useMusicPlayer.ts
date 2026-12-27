import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Checks whether the configured audio file exists (and isn't an HTML SPA fallback).
 * If missing, `isAvailable` is false so the UI can hide the music button.
 */
export function useMusicPlayer(musicFile: string) {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    const checkAndLoad = async () => {
      try {
        const res = await fetch(musicFile, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          if (!cancelled) setIsAvailable(false);
          return;
        }
      } catch {
        if (!cancelled) setIsAvailable(false);
        return;
      }

      if (cancelled) return;
      const audio = new Audio(musicFile);
      audio.loop = true;
      audio.volume = 0.4;

      const onCanPlay = () => {
        if (!cancelled) setIsAvailable(true);
      };
      const onError = () => {
        if (!cancelled) {
          setIsAvailable(false);
          setIsPlaying(false);
        }
      };

      audio.addEventListener('canplaythrough', onCanPlay);
      audio.addEventListener('error', onError);
      audioRef.current = audio;
      setIsAvailable(true);
    };

    void checkAndLoad();

    return () => {
      cancelled = true;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [musicFile]);

  const toggle = useCallback(async () => {
    if (!isAvailable || !audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [isAvailable, isPlaying]);

  const start = useCallback(async () => {
    if (!isAvailable || !audioRef.current || isPlaying) return;
    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [isAvailable, isPlaying]);

  return { isAvailable, isPlaying, toggle, start };
}
