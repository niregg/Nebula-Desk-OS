"use client";

import React, { useState } from "react";
import { Check, Plus, RefreshCw, Trash2 } from "lucide-react";
import { galaxyAudio } from "@/lib/galaxy-audio";

export interface QuestItemDTO {
  id: string;
  title: string;
  xpReward: number;
  completed: boolean;
}

interface QuestLogAppProps {
  quests: QuestItemDTO[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onAddQuest: (title: string) => Promise<void>;
  onToggleQuest: (id: string, completed: boolean) => Promise<void>;
  onDeleteQuest: (id: string) => Promise<void>;
}

export function QuestLogApp({
  quests,
  loading,
  error,
  onRetry,
  onAddQuest,
  onToggleQuest,
  onDeleteQuest,
}: QuestLogAppProps) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || submitting) return;
    galaxyAudio.playUiClick(640);
    setSubmitting(true);
    try {
      await onAddQuest(trimmed);
      setTitle("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          placeholder="Tambah quest fokus baru..."
          aria-label="Judul quest baru"
          className="pixel-bevel-inset flex-1 px-2.5 py-1.5 text-xs font-mono text-[#F5F0FF] placeholder:text-[#8B7FB8] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
        />
        <button
          type="submit"
          disabled={submitting || !title.trim()}
          className="pixel-btn px-3 py-1.5 font-pixel text-[10px] text-[#5EEAD4] flex items-center gap-1 disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>ADD</span>
        </button>
      </form>

      {/* 4-State Content Area */}
      <div className="pixel-bevel-inset p-2.5 min-h-[180px] max-h-[240px] overflow-y-auto space-y-1.5">
        {loading ? (
          <div className="space-y-2" aria-label="Memuat daftar quest">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-9 bg-[#1E173D] animate-pulse border border-[#6D4AFF]/20"
              />
            ))}
          </div>
        ) : error ? (
          <div className="h-[156px] flex flex-col items-center justify-center text-center gap-2 px-3">
            <p className="text-xs font-mono text-[#FCA5A5]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="pixel-btn px-3 py-1.5 font-pixel text-[10px] text-[#5EEAD4] flex items-center gap-1.5"
            >
              <RefreshCw className="w-3 h-3" />
              <span>RETRY</span>
            </button>
          </div>
        ) : quests.length === 0 ? (
          <div className="h-[156px] flex flex-col items-center justify-center text-center px-3">
            <p className="font-pixel text-[11px] text-[#C084FC] mb-1">
              NO ACTIVE QUESTS
            </p>
            <p className="text-xs font-mono text-[#A79BC9]">
              Tambahkan misi fokus pertamamu di atas untuk mulai mengumpulkan XP.
            </p>
          </div>
        ) : (
          quests.map((q) => (
            <div
              key={q.id}
              className="flex items-center justify-between gap-2 bg-[#1A1336] border border-[#6D4AFF]/30 px-2.5 py-2"
            >
              <button
                type="button"
                onClick={() => {
                  galaxyAudio.playUiClick(q.completed ? 420 : 720);
                  void onToggleQuest(q.id, !q.completed);
                }}
                className="flex items-center gap-2.5 min-w-0 flex-1 text-left"
              >
                <span
                  className={`w-4 h-4 shrink-0 flex items-center justify-center border ${
                    q.completed
                      ? "bg-[#5EEAD4] border-[#5EEAD4] text-[#080612]"
                      : "border-[#A855F7] bg-[#0B0817]"
                  }`}
                >
                  {q.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span
                  className={`text-xs font-mono truncate ${
                    q.completed ? "line-through text-[#8B7FB8]" : "text-[#F5F0FF]"
                  }`}
                >
                  {q.title}
                </span>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-pixel text-[#FDE047] tabular-nums">
                  +{q.xpReward}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    galaxyAudio.playUiClick(340);
                    void onDeleteQuest(q.id);
                  }}
                  aria-label={`Hapus quest ${q.title}`}
                  className="text-[#C4B5FD] hover:text-[#FCA5A5] p-0.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
