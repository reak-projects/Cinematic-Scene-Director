import React from "react";
import { Storyboard, Scene } from "../types";
import { Copy, Camera, FileText, Compass, ListCollapse, Image, Loader2, Sparkles } from "lucide-react";

interface ScreenplayPanelProps {
  storyboard: Storyboard;
  activeSceneIndex: number;
  onSelectScene: (index: number) => void;
  onRenderImage: (sceneId: string, index: number) => void;
  renderingSceneIds: string[];
}

export default function ScreenplayPanel({
  storyboard,
  activeSceneIndex,
  onSelectScene,
  onRenderImage,
  renderingSceneIds
}: ScreenplayPanelProps) {
  const currentScene = storyboard.scenes[activeSceneIndex];

  // Helper to copy script to clipboard
  const copyScriptText = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentScene.screenplayText);
    }
  };

  return (
    <div className="flex flex-col gap-6 bg-zinc-950 border border-zinc-900 rounded-lg p-5 shadow-xl h-full" id="screenplay-panel-container">
      {/* Title block */}
      <div className="border-b border-zinc-900 pb-4">
        <div className="flex items-center gap-2 mb-1.5">
          <FileText size={14} className="text-amber-500" />
          <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">ACTIVE SCREENPLAY</span>
        </div>
        <h2 className="text-xl font-display font-bold tracking-tight text-zinc-100 uppercase sm:text-2xl">
          {storyboard.title}
        </h2>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-2 text-xs font-mono text-zinc-400">
          <div><span className="text-zinc-600">GENRE:</span> {storyboard.genre}</div>
          <span className="text-zinc-700 hidden sm:inline">|</span>
          <div><span className="text-zinc-600">BOUND RATIO:</span> {storyboard.aspectRatio}</div>
        </div>
        <p className="text-xs text-zinc-400 font-sans italic mt-3 bg-zinc-900/30 p-2.5 rounded border border-zinc-900/60 leading-relaxed">
          &ldquo;{storyboard.logline}&rdquo;
        </p>
      </div>

      {/* Screenplay Content Body */}
      <div className="flex-1 overflow-y-auto max-h-[350px] lg:max-h-[400px] pr-2 custom-scrollbar">
        {/* Screenplay formatting (classic typewritten courier font feel) */}
        <div className="font-mono text-zinc-300 text-xs sm:text-sm bg-zinc-900/10 p-4 border border-zinc-900/40 rounded-lg leading-relaxed relative">
          <div className="absolute top-2 right-2 flex items-center gap-1">
            <button
              onClick={copyScriptText}
              className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-colors border border-zinc-900"
              title="Copy Scene Script"
              id="copy-script-btn"
            >
              <Copy size={11} />
            </button>
          </div>

          <pre className="whitespace-pre-wrap font-mono text-zinc-300 break-words leading-relaxed select-text tracking-wide pt-2">
            {currentScene.screenplayText}
          </pre>
        </div>
      </div>

      {/* Director Commentary and Visual reference details */}
      <div className="border-t border-zinc-900 pt-4 flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-[10px] text-zinc-500 font-mono tracking-widest uppercase">
            <Compass size={11} className="text-zinc-600" />
            <span>DIRECTOR CODES & CUES</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-zinc-900/20 p-3 rounded-lg border border-zinc-900/50">
            <div className="text-xs">
              <span className="block font-mono text-zinc-500 text-[10px] uppercase">Camera Instruction</span>
              <span className="text-zinc-300 tracking-wide font-medium">{currentScene.cameraAngle}</span>
            </div>
            <div className="text-xs">
              <span className="block font-mono text-zinc-500 text-[10px] uppercase">Audio & Sound Layer</span>
              <span className="text-zinc-300 tracking-wide font-medium">{currentScene.sound}</span>
            </div>
          </div>
        </div>

        {/* Scene Selection list */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase flex items-center gap-1.5">
            <ListCollapse size={11} className="text-zinc-600" />
            <span>STORYBOARD TILES</span>
          </span>
          <div className="grid grid-cols-4 gap-2">
            {storyboard.scenes.map((scene, ind) => {
              const ix = ind;
              const isSelected = ix === activeSceneIndex;
              const isRendering = renderingSceneIds.includes(scene.id);
              console.log("IMAGE URL =>", scene.imageUrl);
              return (
                <div key={scene.id} className="relative group/cell">
                  {/* Miniature frame button */}
                  <button
                    onClick={() => onSelectScene(ix)}
                    className={`relative w-full aspect-[16/9] rounded overflow-hidden bg-zinc-900 text-left transition-all duration-300 border ${isSelected
                        ? "ring-2 ring-amber-500 border-transparent shadow shadow-amber-500/20"
                        : "border-zinc-800 hover:border-zinc-600"
                      }`}
                  >

                    <img
                      src={scene.imageUrl}
                      alt={scene.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-60 group-hover/cell:opacity-80 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1">
                      <span className="text-[9px] font-mono text-zinc-300 truncate w-full">
                        ACT {ind + 1}
                      </span>
                    </div>
                  </button>

                  {/* Render trigger button for full-stack dynamic image drawing */}
                  <button
                    onClick={() => onRenderImage(scene.id, ind)}
                    disabled={isRendering}
                    className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-zinc-950 border border-zinc-800 hover:border-amber-500 text-zinc-400 hover:text-amber-400 shadow-md transition-all duration-300 opacity-0 group-hover/cell:opacity-100 focus:opacity-100 disabled:opacity-100"
                    title="Render High-Quality AI Image"
                  >
                    {isRendering ? (
                      <Loader2 size={8} className="animate-spin text-amber-500" />
                    ) : (
                      <Sparkles size={8} />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Small guide text for creators */}
          <div className="flex items-center gap-1.5 mt-1 text-[9px] text-zinc-600 font-mono">
            <Sparkles size={8} />
            <span>Hover tiles to triggers custom AI re-rendering using the prompt scripts.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
