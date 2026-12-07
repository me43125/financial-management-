export interface Chapter {
  id: string;
  title: string;
  description: string;
  icon: string;
  locked: boolean;
  available: boolean;
  completed: boolean;
  order: number;
}

export const CHAPTERS: Chapter[] = [
  { id: "birthday", title: "Birthday", description: "A letter just for you on your special day.", icon: "🎂", locked: false, available: true, completed: false, order: 1 },
  { id: "story", title: "Our Story", description: "The timeline of us, from the beginning.", icon: "📖", locked: false, available: true, completed: false, order: 2 },
  { id: "photos", title: "Photo Memories", description: "Choose a photo, solve a puzzle, keep the memory.", icon: "🖼️", locked: false, available: true, completed: false, order: 3 },
  { id: "universe", title: "Our Universe", description: "Stars that hold compliments and messages.", icon: "⭐", locked: false, available: true, completed: false, order: 4 },
  { id: "garden", title: "The Little Garden", description: "Grow our enchanted garden, one seed at a time.", icon: "🌷", locked: false, available: true, completed: false, order: 5 },
  { id: "letters", title: "Letters from Me", description: "Envelopes to open when you need them.", icon: "✉️", locked: false, available: true, completed: false, order: 6 },
  { id: "distance", title: "Our Distance", description: "Two stars, one connection, until we meet again.", icon: "🌌", locked: false, available: true, completed: false, order: 7 },
  { id: "song", title: "The Song That Reminds Me of You", description: "هي دي هي — Abdel Halim Hafez.", icon: "🎵", locked: false, available: true, completed: false, order: 8 },
  { id: "music", title: "Music Collection", description: "Ten favorite tracks, always with you.", icon: "🎧", locked: false, available: true, completed: false, order: 9 },
  { id: "treasures", title: "Hidden Treasures", description: "Discoveries left for you to find.", icon: "💎", locked: false, available: true, completed: false, order: 10 },
  { id: "ending", title: "The Birth of Our Little Universe", description: "The final constellation appears when chapters are complete.", icon: "✨", locked: true, available: false, completed: false, order: 11 },
];

export const CHAPTER_COMPLETION_REQUIRED = ["birthday", "story", "universe", "letters", "distance", "song"];
