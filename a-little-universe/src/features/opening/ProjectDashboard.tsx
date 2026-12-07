import { motion } from "framer-motion";
import { ArrowRight, Terminal, Play } from "lucide-react";
import { useAppStore } from "../../store/appStore";
import { PROJECT_CONFIG } from "../../data/projectConfig";

export default function ProjectDashboard() {
  const { setScreen, setOpeningCompleted } = useAppStore();

  const handleOpen = () => {
    setOpeningCompleted(true);
    setScreen("terminal");
  };

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-900 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-8 md:p-12">
        <div className="flex items-center gap-2 mb-8">
          <Terminal className="w-6 h-6 text-indigo-600" />
          <h1 className="text-xl font-semibold tracking-wide uppercase">
            {PROJECT_CONFIG.title}
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Description</p>
            <p className="text-sm text-slate-700">{PROJECT_CONFIG.description}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Developer</p>
            <p className="text-sm text-slate-700">{PROJECT_CONFIG.developer}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Status</p>
            <p className="text-sm text-slate-700">{PROJECT_CONFIG.status}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Version</p>
            <p className="text-sm text-slate-700">{PROJECT_CONFIG.version}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Release date</p>
            <p className="text-sm text-slate-700">{PROJECT_CONFIG.releaseDate}</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleOpen}
          className="mt-10 w-full py-4 px-8 bg-slate-900 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-all"
        >
          <Play size={18} />
          <span>Open Project</span>
          <ArrowRight size={18} />
        </motion.button>

        <p className="mt-8 text-xs text-slate-400 text-center">
          Static build v{PROJECT_CONFIG.version} &bull; No backend &bull; Local only
        </p>
      </div>
    </div>
  );
}
