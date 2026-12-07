import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { setOpeningCompleted } = useAppStore();

  const handleOpen = () => {
    setOpeningCompleted(true);
    navigate("/terminal");
  };

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] text-slate-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden p-8 md:p-12">
        <div className="flex items-center gap-2 mb-8">
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
          <h1 className="text-xl font-semibold tracking-wide uppercase">MOST IMPORTANT PROJECT</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Description</p>
            <p className="text-sm text-slate-700">a panel of financial management</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Developer</p>
            <p className="text-sm text-slate-700">Hichem</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Status</p>
            <p className="text-sm text-slate-700">Completed</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Version</p>
            <p className="text-sm text-slate-700">1.0.0</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Release date</p>
            <p className="text-sm text-slate-700">09 December 2026</p>
          </div>
        </div>

        <button
          onClick={handleOpen}
          className="mt-10 w-full py-4 px-8 bg-slate-900 text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-9z" />
          </svg>
          <span>Open Project</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <p className="mt-8 text-xs text-slate-400 text-center">
          Static build v1.0.0 &bull; No backend &bull; Local only
        </p>
      </div>
    </div>
  );
}
