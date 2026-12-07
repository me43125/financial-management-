export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
  youtube?: string;
  duration?: string;
}

export const FAVORITE_TRACKS: Track[] = [
  { id: "1", title: "Sweater Weather", artist: "The Neighbourhood", src: "/audio/The Neighbourhood - Sweater Weather (Official Video).mp3", youtube: "https://www.youtube.com/watch?v=GCdwKhTtNNw" },
  { id: "2", title: "No. 1 Party Anthem", artist: "Arctic Monkeys", src: "/audio/No. 1 Party Anthem(MP3_160K).mp3", youtube: "https://www.youtube.com/watch?v=dtr8sYswtKM" },
  { id: "3", title: "Addeysh Kan Fi Nass", artist: "Fairuz", src: "/audio/Kedeish Kan Fe Nas Concert(MP3_160K).mp3", youtube: "https://www.youtube.com/watch?v=wekA4jDS0xA" },
  { id: "4", title: "الأوضة المنسية", artist: "Fairuz", src: "/audio/Elouda Lminsiyeh(MP3_160K).mp3", youtube: "https://www.youtube.com/watch?v=x_wS9l3RYls" },
  { id: "5", title: "Sunsetz", artist: "Cigarettes After Sex", src: "/audio/Sunsetz(MP3_160K).mp3", youtube: "https://www.youtube.com/watch?v=5-rbSNzU_b8" },
  { id: "6", title: "Dark Red", artist: "Steve Lacy", src: "/audio/Steve Lacy - Dark Red.mp3", youtube: "https://www.youtube.com/watch?v=xRzbLQ_WKPs" },
  { id: "7", title: "Lovers Rock", artist: "TV Girl", src: "/audio/Lovers Rock(MP3_160K).mp3", youtube: "https://www.youtube.com/watch?v=acfYQmCBsz8" },
  { id: "8", title: "Wicked Game", artist: "Chris Isaak", src: "/audio/Wicked Game.mp3", youtube: "https://www.youtube.com/watch?v=20UpB7XwQv4" },
  { id: "9", title: "Somethin' Stupid", artist: "Frank Sinatra & Nancy Sinatra", src: "/audio/Frank Sinatra, Nancy Sinatra - Somethin Stupid (Audio).mp3", youtube: "https://www.youtube.com/watch?v=fwEN2gOJdbw" },
  { id: "10", title: "The Night We Met", artist: "Lord Huron", src: "/audio/Lord Huron - The Night We Met (Official Audio).mp3", youtube: "https://www.youtube.com/watch?v=KtlgYxa6BMU" },
];

export const SPECIAL_TRACK: Track = {
  id: "special",
  title: "هي دي هي",
  artist: "Abdel Halim Hafez",
  src: "/audio/Heya Di Heya(MP3_160K).mp3",
  youtube: "https://youtu.be/cEpeQ8JzePU?si=mb-0kqmirlF4-Wam",
};

export const ALL_TRACKS: Track[] = [...FAVORITE_TRACKS, SPECIAL_TRACK];

export const DEFAULT_TRACK_ID = "special";
export const INITIAL_VOLUME = 0.15;
