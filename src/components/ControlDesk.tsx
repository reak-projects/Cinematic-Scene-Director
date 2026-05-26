import React, { useState, useEffect } from "react";
import { DirectingCommand } from "../types";
import { Sliders, Keyboard, TextQuote, Send, Compass, Film, Sun, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { playKeyboardClick } from "../utils/audio";

interface ControlDeskProps {
  command: DirectingCommand;
  onCommandChange: (key: keyof DirectingCommand, value: any) => void;
  onGenerateStoryboard: (prompt: string) => void;
  isGenerating: boolean;
  directorNotes: string;
}

export default function ControlDesk({
  command,
  onCommandChange,
  onGenerateStoryboard,
  isGenerating,
  directorNotes
}: ControlDeskProps) {
  const [customPrompt, setCustomPrompt] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "SYS_INIT: Lumiere Cinematic Projection Engine Ready.",
    "SYS_STAGE: Standard Widescreen crop active.",
    "SYS_READY: Ready for cinematic inputs..."
  ]);
  const [typedText, setTypedText] = useState("");

  // Quick prompt suggestions
  const SUGGESTIONS = [
    "A spacescape astronaut drifting into a neon black hole vortex, neon magenta dust.",
    "Bioluminescent research sub discovering a giant deep-sea kraken, volumetric vapor.",
    "A majestic ancient library turning into golden digital holographic grids, cinematic drama.",
    "Retro sports car driving on a coastal road during golden-hour sunset, film flares, 4K."
  ];

  // Keyboards keys visual deck
  const KEYBOARD_ROWS = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"]
  ];

  // Simulates typing feedback on the desk
  const handleVirtualKeyPressed = (char: string) => {
    playKeyboardClick();
    setTypedText(prev => (prev.length > 25 ? char : prev + char));
    setTerminalHistory(prev => [
      ...prev.slice(-3),
      `INPUT_KEYFALL: Received key event [${char}]`
    ]);
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    onGenerateStoryboard(customPrompt);
  };

  const handleSuggestionClick = (prompt: string) => {
    setCustomPrompt(prompt);
    playKeyboardClick();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="control-desk-container">
      {/* VFX Filters Command Panel (4 Cols) */}
      <div className="md:col-span-4 bg-zinc-950 border border-zinc-900 rounded-lg p-5 flex flex-col gap-5 shadow-lg">
        <div className="flex items-center gap-2 border-b border-zinc-900 pb-2">
          <Sliders size={14} className="text-amber-500" />
          <h3 className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
            VFX CONTROL UNIT
          </h3>
        </div>

        {/* Filters and toggles */}
        <div className="flex flex-col gap-4">
          {/* Film presets dropdown */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">COLOR GRADING FILTER</span>
            <select
              value={command.colorFilter}
              onChange={(e) => onCommandChange("colorFilter", e.target.value)}
              className="bg-zinc-900 border border-zinc-800 text-zinc-300 rounded px-3 py-1.5 text-xs font-mono focus:outline-none focus:border-amber-500 transition-colors cursor-pointer"
              id="color-filter-select"
            >
              <option value="none">Standard Digital (No Filter)</option>
              <option value="vintage">Vintage Sepia (35mm Cine)</option>
              <option value="cyberpunk">Cyberpunk Side Light (Saturated)</option>
              <option value="monochrome">Monochrome Nitrate (IMAX Noir)</option>
              <option value="golden-hour">Golden Celestial Hour (Warm)</option>
              <option value="high-contrast">High Contrast Deep Exposure</option>
            </select>
          </div>

          <hr className="border-zinc-900" />

          {/* Grain slider & switches */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">ENVIRONMENTAL TOGGLES</span>

            <label className="flex items-center justify-between text-xs text-zinc-400 cursor-pointer hover:text-zinc-300 transition-colors">
              <span>FILM GRAIN 35MM</span>
              <input
                type="checkbox"
                checked={command.filmGrain}
                onChange={(e) => onCommandChange("filmGrain", e.target.checked)}
                className="accent-amber-500 rounded bg-zinc-900 border-zinc-800 h-3.5 w-3.5 cursor-pointer"
                id="film-grain-toggle"
              />
            </label>

            <label className="flex items-center justify-between text-xs text-zinc-400 cursor-pointer hover:text-zinc-300 transition-colors">
              <span>SCANLINES GRID</span>
              <input
                type="checkbox"
                checked={command.scanlines}
                onChange={(e) => onCommandChange("scanlines", e.target.checked)}
                className="accent-amber-500 rounded bg-zinc-900 border-zinc-800 h-3.5 w-3.5 cursor-pointer"
                id="scanlines-toggle"
              />
            </label>

            <label className="flex items-center justify-between text-xs text-zinc-400 cursor-pointer hover:text-zinc-300 transition-colors">
              <span>SLOW-MOTION SPEED (0.5X)</span>
              <input
                type="checkbox"
                checked={command.slowMotion}
                onChange={(e) => onCommandChange("slowMotion", e.target.checked)}
                className="accent-amber-500 rounded bg-zinc-900 border-zinc-800 h-3.5 w-3.5 cursor-pointer"
                id="slowmo-toggle"
              />
            </label>

            <label className="flex items-center justify-between text-xs text-zinc-400 cursor-pointer hover:text-zinc-300 transition-colors">
              <span>AUTO PROGRESS SCENES</span>
              <input
                type="checkbox"
                checked={command.autoPlay}
                onChange={(e) => onCommandChange("autoPlay", e.target.checked)}
                className="accent-amber-500 rounded bg-zinc-900 border-zinc-800 h-3.5 w-3.5 cursor-pointer"
                id="autoplay-toggle"
              />
            </label>
          </div>
        </div>

        {/* Director Commentary Box */}
        <div className="mt-auto bg-zinc-900/30 border border-zinc-900 p-3 rounded-md">
          <span className="text-[9px] font-mono text-zinc-500 uppercase flex items-center gap-1">
            <Compass size={10} className="text-zinc-600" />
            <span>DIRECTOR COMMUNIQUE</span>
          </span>
          <p className="text-[11px] text-zinc-400 leading-relaxed mt-1 font-light font-sans italic">
            {directorNotes || "Adjust color filters to set mood, or input a custom prompt on the right desk to build a fully bespoke detailed storyboard via Gemini."}
          </p>
        </div>
      </div>

      {/* Scripting Prompt Input Bar (8 Cols) */}
      <div className="md:col-span-8 bg-zinc-950 border border-zinc-900 rounded-lg p-5 flex flex-col gap-5 shadow-lg">
        {/* Prompters Head */}
        <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
          <div className="flex items-center gap-2">
            <Film size={14} className="text-amber-500" />
            <h3 className="text-xs font-mono font-bold tracking-widest text-zinc-400 uppercase">
              GENERATE NEW IMMERSIVE STORYBOARD
            </h3>
          </div>
          {isGenerating && (
            <div className="flex items-center gap-1.5 text-xs text-amber-500 font-mono">
              <Loader2 size={12} className="animate-spin" />
              <span>GEMINI SEEDING...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form onSubmit={handlePromptSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">cinematographic logline or brief concept description</span>
            <div className="flex gap-2">
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Describe a cinematic journey... (e.g., A cyber archaeologist decoding ancient databases)"
                className="flex-1 bg-zinc-900 text-zinc-100 border border-zinc-800 hover:border-zinc-700 focus:border-amber-500 focus:outline-none rounded px-3 py-2 text-xs font-sans transition-colors"
                disabled={isGenerating}
                id="storyboard-prompt-input"
              />
              <button
                type="submit"
                disabled={isGenerating || !customPrompt.trim()}
                className="bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                id="submit-prompt-btn"
              >
                {isGenerating ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <>
                    <Send size={11} />
                    <span>SEED</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick suggestions templates */}
          <div className="flex flex-col gap-1.5 mt-1">
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1">
              <Sparkles size={10} className="text-amber-500" />
              <span>DIRECTOR PROMPT PRESETS</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SUGGESTIONS.map((sug, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSuggestionClick(sug)}
                  disabled={isGenerating}
                  className="text-left text-[11px] text-zinc-400 hover:text-zinc-200 bg-zinc-900/30 hover:bg-zinc-900 border border-zinc-920 rounded px-2.5 py-1.5 truncate transition-all duration-300 font-sans font-light"
                >
                  {sug}
                </button>
              ))}
            </div>
          </div>
        </form>

        <hr className="border-zinc-900 my-1" />

        {/* Interactive Desk Keyboard & Live Console Outputs */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          {/* Virtual mini backlight keys (7 Cols) */}
          <div className="sm:col-span-7 flex flex-col gap-1.5 bg-zinc-900/10 p-2.5 border border-zinc-900 rounded-lg">
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1">
              <Keyboard size={11} className="text-zinc-600" />
              <span>COGNITIVE MECHANICAL DESK</span>
            </span>
            <div className="flex flex-col gap-1 pr-1.5 select-none" id="mech-keyboard-visual">
              {KEYBOARD_ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex justify-center gap-1">
                  {row.map((char) => (
                    <button
                      key={char}
                      type="button"
                      onClick={() => handleVirtualKeyPressed(char)}
                      disabled={isGenerating}
                      className="h-6 w-6 sm:h-7 sm:w-7 text-[10px] sm:text-xs font-mono font-bold text-zinc-400 bg-zinc-900/90 border border-zinc-800 hover:border-amber-500/50 hover:text-amber-400 active:bg-amber-500 active:text-black rounded transition-all duration-100 flex items-center justify-center cursor-pointer select-none"
                    >
                      {char}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Symmetrical system logs & typewritten terminal logs (5 Cols) */}
          <div className="sm:col-span-5 flex flex-col gap-1.5 h-full justify-between">
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1">
              <TextQuote size={11} className="text-zinc-600" />
              <span>TERMINAL TELEMETRY</span>
            </span>
            <div className="bg-zinc-900/60 border border-zinc-900 rounded-lg p-3 font-mono text-[10px] text-emerald-500 h-24 flex flex-col justify-end overflow-hidden leading-relaxed pr-1 leading-normal select-none">
              <div className="w-full flex flex-col gap-0.5 mt-auto">
                {terminalHistory.map((log, idx) => (
                  <div key={idx} className="truncate tracking-wide font-mono select-none">
                    <span className="text-emerald-700">&gt;</span> {log}
                  </div>
                ))}
                {typedText && (
                  <div className="text-amber-400 truncate tracking-wide font-mono font-bold select-none anim-pulse">
                    <span className="text-amber-600">&gt; TYPED:</span> {typedText}_
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
