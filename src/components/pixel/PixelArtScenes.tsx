"use client";

import React from "react";
import Image from "next/image";

export function GalaxyBackdrop({ bgPosY = 100 }: { bgPosY?: number }) {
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
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 bottom-11 overflow-hidden z-0 bg-[#080612]">
      <Image
        src="/galaxy-desk-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{
          imageRendering: "pixelated",
          objectPosition: `50% ${bgPosY}%`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(8, 6, 18, 0.12) 0%, rgba(8, 6, 18, 0.48) 100%)",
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
        <g fill="#5EEAD4" opacity="0.85">
          <rect className="pixel-rain-drop" style={{ animationDelay: "0s" }} x="14" y="16" width="1" height="5" />
          <rect className="pixel-rain-drop" style={{ animationDelay: "0.25s" }} x="36" y="12" width="1" height="5" />
          <rect className="pixel-rain-drop" style={{ animationDelay: "0.5s" }} x="62" y="18" width="1" height="5" />
          <rect className="pixel-rain-drop" style={{ animationDelay: "0.15s" }} x="88" y="14" width="1" height="5" />
          <rect className="pixel-rain-drop" style={{ animationDelay: "0.4s" }} x="108" y="20" width="1" height="5" />
          <rect className="pixel-rain-drop" style={{ animationDelay: "0.65s" }} x="144" y="15" width="1" height="5" />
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
        <g className="cat-blink">
          <rect x="17" y="21" width="4" height="2" fill={mode === "break" ? "#5EEAD4" : "#1E173D"} />
          <rect x="27" y="21" width="4" height="2" fill={mode === "break" ? "#5EEAD4" : "#1E173D"} />
        </g>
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
