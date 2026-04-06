"use client";

import { useFeedStore } from "@/lib/store";

export default function BgmToggle() {
  const { bgmMuted, toggleBgm } = useFeedStore();

  return (
    <button
      onClick={toggleBgm}
      className="fixed bottom-6 right-4 z-50 w-11 h-11 flex items-center justify-center rounded-full bg-black/50 backdrop-blur-sm active:scale-90 transition-transform"
      aria-label={bgmMuted ? "BGMをオンにする" : "BGMをオフにする"}
    >
      {bgmMuted ? (
        /* Muted icon */
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        /* Sound on icon */
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  );
}
