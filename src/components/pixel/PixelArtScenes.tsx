"use client";

import React from "react";

export function GalaxyBackdrop() {
  const stars = [
    { x: "8%", y: "14%", s: 3, d: "0s", c: "#F5F0FF" },
    { x: "18%", y: "42%", s: 2, d: "0.7s", c: "#C084FC" },
    { x: "27%", y: "19%", s: 4, d: "1.3s", c: "#5EEAD4" },
    { x: "38%", y: "76%", s: 2, d: "0.4s", c: "#F5F0FF" },
    { x: "52%", y: "11%", s: 3, d: "1.8s", c: "#A855F7" },
    { x: "66%", y: "28%", s: 4, d: "0.9s", c: "#38BDF8" },
    { x: "78%", y: "15%", s: 2, d: "2.1s", c: "#F5F0FF" },
    { x: "86%", y: "54%", s: 3, d: "0.3s", c: "#C084FC" },
    { x: "91%", y: "22%", s: 3, d: "1.5s", c: "#5EEAD4" },
    { x: "12%", y: "82%", s: 3, d: "1.1s", c: "#A855F7" },
    { x: "72%", y: "79%", s: 2, d: "0.6s", c: "#F5F0FF" },
    { x: "45%", y: "48%", s: 2, d: "2.4s", c: "#C084FC" },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(109, 40, 217, 0.28) 0%, transparent 45%), radial-gradient(circle at 82% 75%, rgba(168, 85, 247, 0.22) 0%, transparent 48%), radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.08) 0%, transparent 55%), #080612",
        }}
      />
      {stars.map((star, idx) => (
        <span
          key={idx}
          className="absolute star-twinkle"
          style={{
            left: star.x,
            top: star.y,
            width: `${star.s}px`,
            height: `${star.s}px`,
            backgroundColor: star.c,
            animationDelay: star.d,
          }}
        />
      ))}

      {/* Cozy Cosmic Desk & Night Window Panorama (fills lower canvas with Image 1 + Image 3 atmosphere) */}
      <svg
        viewBox="0 0 640 220"
        shapeRendering="crispEdges"
        preserveAspectRatio="xMidYMax slice"
        className="hidden md:block absolute bottom-10 inset-x-0 w-full h-[300px] opacity-80"
      >
        {/* Cosmic Window Frame (center-left) */}
        <rect x="210" y="18" width="160" height="106" fill="#2A1D54" />
        <rect x="216" y="24" width="148" height="94" fill="#090516" />
        {/* Window Nebula & Crescent Moon */}
        <rect x="224" y="42" width="76" height="34" fill="#1C103D" />
        <rect x="280" y="56" width="68" height="28" fill="#2B1659" />
        <rect x="330" y="34" width="16" height="16" fill="#E9D5FF" />
        <rect x="335" y="34" width="12" height="12" fill="#090516" />
        <rect x="238" y="34" width="3" height="3" fill="#5EEAD4" />
        <rect x="266" y="48" width="2" height="2" fill="#F5F0FF" />
        <rect x="306" y="38" width="3" height="3" fill="#C084FC" />
        {/* Window Blinds / Crossbar */}
        <rect x="216" y="68" width="148" height="4" fill="#2A1D54" />
        <rect x="288" y="24" width="4" height="94" fill="#2A1D54" />
        {/* Hanging Pixel Ivy */}
        <rect x="220" y="24" width="6" height="18" fill="#10B981" />
        <rect x="226" y="28" width="4" height="24" fill="#059669" />
        <rect x="352" y="24" width="6" height="22" fill="#10B981" />
        <rect x="346" y="30" width="4" height="16" fill="#34D399" />

        {/* Desk Surface */}
        <rect x="0" y="148" width="640" height="72" fill="#120C24" />
        <rect x="0" y="148" width="640" height="4" fill="#4C358A" />
        <rect x="0" y="152" width="640" height="3" fill="#261A4D" />

        {/* Left Potted Pixel Plant */}
        <rect x="116" y="116" width="24" height="32" fill="#3B266E" />
        <rect x="112" y="112" width="32" height="6" fill="#5B3CA6" />
        <rect x="124" y="88" width="6" height="24" fill="#10B981" />
        <rect x="110" y="94" width="14" height="8" fill="#34D399" />
        <rect x="130" y="90" width="16" height="8" fill="#059669" />
        <rect x="116" y="80" width="12" height="8" fill="#5EEAD4" />

        {/* Retro CRT Monitor on Desk */}
        <rect x="248" y="88" width="76" height="54" fill="#322559" />
        <rect x="252" y="92" width="68" height="42" fill="#0A0618" />
        <rect x="262" y="102" width="48" height="4" fill="#5EEAD4" opacity="0.6" />
        <rect x="262" y="110" width="32" height="4" fill="#A855F7" opacity="0.7" />
        <rect x="262" y="118" width="40" height="4" fill="#38BDF8" opacity="0.5" />
        <rect x="276" y="142" width="20" height="6" fill="#241942" />
        {/* Pixel Keyboard */}
        <rect x="242" y="158" width="88" height="12" fill="#2E2154" />
        <rect x="246" y="160" width="80" height="4" fill="#7C5CFF" opacity="0.7" />

        {/* Steaming Purple Galaxy Mug */}
        <rect x="352" y="132" width="16" height="16" fill="#7C3AED" />
        <rect x="368" y="135" width="4" height="8" fill="#A855F7" />
        <rect x="356" y="122" width="2" height="6" fill="#C4B5FD" opacity="0.6" />
        <rect x="362" y="118" width="2" height="8" fill="#5EEAD4" opacity="0.5" />

        {/* Right Potted Fern */}
        <rect x="466" y="118" width="28" height="30" fill="#432B7A" />
        <rect x="462" y="114" width="36" height="6" fill="#6D4AFF" />
        <rect x="454" y="96" width="52" height="18" fill="#059669" />
        <rect x="462" y="88" width="36" height="12" fill="#10B981" />
        <rect x="472" y="82" width="16" height="8" fill="#5EEAD4" />
      </svg>
    </div>
  );
}

