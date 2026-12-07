export interface StarMessage {
  id: string;
  title: string;
  body: string;
  unlocked: boolean;
  hidden?: boolean;
}

export const STAR_MESSAGES: StarMessage[] = [
  {
    id: "genius",
    title: "My Genius",
    unlocked: true,
    body: `You're basically the smartest girl I've ever met. And let's not forget that you actually beat me at Sudoku! I haven't recovered from that defeat yet. 🤣`,
  },
  {
    id: "beautiful",
    title: "My Beautiful Girl",
    unlocked: true,
    body: `You're the most beautiful girl in my eyes. Sometimes, just looking at you is enough to make me forget everything else.`,
  },
  {
    id: "cutest-sugar",
    title: "My Cutest Sugar",
    unlocked: true,
    body: `The cutest and kindest girl ever. I could write a thousand reasons, but honestly, you already know how much I adore you. ❤️`,
  },
  {
    id: "little-one",
    title: "My Little One",
    unlocked: true,
    body: `You're so small and huggable! I swear, sometimes I just want to wrap you in the warmest hug and never let go. ❤️`,
  },
  {
    id: "blushing-cheeks",
    title: "Those Blushing Cheeks",
    unlocked: true,
    body: `Your cheeks getting all red whenever you're shy is one of the most adorable things ever. I wish you could see how cute you look through my eyes. 🤣`,
  },
  {
    id: "shy-first-meeting",
    title: "Our Shy First Meeting",
    unlocked: true,
    body: `You were so adorable during our first meeting, barely able to talk or even look at me for long. I still remember that little shyness of yours, and it's a memory I'll always treasure.`,
  },
  {
    id: "ridiculous-plan",
    title: "The Ridiculous Secret Plan",
    unlocked: false,
    hidden: true,
    body: `Our completely imaginary, ridiculously dramatic secret plan. 😎 Some jokes are so absurd that only we understand them.`,
  },
  {
    id: "perfect-date",
    title: "Our Perfect Date",
    unlocked: false,
    body: `You know what my perfect date would be? Us together in those balloons you love. Just you and me, enjoying the moment, watching the world from above, and making another beautiful memory together. Honestly, if you're beside me, I don't need anything else to make the day perfect. ❤️`,
  },
];
