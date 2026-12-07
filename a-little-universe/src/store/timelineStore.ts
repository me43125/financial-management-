import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { TimelineEntry } from "../data/timeline";

export interface TimelineState {
  userMemories: TimelineEntry[];
  addMemory: (memory: Omit<TimelineEntry, "id" | "userCreated">) => void;
  editMemory: (id: string, updates: Partial<TimelineEntry>) => void;
  deleteMemory: (id: string) => void;
}

export const useTimelineStore = create<TimelineState>()(
  persist(
    (set) => ({
      userMemories: [],
      addMemory: (memory) => {
        const id = `user-${Date.now()}`;
        set((state) => ({
          userMemories: [...state.userMemories, { ...memory, id, userCreated: true }],
        }));
      },
      editMemory: (id, updates) =>
        set((state) => ({
          userMemories: state.userMemories.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
      deleteMemory: (id) =>
        set((state) => ({
          userMemories: state.userMemories.filter((m) => m.id !== id),
        })),
    }),
    {
      name: "alittleuniverse:timeline",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
