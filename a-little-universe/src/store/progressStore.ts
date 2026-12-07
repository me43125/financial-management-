import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { CHAPTER_COMPLETION_REQUIRED } from "../data/chapters";

export interface ProgressState {
  completedChapterIds: string[];
  discoveredStarIds: string[];
  collectedRewards: string[];
  treasureHuntProgress: string[];
  finalStarUnlocked: boolean;
  endingViewed: boolean;
  isChapterCompleted: (id: string) => boolean;
  completeChapter: (id: string) => void;
  isStarDiscovered: (id: string) => boolean;
  discoverStar: (id: string) => void;
  collectReward: (id: string) => void;
  addTreasureProgress: (id: string) => void;
  unlockFinalStar: () => void;
  setEndingViewed: (v: boolean) => void;
  isFinalStarUnlocked: () => boolean;
  shouldUnlockFinalStar: () => boolean;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      completedChapterIds: [],
      discoveredStarIds: [],
      collectedRewards: [],
      treasureHuntProgress: [],
      finalStarUnlocked: false,
      endingViewed: false,
      isChapterCompleted: (id) => get().completedChapterIds.includes(id),
      completeChapter: (id) =>
        set((state) => ({
          completedChapterIds: state.completedChapterIds.includes(id)
            ? state.completedChapterIds
            : [...state.completedChapterIds, id],
        })),
      isStarDiscovered: (id) => get().discoveredStarIds.includes(id),
      discoverStar: (id) =>
        set((state) => ({
          discoveredStarIds: state.discoveredStarIds.includes(id)
            ? state.discoveredStarIds
            : [...state.discoveredStarIds, id],
        })),
      collectReward: (id) =>
        set((state) => ({
          collectedRewards: state.collectedRewards.includes(id)
            ? state.collectedRewards
            : [...state.collectedRewards, id],
        })),
      addTreasureProgress: (id) =>
        set((state) => ({
          treasureHuntProgress: state.treasureHuntProgress.includes(id)
            ? state.treasureHuntProgress
            : [...state.treasureHuntProgress, id],
        })),
      unlockFinalStar: () => set({ finalStarUnlocked: true }),
      setEndingViewed: (v) => set({ endingViewed: v }),
      isFinalStarUnlocked: () => get().finalStarUnlocked,
      shouldUnlockFinalStar: () => {
        const { completedChapterIds } = get();
        return CHAPTER_COMPLETION_REQUIRED.every((id) =>
          completedChapterIds.includes(id)
        );
      },
    }),
    {
      name: "alittleuniverse:progress",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
