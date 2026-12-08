import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./app/layouts/MainLayout";
import DashboardPage from "./app/pages/DashboardPage";
import TerminalPage from "./app/pages/TerminalPage";
import FireworksPage from "./app/pages/FireworksPage";
import GalaxyPage from "./app/pages/GalaxyPage";
import ChapterPage from "./app/pages/ChapterPage";
import EndingPage from "./app/pages/EndingPage";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/terminal" element={<TerminalPage />} />
          <Route path="/fireworks" element={<FireworksPage />} />
          <Route path="/galaxy" element={<GalaxyPage />} />
          <Route path="/chapter/:chapterId" element={<ChapterPage />} />
          <Route path="/ending" element={<EndingPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
