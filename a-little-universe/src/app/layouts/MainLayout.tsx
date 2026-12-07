import MusicPlayer from "../../components/music/MusicPlayer";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen w-full overflow-hidden selection:bg-rose-300 selection:text-galaxy-950">
      {children}
      <MusicPlayer />
    </div>
  );
}
