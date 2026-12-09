"use client";

import React, { useEffect, useState } from "react";
import { Download, Eraser, PaintBucket, Pencil, Trash2 } from "lucide-react";
import { galaxyAudio } from "@/lib/galaxy-audio";

const GRID_SIZE = 16;
const LS_PAINT = "nebuladesk_paint_v1";

const PALETTE = [
  "#080612",
  "#1E173D",
  "#6D28D9",
  "#A855F7",
  "#C084FC",
  "#F5F0FF",
  "#5EEAD4",
  "#38BDF8",
  "#FDE047",
  "#F472B6",
  "#34D399",
  "#FB7185",
];

type PaintTool = "pencil" | "eraser" | "fill";

function createEmptyGrid(): string[] {
  return Array.from({ length: GRID_SIZE * GRID_SIZE }, () => "#080612");
}

export function CosmicPaintApp() {
  const [pixels, setPixels] = useState<string[]>(createEmptyGrid);
  const [selectedColor, setSelectedColor] = useState("#A855F7");
  const [tool, setTool] = useState<PaintTool>("pencil");
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LS_PAINT);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed) && parsed.length === GRID_SIZE * GRID_SIZE) {
          queueMicrotask(() => setPixels(parsed));
        }
      }
    } catch {
      // Ignore corrupt localStorage paint state
    }
  }, []);

  const persist = (next: string[]) => {
    setPixels(next);
    try {
      window.localStorage.setItem(LS_PAINT, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const applyCell = (idx: number) => {
    if (tool === "fill") {
      const target = pixels[idx];
      if (target === selectedColor) return;
      const next = [...pixels];
      const queue = [idx];
      const visited = new Set<number>();
      while (queue.length > 0) {
        const cur = queue.pop()!;
        if (visited.has(cur) || next[cur] !== target) continue;
        visited.add(cur);
        next[cur] = selectedColor;
        const x = cur % GRID_SIZE;
        const y = Math.floor(cur / GRID_SIZE);
        if (x > 0) queue.push(cur - 1);
        if (x < GRID_SIZE - 1) queue.push(cur + 1);
        if (y > 0) queue.push(cur - GRID_SIZE);
        if (y < GRID_SIZE - 1) queue.push(cur + GRID_SIZE);
      }
      galaxyAudio.playUiClick(620);
      persist(next);
      return;
    }

    const color = tool === "eraser" ? "#080612" : selectedColor;
    if (pixels[idx] === color) return;
    const next = [...pixels];
    next[idx] = color;
    persist(next);
  };

  const handleExportPng = () => {
    galaxyAudio.playCompleteChime();
    const scale = 16;
    const canvas = document.createElement("canvas");
    canvas.width = GRID_SIZE * scale;
    canvas.height = GRID_SIZE * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    pixels.forEach((color, idx) => {
      const x = (idx % GRID_SIZE) * scale;
      const y = Math.floor(idx / GRID_SIZE) * scale;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, scale, scale);
    });

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "nebula-pixel-art.png";
    link.click();
  };

  return (
    <div
      className="space-y-2.5 select-none"
      onPointerUp={() => setDrawing(false)}
      onPointerLeave={() => setDrawing(false)}
    >
      <div className="flex gap-2.5">
        {/* Retro Left Toolbar (inspired by Image 3) */}
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(520);
              setTool("pencil");
            }}
            aria-label="Pencil tool"
            className={`pixel-btn p-2 ${tool === "pencil" ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(520);
              setTool("fill");
            }}
            aria-label="Bucket fill tool"
            className={`pixel-btn p-2 ${tool === "fill" ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"}`}
          >
            <PaintBucket className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(460);
              setTool("eraser");
            }}
            aria-label="Eraser tool"
            className={`pixel-btn p-2 ${tool === "eraser" ? "!bg-[#6D28D9] text-[#5EEAD4]" : "text-[#C4B5FD]"}`}
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              galaxyAudio.playUiClick(360);
              persist(createEmptyGrid());
            }}
            aria-label="Clear canvas"
            className="pixel-btn p-2 text-[#FCA5A5]"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleExportPng}
            aria-label="Download PNG"
            className="pixel-btn p-2 text-[#5EEAD4] mt-auto"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 16x16 Pixel Grid */}
        <div
          className="pixel-bevel-inset grid grid-cols-16 flex-1 aspect-square bg-[#080612]"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {pixels.map((color, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Pixel ${idx}`}
              onPointerDown={() => {
                setDrawing(true);
                applyCell(idx);
              }}
              onPointerEnter={() => {
                if (drawing && tool !== "fill") applyCell(idx);
              }}
              style={{ backgroundColor: color }}
              className="w-full h-full border-[0.5px] border-[#ffffff08] focus:outline-none"
            />
          ))}
        </div>
      </div>

      {/* Bottom Swatch Palette (inspired by Image 3) */}
      <div className="pixel-bevel-inset p-1.5 grid grid-cols-6 sm:grid-cols-12 gap-1">
        {PALETTE.map((swatch) => (
          <button
            key={swatch}
            type="button"
            aria-label={`Color ${swatch}`}
            onClick={() => {
              galaxyAudio.playUiClick(600);
              setSelectedColor(swatch);
              if (tool === "eraser") setTool("pencil");
            }}
            style={{ backgroundColor: swatch }}
            className={`h-5 w-full border ${
              selectedColor === swatch && tool !== "eraser"
                ? "border-[#5EEAD4] ring-1 ring-[#F5F0FF] scale-105"
                : "border-[#04020A]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
