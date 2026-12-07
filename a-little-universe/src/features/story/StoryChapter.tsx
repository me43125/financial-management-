import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { useTimelineStore } from "../../store/timelineStore";
import { useProgressStore } from "../../store/progressStore";
import { SUPPLIED_TIMELINE, sortTimeline } from "../../data/timeline";

interface StoryChapterProps {
  onComplete?: () => void;
}

export default function StoryChapter({ onComplete }: StoryChapterProps) {
  const { completeChapter } = useProgressStore();
  const { userMemories, addMemory, deleteMemory } = useTimelineStore();
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newBody, setNewBody] = useState("");

  const allEntries = sortTimeline([
    ...SUPPLIED_TIMELINE,
    ...userMemories,
  ]);

  const handleAdd = () => {
    if (!newTitle.trim() && !newBody.trim()) return;
    addMemory({
      title: newTitle || "A memory",
      date: newDate || undefined,
      body: newBody,
    });
    setNewTitle("");
    setNewDate("");
    setNewBody("");
  };

  const handleComplete = () => {
    completeChapter("story");
    onComplete?.();
  };

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Our Story</h1>
        <p className="text-text-muted">
          Our timeline, in chronological order. Add your own memories below — they stay in your browser.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-white/20" />
        {allEntries.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative pl-10 pb-8 last:pb-0"
          >
            <div className="absolute left-3 top-2 w-3 h-3 rounded-full border-2 border-rose-300 bg-galaxy-950" />
            <div className="bg-galaxy-800/60 border border-white/10 rounded-xl p-4">
              {entry.dateLabel && (
                <div className="text-[11px] font-mono text-rose-300 mb-1 uppercase tracking-wider">
                  {entry.dateLabel}
                </div>
              )}
              <h3 className="text-sm font-medium text-text-primary mb-1">{entry.title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {entry.body}
              </p>
              {entry.userCreated && (
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => deleteMemory(entry.id)}
                    className="text-xs text-rose-300 hover:text-white"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-galaxy-800/50 border border-white/10 rounded-2xl p-5">
        <h3 className="text-sm font-medium text-text-primary mb-3">Add your own memory</h3>
        <div className="space-y-3">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Memory title"
            className="w-full px-3 py-2 bg-galaxy-950 border border-white/10 rounded-lg text-text-primary focus:border-rose-300 outline-none"
          />
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="w-full px-3 py-2 bg-galaxy-950 border border-white/10 rounded-lg text-text-primary focus:border-rose-300 outline-none"
          />
          <textarea
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="What happened? (optional date)"
            rows={3}
            className="w-full px-3 py-2 bg-galaxy-950 border border-white/10 rounded-lg text-text-primary focus:border-rose-300 outline-none"
          />
          <button
            onClick={handleAdd}
            className="w-full py-2 bg-rose-300 text-galaxy-950 rounded-lg font-semibold"
          >
            <Plus size={16} /> Add memory
          </button>
        </div>
      </div>

      <button
        onClick={handleComplete}
        className="px-6 py-3 bg-text-primary text-galaxy-950 rounded-xl font-semibold shadow-lg w-fit"
      >
        Mark chapter complete &rarr;
      </button>
    </div>
  );
}