export function GalaxyRainScene({ isPlaying }: { isPlaying: boolean }) {
  return (
    <svg
      viewBox="0 0 160 96"
      shapeRendering="crispEdges"
      className="w-full h-auto block bg-[#0B0718]"
      role="img"
      aria-label="Pixel art malam kota galaksi dengan hujan neon dan payung bercahaya"
    >
      {/* Night sky */}
      <rect width="160" height="64" fill="#0D0821" />
      <rect x="0" y="34" width="160" height="30" fill="#170E36" />

      {/* Crescent moon & stars */}
      <rect x="132" y="10" width="8" height="8" fill="#E9D5FF" />
      <rect x="135" y="10" width="6" height="6" fill="#0D0821" />
      <rect x="18" y="12" width="2" height="2" fill="#5EEAD4" />
      <rect x="44" y="8" width="2" height="2" fill="#C084FC" />
      <rect x="92" y="14" width="2" height="2" fill="#F5F0FF" />
      <rect x="114" y="9" width="2" height="2" fill="#38BDF8" />

      {/* City silhouettes */}
      <rect x="6" y="36" width="16" height="28" fill="#1F1642" />
      <rect x="24" y="28" width="18" height="36" fill="#271B54" />
      <rect x="46" y="40" width="14" height="24" fill="#1B123B" />
      <rect x="96" y="32" width="20" height="32" fill="#25194F" />
      <rect x="120" y="24" width="18" height="40" fill="#1D143F" />
      <rect x="142" y="38" width="14" height="26" fill="#291C57" />

      {/* Glowing windows */}
      <rect x="10" y="42" width="3" height="3" fill="#C084FC" />
      <rect x="28" y="34" width="3" height="3" fill="#5EEAD4" />
      <rect x="34" y="42" width="3" height="3" fill="#FDE047" />
      <rect x="102" y="38" width="3" height="3" fill="#A855F7" />
      <rect x="124" y="30" width="3" height="3" fill="#38BDF8" />
      <rect x="130" y="44" width="3" height="3" fill="#FDE047" />

      {/* Ground & cosmic puddle */}
      <rect x="0" y="64" width="160" height="32" fill="#1B1330" />
      <rect x="34" y="74" width="78" height="8" fill="#3B2378" />
      <rect x="42" y="76" width="60" height="4" fill="#6D4AFF" />
      <rect x="56" y="77" width="28" height="2" fill="#5EEAD4" />

      {/* Pixel umbrella & companion */}
      <rect x="58" y="40" width="32" height="3" fill="#A855F7" />
      <rect x="52" y="43" width="44" height="4" fill="#C084FC" />
      <rect x="48" y="47" width="52" height="3" fill="#7C3AED" />
      <rect x="73" y="50" width="2" height="20" fill="#E9D5FF" />

      {/* Cozy figure & pixel cat under umbrella */}
      <rect x="65" y="62" width="7" height="10" fill="#FDBA74" />
      <rect x="64" y="65" width="9" height="7" fill="#6D28D9" />
      <rect x="76" y="65" width="7" height="7" fill="#F5F0FF" />
      <rect x="76" y="63" width="2" height="2" fill="#F5F0FF" />
      <rect x="81" y="63" width="2" height="2" fill="#F5F0FF" />

      {/* Animated rain drops when playing */}
      {isPlaying && (
        <g fill="#5EEAD4" opacity="0.8">
          <rect x="14" y="20" width="1" height="5" />
          <rect x="36" y="16" width="1" height="5" />
          <rect x="62" y="24" width="1" height="5" />
          <rect x="88" y="18" width="1" height="5" />
          <rect x="108" y="26" width="1" height="5" />
          <rect x="144" y="20" width="1" height="5" />
        </g>
      )}
    </svg>
  );
}

