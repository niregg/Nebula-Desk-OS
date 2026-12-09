"use client";

import React, { useState } from "react";
import { Cloud, LogOut, Monitor, ShieldCheck, Volume2, VolumeX } from "lucide-react";
import { galaxyAudio } from "@/lib/galaxy-audio";

export interface AuthUserDTO {
  id: string;
  email: string;
  username: string;
  stardust: number;
}

export type ThemePreset = "galaxy" | "synthwave" | "emerald";

interface SystemModalProps {
  user: AuthUserDTO | null;
  serverMode: "cloud" | "guest";
  crtEnabled: boolean;
  muted: boolean;
  themePreset: ThemePreset;
  bgPosY: number;
  onChangeBgPosY: (y: number) => void;
  onChangeTheme: (theme: ThemePreset) => void;
  onToggleCrt: () => void;
  onToggleMute: () => void;
  onAuthSuccess: (user: AuthUserDTO) => void;
  onLogout: () => Promise<void>;
}

export function SystemModal({
  user,
  serverMode,
  crtEnabled,
  muted,
  themePreset,
  bgPosY,
  onChangeBgPosY,
  onChangeTheme,
  onToggleCrt,
  onToggleMute,
  onAuthSuccess,
  onLogout,
}: SystemModalProps) {
  const [authTab, setAuthTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const endpoint = authTab === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        authTab === "login" ? { email, password } : { email, username, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { user?: AuthUserDTO; error?: string };
      if (!res.ok || !data.user) {
        setError(data.error ?? "Autentikasi gagal");
        return;
      }
      galaxyAudio.playCompleteChime();
      onAuthSuccess(data.user);
      setPassword("");
    } catch {
      setError("Gagal terhubung ke server");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Display & Audio Toggles */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            galaxyAudio.playUiClick(520);
            onToggleCrt();
          }}
          className="pixel-btn p-2 flex items-center justify-between text-xs font-mono"
        >
          <span className="flex items-center gap-1.5">
            <Monitor className="w-3.5 h-3.5 text-[#C084FC]" />
            <span>CRT</span>
          </span>
          <span className={crtEnabled ? "text-[#5EEAD4]" : "text-[#8B7FB8]"}>
            {crtEnabled ? "ON" : "OFF"}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          className="pixel-btn p-2 flex items-center justify-between text-xs font-mono"
        >
          <span className="flex items-center gap-1.5">
            {muted ? (
              <VolumeX className="w-3.5 h-3.5 text-[#FCA5A5]" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#5EEAD4]" />
            )}
            <span>SFX</span>
          </span>
          <span className={!muted ? "text-[#5EEAD4]" : "text-[#FCA5A5]"}>
            {!muted ? "ON" : "MUTE"}
          </span>
        </button>
      </div>

      {/* Theme Presets & Wallpaper Framing */}
      <div className="pixel-bevel-inset p-2 space-y-2">
        <div className="font-pixel text-[9px] text-[#C084FC]">THEME PALETTE</div>
        <div className="grid grid-cols-3 gap-1.5">
          {(
            [
              { id: "galaxy", label: "GALAXY" },
              { id: "synthwave", label: "SYNTH" },
              { id: "emerald", label: "CRT" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                galaxyAudio.playUiClick(580);
                onChangeTheme(t.id);
              }}
              className={`pixel-btn py-1 font-pixel text-[9px] ${
                themePreset === t.id ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <label className="flex items-center justify-between gap-2 pt-1 text-[10px] font-mono text-[#C4B5FD]">
          <span className="font-pixel text-[9px] text-[#C084FC] shrink-0">BG Y-POS</span>
          <input
            type="range"
            min={0}
            max={100}
            value={bgPosY}
            onChange={(e) => onChangeBgPosY(Number(e.target.value))}
            aria-label="Wallpaper vertical position"
            className="pixel-slider flex-1 cursor-pointer"
          />
          <span className="tabular-nums w-8 text-right">{bgPosY}%</span>
        </label>
      </div>

      {/* Cloud Sync / Auth */}
      <div className="pixel-bevel-inset p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="font-pixel text-[10px] text-[#C084FC] flex items-center gap-1.5">
            <Cloud className="w-3.5 h-3.5" />
            <span>CLOUD SYNC</span>
          </span>
          <span
            className={`text-[10px] font-mono px-1.5 py-0.5 border ${
              serverMode === "cloud"
                ? "border-[#5EEAD4]/50 text-[#5EEAD4]"
                : "border-[#A855F7]/50 text-[#C4B5FD]"
            }`}
          >
            {serverMode === "cloud" ? "POSTGRES READY" : "GUEST LOCAL"}
          </span>
        </div>

        {user ? (
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#F5F0FF]">
              Signed in as <strong className="text-[#5EEAD4]">{user.username}</strong>
              <div className="text-[11px] text-[#A79BC9]">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={() => void onLogout()}
              className="pixel-btn w-full py-1.5 font-pixel text-[10px] text-[#FCA5A5] flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>LOGOUT</span>
            </button>
          </div>
        ) : serverMode === "guest" ? (
          <p className="text-xs font-mono text-[#C4B5FD] leading-relaxed">
            Berjalan dalam <strong>Guest Mode</strong> (tersimpan otomatis di browser). Untuk
            mengaktifkan Cloud Sync antar perangkat di Netlify, isi{" "}
            <code className="text-[#5EEAD4]">DATABASE_URL</code> &amp;{" "}
            <code className="text-[#5EEAD4]">AUTH_SECRET</code> di Environment Variables.
          </p>
        ) : (
          <form onSubmit={handleAuthSubmit} className="space-y-2">
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setAuthTab("login")}
                className={`pixel-btn py-1 font-pixel text-[10px] ${
                  authTab === "login" ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"
                }`}
              >
                LOGIN
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("register")}
                className={`pixel-btn py-1 font-pixel text-[10px] ${
                  authTab === "register" ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"
                }`}
              >
                REGISTER
              </button>
            </div>

            {authTab === "register" && (
              <input
                type="text"
                required
                minLength={2}
                maxLength={24}
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pixel-bevel-inset w-full px-2.5 py-1.5 text-xs font-mono text-[#F5F0FF]"
              />
            )}
            <input
              type="email"
              required
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pixel-bevel-inset w-full px-2.5 py-1.5 text-xs font-mono text-[#F5F0FF]"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="Password (min 8 karakter)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pixel-bevel-inset w-full px-2.5 py-1.5 text-xs font-mono text-[#F5F0FF]"
            />

            {error && <p className="text-[11px] font-mono text-[#FCA5A5]">{error}</p>}

            <button
              type="submit"
              disabled={busy}
              className="pixel-btn w-full py-1.5 font-pixel text-[10px] text-[#5EEAD4] flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{busy ? "PROSES..." : authTab === "login" ? "MASUK" : "DAFTAR"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
