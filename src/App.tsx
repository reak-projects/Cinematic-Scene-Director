import React, { useState, useEffect, useRef } from "react";
import { Storyboard, Scene, DirectingCommand } from "./types";
import { INITIAL_STORYBOARD } from "./data";
import IMAXPlayer from "./components/IMAXPlayer";
import ScreenplayPanel from "./components/ScreenplayPanel";
import ControlDesk from "./components/ControlDesk";
import { 
  playKeyboardClick, 
  playCinematicBoom, 
  playAtmosphericHum, 
  playAngelicChoirRise 
} from "./utils/audio";
import { Film, FilmIcon, Sparkles, Tv, Clapperboard, MonitorPlay, Code } from "lucide-react";

export default function App() {
  const [storyboard, setStoryboard] = useState<Storyboard>(INITIAL_STORYBOARD);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  // Custom directing states
  const [command, setCommand] = useState<DirectingCommand>({
    cameraShake: false,
    filmGrain: true,
    scanlines: false,
    slowMotion: false,
    muteSound: false,
    autoPlay: true,
    colorFilter: "none"
  });

  const [renderingSceneIds, setRenderingSceneIds] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Active ambient audio reference
  const ambientSynthRef = useRef<{ stop: (fade: number) => void } | null>(null);
  const currentScene = storyboard.scenes[activeSceneIndex];

  // Set up background hum on load
  useEffect(() => {
    if (!command.muteSound && isPlaying) {
      if (!ambientSynthRef.current) {
        ambientSynthRef.current = playAtmosphericHum();
      }
    } else {
      if (ambientSynthRef.current) {
        ambientSynthRef.current.stop(0.5);
        ambientSynthRef.current = null;
      }
    }

    return () => {
      if (ambientSynthRef.current) {
        ambientSynthRef.current.stop(0.5);
        ambientSynthRef.current = null;
      }
    };
  }, [command.muteSound, isPlaying]);

  // Sound triggers on scene change
  useEffect(() => {
    if (command.muteSound) return;

    if (currentScene.id === "scene-3-explosion" || currentScene.title.toLowerCase().includes("explosion") || currentScene.title.toLowerCase().includes("catalyst")) {
      // Trigger camera shake effect for 1.8 seconds alongside epic low-bass boom
      setCommand(prev => ({ ...prev, cameraShake: true }));
      playCinematicBoom();
      
      const timer = setTimeout(() => {
        setCommand(prev => ({ ...prev, cameraShake: false }));
      }, 1800);
      return () => clearTimeout(timer);
    }

    if (currentScene.id === "scene-4-cosmos" || currentScene.title.toLowerCase().includes("cosmos") || currentScene.title.toLowerCase().includes("horizon")) {
      playAngelicChoirRise();
    }
  }, [activeSceneIndex, command.muteSound]);

  // Keyboard integration to clack when keys are physically typed (Creator typing simulation!)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ignore keys inside inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      playKeyboardClick();
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  // Frame ticking logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isPlaying) {
      const baseDuration = currentScene.duration * 1000;
      // If slow-motion is toggled, double the scene duration
      const finalDuration = command.slowMotion ? baseDuration * 2 : baseDuration;
      const stepInterval = 100; // Tick every 100ms
      const incrementValue = (stepInterval / finalDuration) * 100;

      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            // Action scene completion transitions
            clearInterval(interval!);
            handleSceneCompletion();
            return 0;
          }
          return prev + incrementValue;
        });
      }, stepInterval);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, activeSceneIndex, command.slowMotion, storyboard.scenes.length]);

  const handleSceneCompletion = () => {
    if (activeSceneIndex < storyboard.scenes.length - 1) {
      setActiveSceneIndex(prev => prev + 1);
      setProgress(0);
    } else {
      // Story loop or stop playback
      if (command.autoPlay) {
        setActiveSceneIndex(0);
        setProgress(0);
      } else {
        setIsPlaying(false);
        setProgress(0);
      }
    }
  };

  const handleNextScene = () => {
    playKeyboardClick();
    setProgress(0);
    if (activeSceneIndex < storyboard.scenes.length - 1) {
      setActiveSceneIndex(prev => prev + 1);
    } else {
      setActiveSceneIndex(0); // Wrap around
    }
  };

  const handlePrevScene = () => {
    playKeyboardClick();
    setProgress(0);
    if (activeSceneIndex > 0) {
      setActiveSceneIndex(prev => prev - 1);
    } else {
      setActiveSceneIndex(storyboard.scenes.length - 1); // Wrap to end
    }
  };

  const handleCommandChange = (key: keyof DirectingCommand, value: any) => {
    setCommand(prev => ({ ...prev, [key]: value }));
  };

  const handleMuteToggle = () => {
    setCommand(prev => ({ ...prev, muteSound: !prev.muteSound }));
  };

  /**
   * AJAX: Generate bespoke screenplay storyboard via Gemini-3.5-flash
   */
  const handleGenerateStoryboard = async (promptText: string) => {
    setIsGenerating(true);
    setFetchError(null);
    setIsPlaying(false);
    setProgress(0);
    playKeyboardClick();

    try {
      const response = await fetch("/api/cinematic/storyboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptText })
      });

      if (!response.ok) {
        throw new Error("Storyboard compiler reported an internal rendering glitch.");
      }

      const parsedData = await response.json();
      
      if (parsedData.scenes && Array.isArray(parsedData.scenes) && parsedData.scenes.length > 0) {
        setStoryboard(parsedData);
        setActiveSceneIndex(0);
      } else if (parsedData.fallback) {
        // Safe robust automatic compile fallback
        setStoryboard(parsedData.fallback);
        setActiveSceneIndex(0);
        setFetchError("Switched to pre-compiled local framework outline.");
      } else {
        throw new Error("Format returned was structurally invalid.");
      }
    } catch (err: any) {
      console.error(err);
      setFetchError(err?.message || "Visual stream disrupted. Please try secondary seed.");
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * AJAX: Render specific scene keyframe using gemini-2.1-flash-image
   */
  const handleRenderKeyframe = async (sceneId: string, sceneIndex: number) => {
    if (renderingSceneIds.includes(sceneId)) return;
    
    setRenderingSceneIds(prev => [...prev, sceneId]);
    playKeyboardClick();

    const targetScene = storyboard.scenes[sceneIndex];
    const imagePrompt = targetScene.promptDescription;

    try {
      const response = await fetch("/api/cinematic/render-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: imagePrompt })
      });

      if (!response.ok) {
        throw new Error("Render pipeline overflowed.");
      }

      const data = await response.json();
      if (data.imageUrl) {
        // Symmetrically inject the dynamic base64 URL directly into the storyboard array!
        setStoryboard(prev => {
          const updatedScenes = [...prev.scenes];
          updatedScenes[sceneIndex] = {
            ...updatedScenes[sceneIndex],
            imageUrl: data.imageUrl
          };
          return {
            ...prev,
            scenes: updatedScenes
          };
        });
      }
    } catch (err) {
      console.error("Keyframe Render Failed:", err);
    } finally {
      setRenderingSceneIds(prev => prev.filter(id => id !== sceneId));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      {/* Immersive Cinema Frame Margin Borders */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-emerald-600 z-50"></div>

      {/* Main header bar */}
      <header className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 bg-zinc-900 border border-zinc-800 rounded flex items-center justify-center text-amber-500 shadow-lg shadow-amber-500/5">
            <Clapperboard size={18} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">IMAX CINEMATICS</span>
              <span className="bg-amber-500/10 text-amber-500 text-[9px] font-mono px-1.5 py-0.5 rounded border border-amber-500/20 uppercase tracking-widest">
                AI COGNITIVE
              </span>
            </div>
            <h1 className="text-base font-display font-bold tracking-wider text-zinc-100 uppercase mt-0.5 sm:text-lg">
              LUMIÈRE SCREENWRITER
            </h1>
          </div>
        </div>

        {/* Global Stats indicators */}
        <div className="hidden md:flex items-center gap-6 text-[11px] font-mono text-zinc-400">
          <div className="flex items-center gap-1.5">
            <Tv size={13} className="text-zinc-500" />
            <span>PROJECT: <span className="text-amber-500 font-semibold">{storyboard.title}</span></span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1.5">
            <Code size={13} className="text-zinc-500" />
            <span>CORE SYNTH: <span className="text-emerald-500 font-semibold">ONLINE</span></span>
          </div>
        </div>
      </header>

      {/* Primary Workspace Space */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {fetchError && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg p-3 text-xs font-mono flex items-center justify-between">
            <span>⚠️ COMPILE EXCEPTION: {fetchError}</span>
            <button 
              onClick={() => setFetchError(null)}
              className="px-2 py-0.5 rounded bg-red-500/20 hover:bg-red-500/30 text-[10px] uppercase transition-colors"
            >
              DISMISS
            </button>
          </div>
        )}

        {/* Dynamic Dual columns layouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: Complete Script Screenplay detailing */}
          <section className="lg:col-span-5 h-full">
            <ScreenplayPanel
              storyboard={storyboard}
              activeSceneIndex={activeSceneIndex}
              onSelectScene={(idx) => {
                setActiveSceneIndex(idx);
                setProgress(0);
              }}
              onRenderImage={handleRenderKeyframe}
              renderingSceneIds={renderingSceneIds}
            />
          </section>

          {/* RIGHT: High quality IMAX Projection Player */}
          <section className="lg:col-span-7 flex flex-col gap-5 justify-between h-full bg-zinc-950 border border-zinc-900 rounded-lg p-5 shadow-xl">
            <div className="flex-1">
              <IMAXPlayer
                scene={currentScene}
                command={command}
                progress={progress}
                onNext={handleNextScene}
                onPrev={handlePrevScene}
                isPlaying={isPlaying}
                onTogglePlay={() => setIsPlaying(prev => !prev)}
                onMuteToggle={handleMuteToggle}
                aspectRatio={storyboard.aspectRatio}
              />
            </div>
          </section>
        </div>

        {/* BOTTOM: Filming Cockpit Control Desk */}
        <section className="w-full">
          <ControlDesk
            command={command}
            onCommandChange={handleCommandChange}
            onGenerateStoryboard={handleGenerateStoryboard}
            isGenerating={isGenerating}
            directorNotes={storyboard.directorNotes}
          />
        </section>

      </main>

      {/* Humble Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-4 px-6 mt-12">
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-center text-xs text-zinc-600 font-mono">
          <span>&copy; {new Date().getFullYear()} Cinematic Projection Sandbox. Licensed for IMAX rendering.</span>
          <div className="flex gap-4">
            <span className="hover:text-zinc-400 transition-colors">CINE_PRESETS v2.4</span>
            <span>•</span>
            <span className="hover:text-zinc-400 transition-colors">AUDIO_ENGINE v1.1</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