export function SpaceCatCompanion({
  mode,
  message,
}: {
  mode: "focus" | "break";
  message: string;
}) {
  return (
    <div className="pixel-bevel-inset p-3 flex items-center gap-3">
      <svg
        viewBox="0 0 48 48"
        shapeRendering="crispEdges"
        className="w-16 h-16 shrink-0 bg-[#0D0821] border border-[#6D4AFF]/40"
        role="img"
        aria-label="Kucing piksel luar angkasa dengan cangkir ungu"
      >
        {/* Window stars */}
        <rect x="4" y="4" width="2" height="2" fill="#5EEAD4" />
        <rect x="38" y="6" width="2" height="2" fill="#C084FC" />
        <rect x="28" y="4" width="2" height="2" fill="#F5F0FF" />

        {/* Ears */}
        <rect x="13" y="10" width="5" height="5" fill="#F5F0FF" />
        <rect x="30" y="10" width="5" height="5" fill="#F5F0FF" />
        <rect x="15" y="12" width="2" height="3" fill="#C084FC" />
        <rect x="31" y="12" width="2" height="3" fill="#C084FC" />

        {/* Head */}
        <rect x="13" y="15" width="22" height="14" fill="#F5F0FF" />
        {/* Eyes */}
        <rect x="17" y="21" width="4" height="2" fill={mode === "break" ? "#5EEAD4" : "#1E173D"} />
        <rect x="27" y="21" width="4" height="2" fill={mode === "break" ? "#5EEAD4" : "#1E173D"} />
        {/* Nose */}
        <rect x="23" y="24" width="2" height="2" fill="#F472B6" />

        {/* Body & Purple Galaxy Mug */}
        <rect x="15" y="29" width="18" height="14" fill="#E9D5FF" />
        <rect x="20" y="31" width="9" height="9" fill="#7C3AED" />
        <rect x="29" y="33" width="3" height="5" fill="#A855F7" />
        <rect x="22" y="31" width="5" height="2" fill="#38BDF8" />
      </svg>

      <div className="min-w-0 flex-1">
        <div className="pixel-bevel bg-[#1A1336] px-3 py-2 text-xs font-mono leading-relaxed text-[#F5F0FF]">
          <span className="text-[#5EEAD4] font-bold mr-1.5">&gt;</span>
          {message}
        </div>
      </div>
    </div>
  );
}
