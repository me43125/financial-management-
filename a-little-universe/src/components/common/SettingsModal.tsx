import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Upload, Trash2, ArrowRight, AlertTriangle } from "lucide-react";
import { exportAll, importAll, clearAll } from "../../lib/persistence/localStorage";

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsModal({ open, onClose }: SettingsModalProps) {
  const [status, setStatus] = useState<"idle" | "exporting" | "importing" | "resetting" | "done" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const handleExport = () => {
    setStatus("exporting");
    setStatusMsg("Preparing your universe backup…");
    try {
      const data = exportAll("alittleuniverse:");
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "a-little-universe-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      setStatus("done");
      setStatusMsg("Backup downloaded (text & progress only, no photos).");
    } catch {
      setStatus("error");
      setStatusMsg("Export failed.");
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setStatus("importing");
    setStatusMsg("Restoring your universe…");
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        importAll(data, "alittleuniverse:");
        setStatus("done");
        setStatusMsg("Imported. Refresh to see changes.");
      } catch {
        setStatus("error");
        setStatusMsg("Invalid backup file.");
      }
    };
    reader.readAsText(f);
  };

  const handleReset = () => {
    if (!window.confirm("This removes all locally saved progress and your written messages. Photos are not stored. Continue?")) return;
    setStatus("resetting");
    setStatusMsg("Resetting your universe…");
    try {
      clearAll("alittleuniverse:");
      window.location.reload();
    } catch {
      setStatus("error");
      setStatusMsg("Reset failed.");
    }
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-galaxy-900 border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-text-primary">Settings</h2>
            <button onClick={onClose} className="text-text-muted hover:text-white">
              <ArrowRight size={20} rotate={90} />
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-2">Your data</h3>
              <p className="text-xs text-text-muted mb-3">
                Progress, messages, and captions stay in your browser. They won't appear on another device.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleExport}
                  disabled={status !== "idle"}
                  className="flex-1 py-2.5 bg-white/10 border border-white/10 rounded-xl text-text-primary hover:bg-white/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-colors text-sm"
                >
                  <Download size={16} /> Export my data
                </button>
                <label className="flex-1 cursor-pointer py-2.5 bg-white/10 border border-white/10 rounded-xl text-text-primary hover:bg-white/20 flex items-center justify-center gap-2 disabled:opacity-50 transition-colors text-sm">
                  <Upload size={16} /> Import backup
                  <input type="file" accept=".json" className="hidden" onChange={handleImport} />
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <h3 className="text-sm font-medium text-text-primary mb-2">Reset</h3>
              <p className="text-xs text-text-muted mb-3">
                Clears all saved progress and text. Cannot be undone. No server copy exists.
              </p>
              <button
                onClick={handleReset}
                disabled={status !== "idle"}
                className="w-full py-2.5 border border-rose-300/30 rounded-xl text-rose-300 hover:bg-rose-300/10 disabled:opacity-50 transition-colors text-sm"
              >
                <Trash2 size={16} /> Reset my universe
              </button>
            </div>
          </div>

          {status !== "idle" && (
            <div className="mt-5 p-3 rounded-lg bg-white/5 text-xs flex items-center gap-2">
              {status === "done" ? (
                <div className="text-rose-300">✓ {statusMsg}</div>
              ) : status === "error" ? (
                <div className="text-rose-300"><AlertTriangle size={14} /> {statusMsg}</div>
              ) : (
                <div className="text-lavender-300 animate-pulse">{statusMsg}</div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
