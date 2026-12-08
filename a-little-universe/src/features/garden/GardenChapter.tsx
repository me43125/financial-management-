import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, Sparkles, Heart, Trash2, Edit, Save, X } from "lucide-react";
import { useGardenStore } from "../../store/gardenStore";
import type { GardenDecoration } from "../../store/gardenStore";
import { useProgressStore } from "../../store/progressStore";

const SEED_STAGES = ["🌱", "🌿", "🌳", "🌳🌸", "🌳🌷🌸"];


interface TreeMessageItemProps {
  message: string;
  index: number;
  onEdit: (index: number) => void;
  onDelete: (index: number) => void;
  onSave: (index: number, message: string) => void;
  onCancel: (index: number) => void;
  editing: boolean;
}

function TreeMessageItem({ message, index, onEdit, onDelete, onSave, onCancel, editing }: TreeMessageItemProps) {
  const [text, setText] = useState(message);

  useEffect(() => {
    setText(message);
  }, [message]);

  return (
    <div className="flex items-start gap-2 p-3 bg-white/5 rounded-lg">
      {editing ? (
        <>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 px-3 py-2 bg-galaxy-950 border border-white/10 rounded-lg text-text-primary focus:border-rose-300 outline-none text-sm"
            autoFocus
          />
          <div className="flex items-center gap-1">
            <button
              onClick={() => onSave(index, text)}
              className="p-1.5 text-green-400 hover:text-white"
              title="Save"
            >
              <Save size={16} />
            </button>
            <button
              onClick={() => onCancel(index)}
              className="p-1.5 text-text-muted hover:text-white"
              title="Cancel"
            >
              <X size={16} />
            </button>
          </div>
        </>
      ) : (
        <>
          <span className="text-rose-300 text-xs mt-0.5">❤️</span>
          <p className="text-sm text-text-muted leading-relaxed flex-1">{message}</p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(index)}
              className="p-1.5 text-lavender-300 hover:text-white"
              title="Edit"
            >
              <Edit size={16} />
            </button>
            <button
              onClick={() => onDelete(index)}
              className="p-1.5 text-rose-300 hover:text-white"
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function GardenChapter() {
  const {
    unlockedItems,
    decorations,
    treeMessages,
    seedGrowthStage,
    addUnlockedItem,
    addDecoration,
    addTreeMessage,
    editTreeMessage,
    deleteTreeMessage,
    growSeed,
  } = useGardenStore();
  const { collectedRewards, discoverStar, collectReward } = useProgressStore();
  const [newMessage, setNewMessage] = useState("");
  const [showReward, setShowReward] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const gardenContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (collectedRewards.includes("puzzle-flower") && !unlockedItems.includes("flower")) {
      addUnlockedItem("flower");
      growSeed();
      setShowReward(true);
    }
  }, [collectedRewards, unlockedItems, addUnlockedItem, growSeed]);

  const handleSaveMessage = (index: number, text: string) => {
    editTreeMessage(index, text);
    setEditingIndex(null);
  };

  const handleGardenTap = (e: React.MouseEvent | React.TouchEvent) => {
    const container = gardenContainerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;

    // Tree center is at 50%, 42% — exclude a radius around it
    const treeX = 50;
    const treeY = 42;
    const dist = Math.sqrt(Math.pow(x - treeX, 2) + Math.pow(y - treeY, 2));
    if (dist < 12) return;

    const types: GardenDecoration["type"][] = ["flower", "butterfly", "tree-decoration"];
    const type = types[Math.floor(Math.random() * types.length)];
    addDecoration({ id: `dec-${Date.now()}`, type, x, y, unlockedAt: Date.now() });
    collectReward("garden-reward");
  };

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">The Little Garden</h1>
        <p className="text-text-muted">
          An enchanted garden. It begins with one glowing seed. Help it grow.
        </p>
      </div>

      {showReward && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 py-3 bg-gold-300/10 border border-gold-300/30 rounded-xl text-gold-700 text-sm flex items-center gap-2"
        >
          <Sparkles size={16} /> A flower bloomed from a puzzle you solved!
        </motion.div>
      )}

      <div
        ref={gardenContainerRef}
        onClick={handleGardenTap}
        onTouchStart={handleGardenTap}
        className="bg-gradient-to-b from-lavender-100/30 via-white/10 to-rose-300/20 rounded-2xl border border-white/20 p-6 min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden cursor-pointer"
      >
        <div className="z-10 flex flex-col items-center gap-4 py-8">
          <div
            className="relative"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
          >
            <div className={`w-24 h-24 rounded-full bg-yellow-300/20 border border-yellow-400 flex items-center justify-center shadow-[0_0_30px_rgba(232,207,145,0.5)] animate-pulse`}
              style={{ animationDuration: "3s" }}
            >
              <span className="text-6xl">{SEED_STAGES[Math.min(seedGrowthStage, 4)]}</span>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-2 bg-green-400/60 rounded-full blur-sm" />
          </div>
          <p className="text-text-primary font-medium">
            Our Love Tree — stage {seedGrowthStage} of 5
          </p>
          {seedGrowthStage === 0 && (
            <p className="text-text-muted text-sm">A gentle invitation to help the garden grow.</p>
          )}
        </div>

        {decorations.map((d) => (
          <motion.div
            key={d.id}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute"
            style={{ left: `${d.x}%`, top: `${d.y}%` }}
          >
            {d.type === "flower" && <span className="drop-shadow-lg">🌸</span>}
            {d.type === "butterfly" && <span className="drop-shadow-lg">🦋</span>}
            {d.type === "tree-decoration" && <Sparkles size={24} fill="#E8CF91" className="drop-shadow-lg" />}
          </motion.div>
        ))}
      </div>

      <div className="grid gap-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            growSeed();
            discoverStar("garden-visited");
            collectReward("garden");
          }}
          className="px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-text-primary hover:bg-white/20 transition-colors flex items-center gap-2"
        >
          <Plus size={18} /> Tend the garden
        </button>
      </div>

      <div className="bg-galaxy-800/60 border border-white/10 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <Heart size={18} className="text-rose-400" />
          <h3 className="text-sm font-medium text-text-primary">Our Love Tree — your messages</h3>
        </div>
        <div className="space-y-3">
          {treeMessages.length === 0 && (
            <p className="text-text-muted text-sm italic">
              The tree is waiting for your first message.
            </p>
          )}
          {treeMessages.map((msg, i) => (
            <TreeMessageItem
              key={i}
              message={msg}
              index={i}
              editing={editingIndex === i}
              onEdit={(idx) => setEditingIndex(idx)}
              onDelete={(idx) => deleteTreeMessage(idx)}
              onSave={handleSaveMessage}
              onCancel={() => setEditingIndex(null)}
            />
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Write a message to the tree…"
            className="w-full px-3 py-2 bg-galaxy-950 border border-white/10 rounded-lg text-text-primary focus:border-rose-300 outline-none"
          />
          <button
            onClick={() => {
              if (!newMessage.trim()) return;
              addTreeMessage(newMessage);
              setNewMessage("");
            }}
            className="w-full py-2 bg-text-primary text-galaxy-950 rounded-lg font-semibold"
          >
            Hang on the tree
          </button>
        </div>
      </div>
    </div>
  );
}
