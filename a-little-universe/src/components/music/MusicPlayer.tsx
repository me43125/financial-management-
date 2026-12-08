import { useState, useRef, useEffect } from "react";
import { useMusicStore } from "../../store/musicStore";
import { ALL_TRACKS } from "../../data/tracks";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeOff,
  Minimize,
  ExternalLink,
  Music,
} from "lucide-react";

function TrackButton({ track, active, onSelect }: { track: (typeof ALL_TRACKS)[number]; active: boolean; onSelect: (id: string) => void }) {
  return (
    <button
      onClick={() => onSelect(track.id)}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
        active ? "bg-rose-300 text-galaxy-950" : "bg-white/5 text-text-primary hover:bg-white/10"
      }`}
    >
      <div className="w-7 h-7 rounded flex items-center justify-center bg-white/10 text-xs font-bold shrink-0">
        {track.id.toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-text-primary truncate">{track.title}</div>
        <div className="text-xs text-text-muted truncate">{track.artist}</div>
      </div>
    </button>
  );
}

export default function MusicPlayer() {
  const {
    currentTrackId,
    volume,
    expanded,
    setCurrentTrack,
    setVolume,
    toggleExpanded,
  } = useMusicStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = ALL_TRACKS.find((t) => t.id === currentTrackId);

  // When track changes, load and play the new audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack?.src) return;
    audio.src = currentTrack.src;
    audio.volume = volume;
    audio.play().catch(() => {
      // Autoplay may be blocked; user can click play
      setIsPlaying(false);
    });
    setIsPlaying(true);
  }, [currentTrackId]);

  // Update progress as audio plays
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration);
    };
    const handleEnded = () => {
      setIsPlaying(false);
    };
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);
    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  // Apply volume changes to audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    const idx = ALL_TRACKS.findIndex((t) => t.id === currentTrackId);
    const prev = ALL_TRACKS[(idx - 1 + ALL_TRACKS.length) % ALL_TRACKS.length];
    setCurrentTrack(prev.id);
    setIsPlaying(true);
  };

  const handleNext = () => {
    const idx = ALL_TRACKS.findIndex((t) => t.id === currentTrackId);
    const next = ALL_TRACKS[(idx + 1) % ALL_TRACKS.length];
    setCurrentTrack(next.id);
    setIsPlaying(true);
  };

  const handleOpenYouTube = () => {
    if (currentTrack?.youtube) {
      window.open(currentTrack.youtube, "_blank");
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={`fixed bottom-4 right-4 left-4 z-50 ${
        expanded
          ? "w-full h-auto max-w-[380px] max-h-[600px] bg-white/14 backdrop-blur-md border border-white/25 rounded-3xl p-5 shadow-2xl mx-auto"
          : "w-14 h-14 bg-white/14 backdrop-blur-md border border-white/25 rounded-full p-2 flex items-center justify-center shadow-lg"
      } transition-all duration-300`}
    >
      {/* Hidden audio element */}
      <audio ref={audioRef} />

      {!expanded ? (
        <button
          onClick={toggleExpanded}
          className="w-full h-full rounded-full flex items-center justify-center text-white hover:bg-white/25 active:scale-95 transition-all"
          aria-label="Open music player"
          title="Music player"
        >
          <div className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center animate-pulse">
            <Music size={16} fill="white" />
          </div>
          {isPlaying ? <div className="absolute -right-1 -bottom-1 w-2 h-2 bg-rose-400 rounded-full animate-pulse" /> : null}
        </button>
      ) : (
        <>
          <button
            onClick={toggleExpanded}
            className="absolute top-3 right-3 text-text-muted hover:text-white z-40"
            aria-label="Minimize player"
            title="Minimize"
          >
            <Minimize size={18} />
          </button>

          <div className="mt-6 flex flex-col gap-4 z-30">
            {/* Now playing card */}
            <div className="relative group">
              <div className="w-24 h-24 rounded-2xl bg-white/15 flex items-center justify-center text-xs font-bold shadow-lg overflow-hidden border border-white/20">
                <div className="flex flex-col items-center justify-center text-center">
                  <Music size={28} fill="#C9B8FF" className="mb-1" />
                  <span className="text-[10px]">{currentTrack?.id.slice(0, 1).toUpperCase() ?? "M"}</span>
                </div>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-400/30 via-gold-300/20 to-lavender-300/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            <div className="text-center">
              <div className="text-sm font-medium text-text-primary truncate">
                {currentTrack?.title ?? "—"}
              </div>
              <div className="text-xs text-lavender-300 truncate">
                {currentTrack?.artist ?? "—"}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-3">
              <div className="flex justify-between text-[10px] text-text-muted mb-1">
                <span>{formatTime(currentTime)}</span>
                <span>{duration > 0 ? formatTime(duration) : "--:--"}</span>
              </div>
              <input
                type="range"
                min="0"
                max={duration > 0 ? duration : 100}
                value={currentTime}
                onChange={(e) => {
                  const audio = audioRef.current;
                  if (audio) {
                    audio.currentTime = parseFloat(e.target.value);
                    setCurrentTime(parseFloat(e.target.value));
                  }
                }}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-rose-300"
              />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-3 mt-3">
              <button onClick={handlePrev} className="p-2.5 text-text-muted hover:text-white rounded-lg bg-white/10 active:scale-95 transition-all">
                <SkipBack size={20} />
              </button>
              <button
                onClick={handlePlayPause}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-rose-300 text-galaxy-950 text-xl shadow-[0_0_20px_rgba(242,185,208,0.6)] active:scale-95 transition-all"
              >
                {isPlaying ? <Pause size={22} /> : <Play size={22} />}
              </button>
              <button onClick={handleNext} className="p-2.5 text-text-muted hover:text-white rounded-lg bg-white/10 active:scale-95 transition-all">
                <SkipForward size={20} />
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => setVolume(volume > 0 ? 0 : 0.15)}
                className="p-1 text-text-muted hover:text-white"
              >
                {volume === 0 ? <VolumeOff size={18} /> : <Volume2 size={18} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="flex-1 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-rose-300"
              />
              <span className="text-[10px] text-text-muted w-12 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>

            {/* Playlist */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-lavender-300">Playlist</span>
                <span className="text-[10px] text-text-muted">{ALL_TRACKS.length} tracks</span>
              </div>
              <div className="max-h-[160px] overflow-y-auto space-y-1 pr-1">
                {ALL_TRACKS.map((t) => (
                  <TrackButton
                    key={t.id}
                    track={t}
                    active={t.id === currentTrackId}
                    onSelect={setCurrentTrack}
                  />
                ))}
              </div>
            </div>

            {/* Open on YouTube */}
            <div className="mt-3">
              <button
                onClick={handleOpenYouTube}
                className="flex items-center justify-center gap-1 text-[10px] text-lavender-300 hover:text-white underline decoration-1 decoration-lavender-300/30 transition-all"
                title="Open on YouTube"
              >
                <ExternalLink size={12} /> Open on YouTube
              </button>
            </div>

            <div className="mt-2 text-[9px] text-lavender-300/70 text-center">
              Local audio files playing in your browser
            </div>
          </div>
        </>
      )}
    </div>
  );
}
