"use client";

import React, { useEffect, useState } from "react";

export function BiosBootOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let alreadyBooted = false;
    try {
      if (window.sessionStorage.getItem("nebuladesk_booted_v1")) {
        alreadyBooted = true;
      } else {
        window.sessionStorage.setItem("nebuladesk_booted_v1", "1");
      }
    } catch {
      alreadyBooted = true;
    }

    const timer = window.setTimeout(() => setVisible(false), alreadyBooted ? 0 : 1350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter" || e.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="NebulaOS BIOS Boot Screen"
      onClick={() => setVisible(false)}
      className="fixed inset-0 z-50 bg-[#05030C] flex items-center justify-center p-6 cursor-pointer"
    >
      <div className="pixel-bevel max-w-md w-full p-5 bg-[#0D0821] font-mono text-xs space-y-2 text-[#C4B5FD]">
        <div className="font-pixel text-sm text-[#5EEAD4] tracking-wider">
          NEBULA_OS BIOS v1.0
        </div>
        <div className="border-t border-[#6D4AFF]/40 pt-2 space-y-1">
          <p>&gt; CPU: COSMIC-6502 @ 60Hz ... <span className="text-[#5EEAD4]">OK</span></p>
          <p>&gt; VRAM: 64MB MIDNIGHT GALAXY ... <span className="text-[#5EEAD4]">OK</span></p>
          <p>&gt; AUDIO: WEB_SYNTH_DSP ... <span className="text-[#5EEAD4]">READY</span></p>
          <p>&gt; MOUNTING PIXEL DESKTOP ... <span className="text-[#C084FC]">DONE</span></p>
        </div>
        <div className="pt-2 text-[10px] font-pixel text-[#8B7FB8]">
          [CLICK OR PRESS SPACE TO SKIP]
        </div>
      </div>
    </div>
  );
}
