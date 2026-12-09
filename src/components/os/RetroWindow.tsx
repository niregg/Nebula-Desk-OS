"use client";

import React, { useRef } from "react";
import { Minus, X } from "lucide-react";

interface RetroWindowProps {
  id: string;
  title: string;
  isOpen: boolean;
  isActive: boolean;
  position: { x: number; y: number };
  zIndex: number;
  widthClass?: string;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMove: (pos: { x: number; y: number }) => void;
  children: React.ReactNode;
}

export function RetroWindow({
  id,
  title,
  isOpen,
  isActive,
  position,
  zIndex,
  widthClass = "md:w-[400px]",
  onFocus,
  onClose,
  onMinimize,
  onMove,
  children,
}: RetroWindowProps) {
  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  if (!isOpen) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    if (window.innerWidth < 768) return;
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: position.x,
      origY: position.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    onMove({
      x: Math.max(8, Math.min(window.innerWidth - 260, dragState.current.origX + dx)),
      y: Math.max(8, Math.min(window.innerHeight - 140, dragState.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragState.current.dragging = false;
  };

  return (
    <section
      aria-label={title}
      data-window-id={id}
      onMouseDown={onFocus}
      style={{
        zIndex,
        ["--win-x" as string]: `${position.x}px`,
        ["--win-y" as string]: `${position.y}px`,
      }}
      className={`pointer-events-auto pixel-bevel w-full ${widthClass} md:absolute md:left-[var(--win-x)] md:top-[var(--win-y)] flex flex-col`}
    >
      <header
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        className={`flex items-center justify-between px-2.5 py-1.5 select-none md:cursor-grab md:active:cursor-grabbing border-b-2 border-[#04020A] ${
          isActive
            ? "bg-gradient-to-r from-[#3B1D7A] via-[#6D28D9] to-[#9333EA]"
            : "bg-[#221944]"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-block w-2.5 h-2.5 bg-[#5EEAD4] border border-[#04020A] shrink-0" />
          <h2 className="font-pixel text-[11px] tracking-wider text-[#F5F0FF] truncate">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${title}`}
            className="pixel-btn w-6 h-5 flex items-center justify-center text-[#F5F0FF] focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="pixel-btn w-6 h-5 flex items-center justify-center text-[#F5F0FF] hover:!bg-[#991B1B] focus:outline-none focus:ring-2 focus:ring-[#5EEAD4]"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </header>

      <div className="p-3 bg-[#141028]/92 backdrop-blur-[2px] text-[#F5F0FF]">{children}</div>
    </section>
  );
}
