"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Eye,
  EyeOff,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { GalaxyBackdrop } from "@/components/pixel/PixelArtScenes";
import {
  PixelClockIcon,
  PixelNotesIcon,
  PixelPaintIcon,
  PixelQuestIcon,
  PixelSynthIcon,
  PixelSystemIcon,
} from "@/components/pixel/PixelIcons";
import { RetroWindow } from "@/components/os/RetroWindow";
import { BiosBootOverlay } from "@/components/os/BiosBootOverlay";
import { PomodoroApp } from "@/components/apps/PomodoroApp";
import { GalaxySynthApp } from "@/components/apps/GalaxySynthApp";
import { QuestItemDTO, QuestLogApp } from "@/components/apps/QuestLogApp";
import { StarNotesApp } from "@/components/apps/StarNotesApp";
import { CosmicPaintApp } from "@/components/apps/CosmicPaintApp";
import { AuthUserDTO, SystemModal, ThemePreset } from "@/components/apps/SystemModal";
import { galaxyAudio } from "@/lib/galaxy-audio";

type AppId = "pomodoro" | "synth" | "quests" | "notes" | "paint" | "system";

interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  position: { x: number; y: number };
  zIndex: number;
  widthClass: string;
}

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  pomodoro: {
    id: "pomodoro",
    title: "POMODORO.EXE",
    isOpen: true,
    position: { x: 118, y: 24 },
    zIndex: 14,
    widthClass: "md:w-[400px]",
  },
  synth: {
    id: "synth",
    title: "GALAXY_SYNTH.EXE",
    isOpen: true,
    position: { x: 544, y: 24 },
    zIndex: 13,
    widthClass: "md:w-[356px]",
  },
  quests: {
    id: "quests",
    title: "QUEST_LOG.EXE",
    isOpen: true,
    position: { x: 924, y: 24 },
    zIndex: 12,
    widthClass: "md:w-[460px]",
  },
  notes: {
    id: "notes",
    title: "STAR_NOTES.TXT",
    isOpen: true,
    position: { x: 924, y: 344 },
    zIndex: 11,
    widthClass: "md:w-[460px]",
  },
  paint: {
    id: "paint",
    title: "COSMIC_PAINT.EXE",
    isOpen: false,
    position: { x: 520, y: 120 },
    zIndex: 16,
    widthClass: "md:w-[360px]",
  },
  system: {
    id: "system",
    title: "SYSTEM.EXE",
    isOpen: false,
    position: { x: 480, y: 140 },
    zIndex: 15,
    widthClass: "md:w-[370px]",
  },
};

const DEFAULT_GUEST_QUESTS: QuestItemDTO[] = [
  { id: "g-1", title: "Selesaikan 1 sesi Cosmic Focus (25m)", xpReward: 50, completed: false },
  { id: "g-2", title: "Nyalakan RAIN SYNTH & rapikan workspace", xpReward: 25, completed: true },
];

const LS_QUESTS = "nebuladesk_quests_v1";
const LS_NOTES = "nebuladesk_notes_v1";
const LS_XP = "nebuladesk_xp_v1";

