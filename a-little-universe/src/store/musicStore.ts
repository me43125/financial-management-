import { create } from "zustand";
import type { Track } from "../data/tracks";
import { DEFAULT_TRACK_ID, INITIAL_VOLUME, ALL_TRACKS } from "../data/tracks";

export interface MusicState {
  currentTrackId: string;
  isPlaying: boolean;
  volume: number;
  expanded: boolean;
  setCurrentTrack: (id: string) => void;
  setPlaying: (v: boolean) => void;
  setVolume: (v: number) => void;
  toggleExpanded: () => void;
  setExpanded: (v: boolean) => void;
  getCurrentTrack: () => Track | undefined;
}

export const useMusicStore = create<MusicState>((set, get) => ({
  currentTrackId: DEFAULT_TRACK_ID,
  isPlaying: false,
  volume: INITIAL_VOLUME,
  expanded: false,
  setCurrentTrack: (id) => set({ currentTrackId: id }),
  setPlaying: (v) => set({ isPlaying: v }),
  setVolume: (v) => set({ volume: v }),
  toggleExpanded: () => set((state) => ({ expanded: !state.expanded })),
  setExpanded: (v) => set({ expanded: v }),
  getCurrentTrack: () => {
    const { currentTrackId } = get();
    return ALL_TRACKS.find((t) => t.id === currentTrackId);
  },
}));
