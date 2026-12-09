"use client";

import React from "react";
import { Save } from "lucide-react";
import { galaxyAudio } from "@/lib/galaxy-audio";

interface StarNotesAppProps {
  content: string;
  saving: boolean;
  savedLabel: string;
  onChange: (value: string) => void;
  onSave: () => Promise<void>;
}

export function StarNotesApp({
  content,
  saving,
  savedLabel,
  onChange,
  onSave,
}: StarNotesAppProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-[10px] font-pixel text-[#C4B5FD]">
        <span className="tabular-nums">{content.length} / 10000 chars</span>
        <span className="text-[#5EEAD4]">{saving ? "Saving..." : savedLabel}</span>
      </div>

      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        maxLength={10000}
        rows={8}
        placeholder="Tulis ide, log belajar, atau catatan galaksi di sini..."
        aria-label="Star Notes"
        className="pixel-bevel-inset w-full p-3 text-xs font-mono leading-relaxed text-[#F5F0FF] placeholder:text-[#8B7FB8] resize-y focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
      />

      <div className="flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={() => {
            galaxyAudio.playUiClick(620);
            void onSave();
          }}
          className="pixel-btn px-3 py-1.5 font-pixel text-[10px] text-[#5EEAD4] flex items-center gap-1.5 disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>SAVE NOTE</span>
        </button>
      </div>
    </div>
  );
}
