"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { GalaxyRainScene } from "@/components/pixel/PixelArtScenes";
import { galaxyAudio, SYNTH_TRACKS } from "@/lib/galaxy-audio";

export function GalaxySynthApp() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(45);
  const [bands, setBands] = useState<number[]>([18, 18, 18, 18, 18]);

  const track = SYNTH_TRACKS[trackIndex];

  useEffect(() => {
    return () => {
      galaxyAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    const tick = () => {
      setBands(galaxyAudio.getVisualizerBands(5));
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      setBands([18, 18, 18, 18, 18]);
    };
  }, [isPlaying]);

  const handleTogglePlay = () => {
    galaxyAudio.playUiClick(580);
    if (isPlaying) {
      galaxyAudio.stop();
      setIsPlaying(false);
    } else {
      galaxyAudio.setVolume(volume / 100);
      galaxyAudio.startTrack(track.id);
      setIsPlaying(true);
    }
  };

  const handleSwitchTrack = (delta: number) => {
    galaxyAudio.playUiClick(480);
    const nextIdx = (trackIndex + delta + SYNTH_TRACKS.length) % SYNTH_TRACKS.length;
    setTrackIndex(nextIdx);
    if (isPlaying) {
      galaxyAudio.startTrack(SYNTH_TRACKS[nextIdx].id);
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    galaxyAudio.setVolume(val / 100);
  };

  return (
    <div className="space-y-3">
      <div className="pixel-bevel-inset overflow-hidden">
        <GalaxyRainScene isPlaying={isPlaying} />
      </div>

      {/* LCD Track Strip (inspired by PUDDLE_DAY.EXE) */}
      <div className="pixel-bevel-inset px-3 py-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-pixel text-xs text-[#5EEAD4] truncate">
            {track.title}
          </div>
          <div className="font-mono text-[11px] text-[#C4B5FD] truncate">
            {track.subtitle} • {track.bpm} BPM
          </div>
        </div>
        <div className="flex items-end gap-0.5 h-5 shrink-0" aria-hidden="true">
          {bands.map((h, i) => (
            <span
              key={i}
              className="w-1 bg-[#A855F7] transition-[height] duration-75"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Beveled Media Buttons */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => handleSwitchTrack(-1)}
          aria-label="Previous track"
          className="pixel-btn py-2 flex items-center justify-center text-[#F5F0FF]"
        >
          <SkipBack className="w-4 h-4 fill-current" />
        </button>
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? "Pause synth" : "Play synth"}
          className="pixel-btn py-2 flex items-center justify-center text-[#5EEAD4]"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current" />
          )}
        </button>
        <button
          type="button"
          onClick={() => handleSwitchTrack(1)}
          aria-label="Next track"
          className="pixel-btn py-2 flex items-center justify-center text-[#F5F0FF]"
        >
          <SkipForward className="w-4 h-4 fill-current" />
        </button>
      </div>

      {/* Volume */}
      <label className="flex items-center gap-2.5 text-xs font-mono text-[#C4B5FD]">
        <Volume2 className="w-4 h-4 text-[#C084FC] shrink-0" />
        <input
          type="range"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => handleVolumeChange(Number(e.target.value))}
          aria-label="Synth volume"
          className="pixel-slider w-full cursor-pointer"
        />
        <span className="font-pixel text-[10px] tabular-nums w-10 text-right">{volume}%</span>
      </label>
    </div>
  );
}
