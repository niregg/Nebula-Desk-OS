"use client";

import React, { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Sparkles } from "lucide-react";
import { SpaceCatCompanion } from "@/components/pixel/PixelArtScenes";
import { galaxyAudio } from "@/lib/galaxy-audio";

type TimerMode = "focus" | "break";

interface PomodoroAppProps {
  stardust: number;
  sessionsToday: number;
  focusMinutesToday: number;
  onSessionComplete: (mode: TimerMode, durationSecs: number) => void;
}

const PRESETS: Array<{ label: string; mode: TimerMode; secs: number }> = [
  { label: "FOCUS 25M", mode: "focus", secs: 25 * 60 },
  { label: "BREAK 5M", mode: "break", secs: 5 * 60 },
  { label: "ORBIT 50M", mode: "focus", secs: 50 * 60 },
];

export function formatClock(totalSecs: number): string {
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  return [hrs, mins, secs].map((v) => String(v).padStart(2, "0")).join(":");
}

export function PomodoroApp({
  stardust,
  sessionsToday,
  focusMinutesToday,
  onSessionComplete,
}: PomodoroAppProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [remaining, setRemaining] = useState(PRESETS[0].secs);
  const [running, setRunning] = useState(false);

  const activePreset = PRESETS[presetIdx];
  const progressPct = Math.round(
    ((activePreset.secs - remaining) / activePreset.secs) * 100
  );

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.title = running
      ? `[${formatClock(remaining)}] NebulaDesk OS`
      : "NebulaDesk OS — Cozy Retro Galaxy Focus Workspace";
  }, [running, remaining]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setRunning(false);
          galaxyAudio.playCompleteChime();
          onSessionComplete(activePreset.mode, activePreset.secs);
          return activePreset.secs;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, activePreset, onSessionComplete]);

  const selectPreset = (idx: number) => {
    galaxyAudio.playUiClick(520);
    setRunning(false);
    setPresetIdx(idx);
    setRemaining(PRESETS[idx].secs);
  };

  const toggleRun = () => {
    galaxyAudio.playUiClick(running ? 440 : 680);
    setRunning((r) => !r);
  };

  const resetTimer = () => {
    galaxyAudio.playUiClick(380);
    setRunning(false);
    setRemaining(activePreset.secs);
  };

  const companionMsg =
    activePreset.mode === "break"
      ? "take breaks! drink water, rest your eyes :3c"
      : running
        ? "deep orbit engaged. stay steady, cosmic traveler."
        : "ready when you are. pick a quest & press start.";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => selectPreset(idx)}
              className={`pixel-btn px-2.5 py-1 font-pixel text-[10px] ${
                presetIdx === idx
                  ? "!bg-[#6D28D9] text-[#5EEAD4]"
                  : "text-[#C4B5FD]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 text-xs font-pixel text-[#FDE047] tabular-nums shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{stardust} XP</span>
        </div>
      </div>

      {/* CRT Readout */}
      <div className="pixel-bevel-inset p-4 text-center">
        <div className="text-[11px] font-pixel uppercase tracking-widest text-[#C084FC] mb-1">
          {activePreset.mode === "focus" ? "COSMIC FOCUS" : "RECHARGE BREAK"}
        </div>
        <div
          data-testid="pomodoro-clock"
          className="font-pixel text-3xl sm:text-4xl font-bold tracking-wider text-[#5EEAD4] tabular-nums"
        >
          {formatClock(remaining)}
        </div>
        <div className="mt-3 h-2.5 w-full bg-[#080612] border border-[#6D4AFF]/50 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#5EEAD4] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Tactile Controls */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={toggleRun}
          className="col-span-2 pixel-btn py-2 px-3 flex items-center justify-center gap-2 font-pixel text-xs text-[#F5F0FF]"
        >
          {running ? <Pause className="w-4 h-4 text-[#5EEAD4]" /> : <Play className="w-4 h-4 text-[#5EEAD4]" />}
          <span>{running ? "PAUSE" : "START"}</span>
        </button>
        <button
          type="button"
          onClick={resetTimer}
          aria-label="Reset timer"
          className="pixel-btn py-2 px-3 flex items-center justify-center gap-1.5 font-pixel text-xs text-[#C4B5FD]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>RESET</span>
        </button>
      </div>

      <SpaceCatCompanion mode={activePreset.mode} message={companionMsg} />

      <div className="flex items-center justify-between text-[10px] font-pixel text-[#A79BC9] px-0.5 tabular-nums">
        <span>Sessions today: {sessionsToday}</span>
        <span>Focus time: {focusMinutesToday}m</span>
      </div>
    </div>
  );
}
