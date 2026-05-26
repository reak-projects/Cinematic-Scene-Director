import React from "react";
import { Scene, DirectingCommand } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, ChevronLeft, ChevronRight, Eye, Monitor, Activity, Zap, Volume2, VolumeX } from "lucide-react";

interface IMAXPlayerProps {
  scene: Scene;
  command: DirectingCommand;
  progress: number;
  onNext: () => void;
  onPrev: () => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onMuteToggle: () => void;
  aspectRatio: string;
}

export default function IMAXPlayer({
  scene,
  command,
  progress,
  onNext,
  onPrev,
  isPlaying,
  onTogglePlay,
  onMuteToggle,
  aspectRatio
}: IMAXPlayerProps) {
  // Translate ratio string to tailwind aspect class
  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case "2.39:1":
        return "aspect-[2.39/1]";
      case "16:9":
        return "aspect-[16/9]";
      case "4:3":
        return "aspect-[4/3]";
      case "1:1":
        return "aspect-square";
      default:
        return "aspect-[2.39/1]";
    }
  };

  // Translate color filters to filter tailwind classes
  const getColorFilterClass = () => {
    switch (command.colorFilter) {
      case "vintage":
        return "sepia brightness-90 contrast-110 saturate-120 hue-rotate-[-10deg]";
      case "cyberpunk":
        return "contrast-125 saturate-150 hue-rotate-[180deg] brightness-95";
      case "monochrome":
        return "grayscale contrast-135 brightness-90";
      case "golden-hour":
        return "brightness-105 contrast-105 saturate-110 sepia-[0.35] hue-rotate-[15deg]";
      case "high-contrast":
        return "contrast-150 brightness-110 saturate-135";
      default:
        return "none";
    }
  };

  return (
    <div className="relative w-full select-none" id="imax-player-container">
      {/* Top Ratio Metadata Indicator */}
      <div className="flex items-center justify-between mb-2 text-xs text-zinc-500 font-mono tracking-widest uppercase">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>IMAX PROJECTION DECK</span>
        </div>
        <div className="flex gap-4 items-center">
          <span>RATIO: {aspectRatio}</span>
          <span>SPEED: {command.slowMotion ? "0.5X SLOW-MO" : "1.0X REALTIME"}</span>
        </div>
      </div>

      {/* Main Widescreen Frame Holder */}
      <div 
        className={`relative w-full overflow-hidden bg-black border border-zinc-900 rounded-lg shadow-2xl transition-all duration-500 ${getAspectRatioClass()} ${
          command.cameraShake && isPlaying ? "animate-bounce" : ""
        }`}
      >
        {/* Letterbox Bars overlays (2.39:1 crop bar guides for immersive IMAX feel) */}
        <div className="absolute top-0 left-0 w-full h-4 bg-black/90 border-b border-zinc-950/40 z-20 pointer-events-none transition-all duration-300"></div>
        <div className="absolute bottom-0 left-0 w-full h-4 bg-black/90 border-t border-zinc-950/40 z-20 pointer-events-none transition-all duration-300"></div>

        {/* Cinematic VFX Overlays */}
        {command.filmGrain && (
          <div className="absolute inset-0 z-10 film-grain opacity-60 pointer-events-none"></div>
        )}
        
        {command.scanlines && (
          <div className="absolute inset-0 z-10 scanline-overlay opacity-30 pointer-events-none"></div>
        )}

        {/* Ambient projection flare effect at top of lens */}
        <div className="absolute inset-0 z-10 cinematic-flare pointer-events-none"></div>
        
        {/* Shadow Vignette */}
        <div className="absolute inset-0 z-10 cinematic-vignette pointer-events-none"></div>

        {/* Active Scene Keyframe Backdrop */}
        <div className="absolute inset-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.id}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ 
                opacity: 1, 
                scale: isPlaying ? 1.02 : 1.05,
                transition: { 
                  duration: command.slowMotion ? 3.0 : 1.2, 
                  ease: "easeOut" 
                } 
              }}
              exit={{ 
                opacity: 0, 
                scale: 0.96, 
                transition: { duration: 0.6 } 
              }}
              className="w-full h-full relative"
            >
              {/* Actual render asset fallbacking safely */}
              <img
                src={scene.imageUrl}
                alt={scene.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-[2000ms] ${getColorFilterClass()}`}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* UI Overlay: Subtitles / Script Undercurrent (Cinema cues) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-4/5 max-w-xl text-center z-20 cursor-default bg-black/50 backdrop-blur-sm px-4 py-2 rounded-md border border-zinc-800/40 pointer-events-none">
          <h4 className="text-amber-400 font-display font-medium text-xs tracking-wider uppercase mb-0.5">
            {scene.title}
          </h4>
          <p className="text-zinc-100 font-sans text-xs tracking-wide line-clamp-2 md:text-sm font-light">
            {scene.description}
          </p>
        </div>

        {/* UI Indicator: Audio feedback action or Scene trigger indicator */}
        <div className="absolute top-6 left-6 z-20 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded text-xs text-zinc-400 font-mono tracking-wide flex items-center gap-1.5 border border-zinc-800">
          <Monitor size={12} className="text-zinc-500" />
          <span>CAMERA: {scene.cameraAngle.split(" - ")[0]}</span>
        </div>

        <div className="absolute top-6 right-6 z-20 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded text-xs text-zinc-400 font-mono tracking-wide flex items-center gap-1.5 border border-zinc-800">
          <Zap size={12} className="text-amber-400" />
          <span>LIGHTING: {scene.lighting.split(" - ")[0].split(":")[0]}</span>
        </div>

        {/* Scene Shake visual glitch overlay */}
        {command.cameraShake && isPlaying && scene.id === "scene-3-explosion" && (
          <div className="absolute inset-0 z-30 bg-orange-500/10 mix-blend-color-dodge animate-pulse pointer-events-none"></div>
        )}
      </div>

      {/* Playback Progression Timeline */}
      <div className="relative mt-3 w-full" id="timeline-progress-bar">
        {/* Progress rail background */}
        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden relative">
          {/* Active progress color band */}
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-100 ease-linear rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Playback Controls console bar */}
      <div className="flex items-center justify-between mt-4 bg-zinc-950 border border-zinc-900 px-4 py-3 rounded-md shadow-lg">
        {/* Left Side: Prev/Next & Play */}
        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
            title="Previous Frame"
            id="prev-frame-btn"
          >
            <ChevronLeft size={16} />
          </button>
          
          <button
            onClick={onTogglePlay}
            className={`px-4 py-1.5 rounded flex items-center gap-1 text-xs uppercase font-mono font-bold tracking-wider transition-all duration-300 border ${
              isPlaying 
                ? "bg-amber-500/15 text-amber-400 border-amber-500/20 hover:bg-amber-500/25" 
                : "bg-amber-500 text-black border-amber-500 hover:bg-amber-400"
            }`}
            title={isPlaying ? "Pause Scene" : "Play Scene"}
            id="toggle-playback-btn"
          >
            {isPlaying ? (
              <>
                <Pause size={12} className="fill-current" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play size={12} className="fill-current" />
                <span>PLAY SEQUENCER</span>
              </>
            )}
          </button>

          <button
            onClick={onNext}
            className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
            title="Next Frame"
            id="next-frame-btn"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Center: Cinema statistics */}
        <div className="hidden sm:flex items-center gap-4 text-[10px] text-zinc-500 font-mono">
          <div className="flex items-center gap-1.5">
            <Activity size={10} className="text-zinc-600 animate-pulse" />
            <span>EXPOSURE SHIFT: {scene.id === "scene-3-explosion" ? "MAX" : "BALANCED"}</span>
          </div>
          <span>•</span>
          <span>DUR: {scene.duration}S</span>
        </div>

        {/* Right: Sound Control toggle */}
        <button
          onClick={onMuteToggle}
          className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded border transition-colors ${
            command.muteSound
              ? "bg-zinc-900/40 text-zinc-500 border-zinc-910 hover:bg-zinc-900"
              : "bg-zinc-900 text-amber-500/80 border-zinc-800 hover:text-amber-400 hover:bg-zinc-800"
          }`}
          title="Toggle Soundtrack Synthesizer"
          id="audio-mute-toggle-btn"
        >
          {command.muteSound ? (
            <>
              <VolumeX size={13} />
              <span>SYNTH SILENT</span>
            </>
          ) : (
            <>
              <Volume2 size={13} className="animate-pulse" />
              <span>SYNTH LIVE</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
