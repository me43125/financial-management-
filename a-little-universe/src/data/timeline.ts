export interface TimelineEntry {
  id: string;
  title: string;
  date?: string;
  dateLabel?: string;
  body: string;
  userCreated?: boolean;
  order?: number;
}

export const SUPPLIED_TIMELINE: TimelineEntry[] = [
  {
    id: "beginning",
    title: "The Beginning of Us",
    date: "2026-03-23",
    dateLabel: "23 March 2026",
    body: `It all started with a simple conversation. Neither of us knew that this little coincidence would become the beginning of something so beautiful, or that talking to a stranger that day would lead to so much happiness. If only we knew what was waiting for us. ❤️`,
  },
  {
    id: "nicknames",
    title: "First Nicknames — A Little World of Our Own",
    body: `It might sound silly, but how could we forget our first nicknames? I used to call you "Little One", and you called me "Grandpa". 🤣

Who would've imagined that these two silly nicknames would eventually turn into all those romantic names we use today? We certainly came a long way!

Somehow, even before we confessed our feelings, we already had our own little world. ❤️`,
  },
  {
    id: "confession",
    title: "The Day We Finally Knew",
    date: "2026-06-14",
    dateLabel: "14 June 2026",
    body: `In the middle of my exams, after months of being together and wondering whether you felt the same way I did, I was blessed with the happiest realization of my life: you loved me too.

After months of assumptions, I finally confessed my feelings to you, and we discovered that our hearts had been waiting for the same answer all along. It felt as if we could finally put all our doubts to rest.

That day, I didn't just confess my love. I discovered that it was returned. ❤️`,
  },
  {
    id: "meeting-agreed",
    title: "The Day We Agreed I Would Come to Meet You",
    body: `There are so many moments when I believe I made you smile, but this one will always be special to me.

The day we agreed that I would come to meet you, seeing how happy you were became my greatest treasure. I don't think you realize how much your happiness means to me. Knowing that we were finally going to turn our wishes into reality made me incredibly happy too.

If I could keep one thing from that day forever, it would be your happiness. ❤️`,
  },
  {
    id: "first-meeting",
    title: "Our First Meeting",
    date: "2026-11-10",
    dateLabel: "10 November 2026",
    body: `I still remember you calling it a special day, and you were absolutely right. It was more than special to me.

We sat in front of the sea, then visited that beautiful garden. Although, I can't honestly say I noticed much of the garden, because the only thing that had my attention was your beautiful face.

After all that time of talking, missing each other, and imagining what it would feel like to finally meet, I was finally there with you. And I wouldn't trade that day for anything. ❤️`,
  },
];

export const sortTimeline = (entries: TimelineEntry[]): TimelineEntry[] => {
  // Preserve the specified order; do not reorder dated vs undated entries.
  return [...entries];
};
