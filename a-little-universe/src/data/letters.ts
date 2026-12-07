export interface Letter {
  id: string;
  title: string;
  body: string;
  unlocked: boolean;
  hidden?: boolean;
}

export const LETTERS: Letter[] = [
  {
    id: "miss-me",
    title: "Open When You Miss Me",
    unlocked: true,
    body: `Of course, when you read this, you probably imagine it as some kind of magical portal or something, right? 🤣🤣🤣

Well, only your eyes have that kind of magic!

I'm sure that if you've missed me, it's probably my fault for letting something distract me from my dear Sugar. But don't worry, even when I'm busy, my heart is always with you.

I'll return to you soon, my beautiful Yasmine. Until then, consider this little letter a reminder that you're always on my mind. ❤️`,
  },
  {
    id: "sad",
    title: "Open When You're Sad",
    unlocked: true,
    body: `Opening this letter is already painful for me. My baby is sad, and I'm not there beside her to comfort her. That's a grave sin! 😢

But I hope these words can bring you a little comfort until the day I can be there in person.

Always remember that I love you more than anything. Your smile is my sunshine, and without it, my world feels a little darker.

Whatever sadness you're going through, remember that you don't have to face everything alone. We're a team, my Sugar, and together we can get through difficult days.

I can't wait to see that beautiful smile again. ❤️`,
  },
  {
    id: "smile",
    title: "Open When You Need to Smile",
    unlocked: false,
    body: `Opening this letter seems wrong. Do you really need my words to smile when you're already this beautiful? Where is my super girlfriend?! 🤣

Anyway, remember how shy I was on our first date? You practically showered me with your beautiful smiles that day!

Wait… did I drain your entire smile supply? 😢🤣

If so, I'm officially requesting a refill! I need my happy Yasmine back, because her smile is one of my favorite things in this world.

And remember, you're always beautiful, even on the days you don't feel like smiling. ❤️`,
  },
  {
    id: "doubt",
    title: "Open When You Doubt Yourself",
    unlocked: false,
    body: `My baby, if you ever feel insecure, or find yourself hesitating to tell me what's on your mind, I'd like you to read this letter.

Yasmine, always remember that I'm by your side and I'll always support you. Whatever you want to pursue, whatever dreams you want to chase, and whatever challenges stand in your way, I want you to have the confidence to take that step forward.

You are capable of so much more than you sometimes realize. And obviously, you're the greatest!

Never underestimate yourself, my Sugar. I believe in you, always. ❤️`,
  },
  {
    id: "birthday",
    title: "Open on Your Birthday",
    unlocked: false,
    body: `This is a little secret message designed to tell you why I made this website.

I wanted to create a little space just for you, a place where you could take a break from the world, forget about everything for a while, and simply enjoy yourself.

But there's another reason. I realized that words alone weren't enough to carry all the love I wanted to send your way. I couldn't just make you feel how much you mean to me through ordinary messages, so I had to improvise and create something a little different.

And that's how your little universe came to life.

I hope you love it, my Sugar. Every little detail was made with you in mind. ❤️`,
  },
];
