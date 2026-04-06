"use client";

import { useEffect, useRef, useCallback } from "react";
import { useFeedStore } from "@/lib/store";

/**
 * BGM Player using HTML5 Audio + user gesture unlock.
 *
 * Browser autoplay policy blocks audio without user gesture.
 * Strategy:
 *  1. Render <audio> with preload but don't auto-play.
 *  2. On first user interaction (touch/click/scroll/key), call play().
 *  3. If play() fails, keep retrying on subsequent gestures.
 *  4. Once playing, set store bgmMuted=false.
 */

const GESTURE_EVENTS = ["click", "touchstart", "touchend", "keydown", "scroll", "pointerdown"];

export default function BgmPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingRef = useRef(false);
  const { bgmMuted, setBgmMuted } = useFeedStore();

  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || playingRef.current) return;

    audio.volume = 0.35;
    audio.loop = true;

    const promise = audio.play();
    if (promise) {
      promise
        .then(() => {
          playingRef.current = true;
          setBgmMuted(false);
          // Once playing, remove all gesture listeners
          GESTURE_EVENTS.forEach((e) =>
            document.removeEventListener(e, tryPlayHandler)
          );
        })
        .catch(() => {
          // play() blocked — will retry on next gesture
          playingRef.current = false;
        });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stable reference for event listener
  const tryPlayHandler = useCallback(() => {
    tryPlay();
  }, [tryPlay]);

  // Register gesture listeners
  useEffect(() => {
    GESTURE_EVENTS.forEach((e) =>
      document.addEventListener(e, tryPlayHandler, { passive: true })
    );

    return () => {
      GESTURE_EVENTS.forEach((e) =>
        document.removeEventListener(e, tryPlayHandler)
      );
    };
  }, [tryPlayHandler]);

  // Sync mute/unmute with store
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (bgmMuted) {
      audio.volume = 0;
    } else {
      audio.volume = 0.35;
      // If audio was paused (e.g., user toggled mute off), try resuming
      if (audio.paused && playingRef.current) {
        audio.play().catch(() => {});
      }
    }
  }, [bgmMuted]);

  return (
    <audio
      ref={audioRef}
      src="/bgm.mp3"
      loop
      preload="auto"
      style={{ display: "none" }}
    />
  );
}
