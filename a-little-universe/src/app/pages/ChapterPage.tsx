import { useParams, useNavigate } from "react-router-dom";
import { useProgressStore } from "../../store/progressStore";
import BirthdayChapter from "../../features/birthday/BirthdayChapter";
import StoryChapter from "../../features/story/StoryChapter";
import PhotoPuzzles from "../../features/puzzles/PhotoPuzzles";
import UniverseChapter from "../../features/universe/UniverseChapter";
import GardenChapter from "../../features/garden/GardenChapter";
import LettersChapter from "../../features/letters/LettersChapter";
import DistanceChapter from "../../features/distance/DistanceChapter";
import SpecialSongChapter from "../../features/special-song/SpecialSongChapter";
import MusicCollection from "../../features/music/MusicCollection";
import TreasuresChapter from "../../features/treasures/TreasuresChapter";

export default function ChapterPage() {
  const { chapterId } = useParams();
  const navigate = useNavigate();
  const { completeChapter } = useProgressStore();

  const ChapterComponent = (() => {
    switch (chapterId) {
      case "birthday": return BirthdayChapter;
      case "story": return StoryChapter;
      case "photos": return PhotoPuzzles;
      case "universe": return UniverseChapter;
      case "garden": return GardenChapter;
      case "letters": return LettersChapter;
      case "distance": return DistanceChapter;
      case "song": return SpecialSongChapter;
      case "music": return MusicCollection;
      case "treasures": return TreasuresChapter;
      default: return BirthdayChapter;
    }
  })();

  const handleBack = () => navigate("/galaxy");
  const handleComplete = () => {
    if (chapterId) completeChapter(chapterId);
    navigate("/galaxy");
  };

  return (
    <div className="min-h-screen w-full bg-galaxy-950 text-text-primary overflow-y-auto">
      <div className="max-w-xl w-full mx-auto px-4 py-6 md:px-8">
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={handleBack}
            className="text-text-muted hover:text-white flex items-center gap-1 text-sm"
            aria-label="Return to galaxy"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Return to Galaxy
          </button>
        </div>
        <div className="space-y-6">
          <ChapterComponent onComplete={handleComplete} />
        </div>
      </div>
    </div>
  );
}