export function NebulaDesktop() {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(INITIAL_WINDOWS);
  const [activeId, setActiveId] = useState<AppId>("pomodoro");
  const topZRef = useRef(20);

  const [crtEnabled, setCrtEnabled] = useState(true);
  const [muted, setMuted] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [themePreset, setThemePreset] = useState<ThemePreset>("galaxy");
  const [bgPosY, setBgPosY] = useState(72);
  const [rpgToast, setRpgToast] = useState<string | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [clockText, setClockText] = useState("00:00");

  const showRpgToast = useCallback((msg: string) => {
    setRpgToast(msg);
    window.setTimeout(() => {
      setRpgToast((cur) => (cur === msg ? null : cur));
    }, 3200);
  }, []);

  // Data & Cloud/Guest State
  const [user, setUser] = useState<AuthUserDTO | null>(null);
  const [serverMode, setServerMode] = useState<"cloud" | "guest">("guest");
  const [stardust, setStardust] = useState(125);
  const [sessionsToday, setSessionsToday] = useState(0);
  const [focusMinutesToday, setFocusMinutesToday] = useState(0);
  const [quests, setQuests] = useState<QuestItemDTO[]>([]);
  const [questsLoading, setQuestsLoading] = useState(true);
  const [questsError, setQuestsError] = useState<string | null>(null);
  const [noteContent, setNoteContent] = useState("");
  const [noteSaving, setNoteSaving] = useState(false);
  const [noteSavedLabel, setNoteSavedLabel] = useState("Local ready");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const t = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(t);
  }, []);

  const loadLocalGuestData = useCallback(() => {
    setQuestsLoading(true);
    setQuestsError(null);
    try {
      const rawQ = window.localStorage.getItem(LS_QUESTS);
      setQuests(rawQ ? (JSON.parse(rawQ) as QuestItemDTO[]) : DEFAULT_GUEST_QUESTS);
      const rawN = window.localStorage.getItem(LS_NOTES);
      setNoteContent(rawN ?? "Log Kosmik:\n- Fokus 25 menit, lalu minum air putih.\n");
      const rawXp = window.localStorage.getItem(LS_XP);
      if (rawXp) setStardust(Number(rawXp) || 125);
      setNoteSavedLabel("Guest local");
    } finally {
      setQuestsLoading(false);
    }
  }, []);

  const loadCloudUserData = useCallback(async () => {
    setQuestsLoading(true);
    setQuestsError(null);
    try {
      const [qRes, nRes] = await Promise.all([fetch("/api/quests"), fetch("/api/notes")]);
      if (!qRes.ok) throw new Error("Gagal memuat quest dari cloud");
      const qData = (await qRes.json()) as { quests: QuestItemDTO[] };
      setQuests(qData.quests);

      if (nRes.ok) {
        const nData = (await nRes.json()) as { content: string };
        setNoteContent(nData.content);
        setNoteSavedLabel("Cloud synced");
      }
    } catch (err) {
      setQuestsError(err instanceof Error ? err.message : "Gagal memuat data");
    } finally {
      setQuestsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) throw new Error("Health check failed");
        const data = (await res.json()) as {
          user: AuthUserDTO | null;
          mode: "cloud" | "guest";
        };
        if (cancelled) return;
        setServerMode(data.mode);
        if (data.user) {
          setUser(data.user);
          setStardust(data.user.stardust);
          await loadCloudUserData();
          return;
        }
      } catch {
        // Fallback smoothly to local guest mode
      }
      if (!cancelled) loadLocalGuestData();
    }
    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, [loadCloudUserData, loadLocalGuestData]);

  const focusWindow = (id: AppId) => {
    setZenMode(false);
    const next = topZRef.current + 1;
    topZRef.current = next;
    setWindows((w) => ({
      ...w,
      [id]: { ...w[id], isOpen: true, zIndex: next },
    }));
    setActiveId(id);
  };

  const closeWindow = (id: AppId) => {
    galaxyAudio.playUiClick(360);
    setWindows((w) => ({
      ...w,
      [id]: { ...w[id], isOpen: false },
    }));
  };

  const moveWindow = (id: AppId, pos: { x: number; y: number }) => {
    setWindows((w) => ({
      ...w,
      [id]: { ...w[id], position: pos },
    }));
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    galaxyAudio.setMuted(next);
    if (!next) galaxyAudio.playUiClick(600);
  };

  const handleAddQuest = async (title: string) => {
    if (user) {
      const res = await fetch("/api/quests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, xpReward: 25 }),
      });
      if (res.ok) {
        const data = (await res.json()) as { quest: QuestItemDTO };
        setQuests((prev) => [data.quest, ...prev]);
      }
      return;
    }

    const nextQuest: QuestItemDTO = {
      id: `g-${Date.now()}`,
      title,
      xpReward: 25,
      completed: false,
    };
    setQuests((prev) => {
      const updated = [nextQuest, ...prev];
      window.localStorage.setItem(LS_QUESTS, JSON.stringify(updated));
      return updated;
    });
  };

  const handleToggleQuest = async (id: string, completed: boolean) => {
    if (user) {
      const res = await fetch(`/api/quests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed }),
      });
      if (res.ok) {
        const data = (await res.json()) as { quest: QuestItemDTO; stardustDelta: number };
        setQuests((prev) => prev.map((q) => (q.id === id ? data.quest : q)));
        if (data.stardustDelta > 0) {
          setStardust((xp) => xp + data.stardustDelta);
          showRpgToast(`QUEST CLEAR! +${data.stardustDelta} STARDUST XP`);
        }
      }
      return;
    }

    setQuests((prev) => {
      const target = prev.find((q) => q.id === id);
      if (target && !target.completed && completed) {
        setStardust((xp) => {
          const nextXp = xp + target.xpReward;
          window.localStorage.setItem(LS_XP, String(nextXp));
          return nextXp;
        });
        showRpgToast(`QUEST CLEAR! +${target.xpReward} STARDUST XP`);
      }
      const updated = prev.map((q) => (q.id === id ? { ...q, completed } : q));
      window.localStorage.setItem(LS_QUESTS, JSON.stringify(updated));
      return updated;
    });
  };

  const handleDeleteQuest = async (id: string) => {
    if (user) {
      const res = await fetch(`/api/quests/${id}`, { method: "DELETE" });
      if (res.ok) {
        setQuests((prev) => prev.filter((q) => q.id !== id));
      }
      return;
    }

    setQuests((prev) => {
      const updated = prev.filter((q) => q.id !== id);
      window.localStorage.setItem(LS_QUESTS, JSON.stringify(updated));
      return updated;
    });
  };

  const handleSessionComplete = useCallback(
    async (mode: "focus" | "break", durationSecs: number) => {
      if (mode === "focus") {
        setSessionsToday((c) => c + 1);
        setFocusMinutesToday((m) => m + Math.round(durationSecs / 60));
      }

      if (user) {
        const res = await fetch("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode, durationSecs }),
        });
        if (res.ok) {
          const data = (await res.json()) as { stardust: number };
          setStardust(data.stardust);
        }
        showRpgToast(
          mode === "focus"
            ? "COSMIC FOCUS COMPLETE! TAKE A BREAK :3c"
            : "BREAK OVER! READY FOR NEXT ORBIT"
        );
        return;
      }

      const earned = mode === "focus" ? 50 : 5;
      setStardust((xp) => {
        const nextXp = xp + earned;
        window.localStorage.setItem(LS_XP, String(nextXp));
        return nextXp;
      });
      showRpgToast(
        mode === "focus"
          ? `COSMIC FOCUS COMPLETE! +${earned} XP`
          : `RECHARGED! +${earned} XP`
      );
    },
    [user, showRpgToast]
  );

  const handleSaveNote = async () => {
    setNoteSaving(true);
    try {
      if (user) {
        const res = await fetch("/api/notes", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: noteContent }),
        });
        if (res.ok) setNoteSavedLabel("Cloud saved");
      } else {
        window.localStorage.setItem(LS_NOTES, noteContent);
        setNoteSavedLabel("Saved locally");
      }
    } finally {
      setNoteSaving(false);
    }
  };

  const handleAuthSuccess = (loggedUser: AuthUserDTO) => {
    setUser(loggedUser);
    setStardust(loggedUser.stardust);
    void loadCloudUserData();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    loadLocalGuestData();
  };

  const desktopIcons: Array<{
    id: AppId;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: "pomodoro", label: "POMODORO", icon: <PixelClockIcon /> },
    { id: "synth", label: "SYNTH", icon: <PixelSynthIcon /> },
    { id: "quests", label: "QUESTS", icon: <PixelQuestIcon /> },
    { id: "notes", label: "NOTES", icon: <PixelNotesIcon /> },
    { id: "paint", label: "PAINT", icon: <PixelPaintIcon /> },
    { id: "system", label: "SYSTEM", icon: <PixelSystemIcon /> },
  ];

  const themeFilterClass =
    themePreset === "synthwave"
      ? "hue-rotate-[18deg] saturate-125"
      : themePreset === "emerald"
        ? "hue-rotate-[-115deg] saturate-110"
        : "";

  return (
    <div className={`pixel-cursor relative min-h-screen md:h-screen md:overflow-hidden flex flex-col justify-between pb-14 ${themeFilterClass}`}>
      <BiosBootOverlay />
      <GalaxyBackdrop bgPosY={bgPosY} />
      {crtEnabled && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 crt-scanlines opacity-55" />
      )}
      {rpgToast && (
        <div
          role="status"
          className="fixed bottom-14 right-4 z-50 pixel-bevel bg-[#1E173D] px-4 py-2.5 font-pixel text-[11px] text-[#5EEAD4] border-2 border-[#C084FC]"
        >
          &gt; {rpgToast}
        </div>
      )}

      {/* Main Desktop Area (pointer-events-none on desktop so room hotspots & pan work cleanly) */}
      <main className="relative z-10 flex-1 p-3 sm:p-5 select-none md:pointer-events-none">
        {/* Desktop Icon Rail (3x2 grid on mobile, vertical rail on desktop) */}
        <nav
          aria-label="Desktop Shortcuts"
          className="pointer-events-auto grid grid-cols-3 md:flex md:flex-col gap-2.5 mb-4 md:mb-0 md:w-20"
        >
          {desktopIcons.map((item) => {
            const open = windows[item.id].isOpen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  galaxyAudio.playUiClick(560);
                  focusWindow(item.id);
                }}
                className={`group p-2 flex flex-col items-center justify-center gap-1.5 w-full md:min-w-[72px] rounded-none transition-colors ${
                  open && activeId === item.id
                    ? "bg-[#6D28D9]/45 border border-[#C084FC]/70"
                    : "bg-[#141028]/60 md:bg-transparent border border-[#6D4AFF]/30 md:border-transparent hover:bg-[#3B1D7A]/35 hover:border-[#7C5CFF]/40"
                }`}
              >
                <span className="pixel-bevel p-2 bg-[#1A1336]/90 group-hover:scale-105 transition-transform">
                  {item.icon}
                </span>
                <span className="font-pixel text-[9px] tracking-tight text-[#F5F0FF] drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Window Canvas (Stacked on mobile, free-draggable on md+) */}
        {zenMode ? (
          <div className="pointer-events-auto hidden md:inline-flex items-center gap-2 pixel-bevel bg-[#141028]/85 px-3 py-1.5 font-pixel text-[10px] text-[#C4B5FD] mt-2">
            <span className="text-[#5EEAD4]">&gt;</span>
            <span>ZEN MODE — DRAG BACKGROUND TO LOOK AROUND</span>
          </div>
        ) : (
          <div className="flex flex-col gap-4 md:block">
          <RetroWindow
            {...windows.pomodoro}
            isActive={activeId === "pomodoro"}
            onFocus={() => focusWindow("pomodoro")}
            onClose={() => closeWindow("pomodoro")}
            onMinimize={() => closeWindow("pomodoro")}
            onMove={(pos) => moveWindow("pomodoro", pos)}
          >
            <PomodoroApp
              stardust={stardust}
              sessionsToday={sessionsToday}
              focusMinutesToday={focusMinutesToday}
              onSessionComplete={handleSessionComplete}
            />
          </RetroWindow>

          <RetroWindow
            {...windows.synth}
            isActive={activeId === "synth"}
            onFocus={() => focusWindow("synth")}
            onClose={() => closeWindow("synth")}
            onMinimize={() => closeWindow("synth")}
            onMove={(pos) => moveWindow("synth", pos)}
          >
            <GalaxySynthApp />
          </RetroWindow>

          <RetroWindow
            {...windows.quests}
            isActive={activeId === "quests"}
            onFocus={() => focusWindow("quests")}
            onClose={() => closeWindow("quests")}
            onMinimize={() => closeWindow("quests")}
            onMove={(pos) => moveWindow("quests", pos)}
          >
            <QuestLogApp
              quests={quests}
              loading={questsLoading}
              error={questsError}
              onRetry={() => (user ? void loadCloudUserData() : loadLocalGuestData())}
              onAddQuest={handleAddQuest}
              onToggleQuest={handleToggleQuest}
              onDeleteQuest={handleDeleteQuest}
            />
          </RetroWindow>

          <RetroWindow
            {...windows.notes}
            isActive={activeId === "notes"}
            onFocus={() => focusWindow("notes")}
            onClose={() => closeWindow("notes")}
            onMinimize={() => closeWindow("notes")}
            onMove={(pos) => moveWindow("notes", pos)}
          >
            <StarNotesApp
              content={noteContent}
              saving={noteSaving}
              savedLabel={noteSavedLabel}
              onChange={(val) => {
                setNoteContent(val);
                setNoteSavedLabel("Unsaved");
              }}
              onSave={handleSaveNote}
            />
          </RetroWindow>

          <RetroWindow
            {...windows.paint}
            isActive={activeId === "paint"}
            onFocus={() => focusWindow("paint")}
            onClose={() => closeWindow("paint")}
            onMinimize={() => closeWindow("paint")}
            onMove={(pos) => moveWindow("paint", pos)}
          >
            <CosmicPaintApp />
          </RetroWindow>

          <RetroWindow
            {...windows.system}
            isActive={activeId === "system"}
            onFocus={() => focusWindow("system")}
            onClose={() => closeWindow("system")}
            onMinimize={() => closeWindow("system")}
            onMove={(pos) => moveWindow("system", pos)}
          >
            <SystemModal
              user={user}
              serverMode={serverMode}
              crtEnabled={crtEnabled}
              muted={muted}
              themePreset={themePreset}
              bgPosY={bgPosY}
              onChangeBgPosY={setBgPosY}
              onChangeTheme={setThemePreset}
              onToggleCrt={() => setCrtEnabled((v) => !v)}
              onToggleMute={handleToggleMute}
              onAuthSuccess={handleAuthSuccess}
              onLogout={handleLogout}
            />
          </RetroWindow>
          </div>
        )}
      </main>

      {/* RPG Start Menu Popup (inspired by Image 3) */}
      {startMenuOpen && (
        <div className="fixed bottom-12 left-2.5 z-40 w-52 pixel-bevel bg-[#1B123A] p-2 space-y-1">
          <div className="px-2 py-1 border-b border-[#6D4AFF]/40 font-pixel text-[10px] text-[#5EEAD4]">
            COMMAND MENU
          </div>
          {desktopIcons.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                galaxyAudio.playUiClick(580);
                focusWindow(item.id);
                setStartMenuOpen(false);
              }}
              className="w-full px-2.5 py-1.5 flex items-center gap-2 text-left font-pixel text-[10px] text-[#F5F0FF] hover:bg-[#6D28D9]/60"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(480);
              setWindows(INITIAL_WINDOWS);
              setStartMenuOpen(false);
            }}
            className="w-full px-2.5 py-1.5 border-t border-[#6D4AFF]/40 text-left font-pixel text-[10px] text-[#C084FC] hover:bg-[#6D28D9]/60"
          >
            &gt; RESET LAYOUT
          </button>
        </div>
      )}

      {/* Retro OS Taskbar (inspired by Image 2 & Image 3) */}
      <footer className="fixed bottom-0 inset-x-0 z-30 h-11 bg-[#141028] border-t-2 border-[#7C5CFF]/70 px-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(620);
              setStartMenuOpen((o) => !o);
            }}
            className={`pixel-btn px-2.5 py-1 font-pixel text-[10px] text-[#5EEAD4] shrink-0 ${
              startMenuOpen ? "!bg-[#6D28D9]" : ""
            }`}
          >
            NEBULA_OS
          </button>

          {(Object.values(windows) as WindowState[]).map((win) =>
            win.isOpen ? (
              <button
                key={win.id}
                type="button"
                onClick={() => focusWindow(win.id)}
                className={`pixel-btn px-2.5 py-1 font-pixel text-[10px] shrink-0 hidden sm:inline-flex ${
                  activeId === win.id
                    ? "!bg-[#3B1D7A] text-[#F5F0FF] ring-1 ring-[#A855F7]"
                    : "text-[#C4B5FD]"
                }`}
              >
                {win.title}
              </button>
            ) : null
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="pixel-bevel-inset px-2 py-0.5 font-pixel text-[10px] text-[#FDE047] flex items-center gap-1 tabular-nums">
            <Sparkles className="w-3 h-3" />
            <span>{stardust}</span>
          </span>

          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(500);
              setZenMode((z) => !z);
            }}
            aria-label={zenMode ? "Exit Zen Mode" : "Enter Zen Mode"}
            title={zenMode ? "Tampilkan Window" : "Zen Mode (Lihat Room)"}
            className={`pixel-btn p-1.5 ${zenMode ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"}`}
          >
            {zenMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            className="pixel-btn p-1.5 text-[#C4B5FD]"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <span className="pixel-bevel-inset px-2.5 py-0.5 font-pixel text-[11px] text-[#5EEAD4] tabular-nums">
            {clockText}
          </span>
        </div>
      </footer>
    </div>
  );
}
