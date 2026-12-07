import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface GardenDecoration {
  id: string;
  type: "flower" | "butterfly" | "tree-decoration";
  x: number;
  y: number;
  unlockedAt?: number;
}

export interface GardenState {
  unlockedItems: string[];
  decorations: GardenDecoration[];
  treeMessages: string[];
  seedGrowthStage: number; // 0 = seed, 1..5 growth
  addUnlockedItem: (id: string) => void;
  addDecoration: (decoration: GardenDecoration) => void;
  moveDecoration: (id: string, x: number, y: number) => void;
  removeDecoration: (id: string) => void;
  addTreeMessage: (message: string) => void;
  editTreeMessage: (index: number, message: string) => void;
  deleteTreeMessage: (index: number) => void;
  growSeed: () => void;
  reset: () => void;
}

export const useGardenStore = create<GardenState>()(
  persist(
    (set) => ({
      unlockedItems: [],
      decorations: [],
      treeMessages: [],
      seedGrowthStage: 0,
      addUnlockedItem: (id) =>
        set((state) => ({
          unlockedItems: state.unlockedItems.includes(id)
            ? state.unlockedItems
            : [...state.unlockedItems, id],
        })),
      addDecoration: (decoration) =>
        set((state) => ({
          decorations: [...state.decorations, decoration],
        })),
      moveDecoration: (id, x, y) =>
        set((state) => ({
          decorations: state.decorations.map((d) =>
            d.id === id ? { ...d, x, y } : d
          ),
        })),
      removeDecoration: (id) =>
        set((state) => ({
          decorations: state.decorations.filter((d) => d.id !== id),
        })),
      addTreeMessage: (message) =>
        set((state) => ({ treeMessages: [...state.treeMessages, message] })),
      editTreeMessage: (index, message) =>
        set((state) => {
          const next = [...state.treeMessages];
          next[index] = message;
          return { treeMessages: next };
        }),
      deleteTreeMessage: (index) =>
        set((state) => {
          const next = [...state.treeMessages];
          next.splice(index, 1);
          return { treeMessages: next };
        }),
      growSeed: () =>
        set((state) => ({ seedGrowthStage: Math.min(state.seedGrowthStage + 1, 5) })),
      reset: () => ({
        unlockedItems: [],
        decorations: [],
        treeMessages: [],
        seedGrowthStage: 0,
      }),
    }),
    {
      name: "alittleuniverse:garden",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
