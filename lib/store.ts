import { create } from "zustand";

interface FeedState {
  bgmMuted: boolean;
  toggleBgm: () => void;
  setBgmMuted: (muted: boolean) => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  bgmMuted: true, // Start muted — unlocks on first user interaction
  toggleBgm: () => set((s) => ({ bgmMuted: !s.bgmMuted })),
  setBgmMuted: (muted) => set({ bgmMuted: muted }),
}));
