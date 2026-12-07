import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface AppState {
  screen: "dashboard" | "terminal" | "galaxy" | "chapter" | "ending";
  currentChapterId: string | null;
  openingCompleted: boolean;
  revealSeen: boolean;
  reducedMotion: boolean;
  modal: string | null;
  setScreen: (screen: AppState["screen"]) => void;
  setCurrentChapter: (id: string | null) => void;
  setOpeningCompleted: (v: boolean) => void;
  setRevealSeen: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  openModal: (id: string) => void;
  closeModal: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      screen: "dashboard",
      currentChapterId: null,
      openingCompleted: false,
      revealSeen: false,
      reducedMotion: false,
      modal: null,
      setScreen: (screen) => set({ screen }),
      setCurrentChapter: (id) => set({ currentChapterId: id }),
      setOpeningCompleted: (v) => set({ openingCompleted: v }),
      setRevealSeen: (v) => set({ revealSeen: v }),
      setReducedMotion: (v) => set({ reducedMotion: v }),
      openModal: (id) => set({ modal: id }),
      closeModal: () => set({ modal: null }),
    }),
    {
      name: "alittleuniverse:app",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        openingCompleted: state.openingCompleted,
        revealSeen: state.revealSeen,
        reducedMotion: state.reducedMotion,
      }),
    }
  )
);
