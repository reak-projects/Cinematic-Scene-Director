export interface Scene {
  id: string;
  title: string;
  description: string;
  cameraAngle: string;
  lighting: string;
  sound: string;
  duration: number; // in seconds
  imageUrl: string;
  screenplayText: string;
  promptDescription: string;
}

export interface Storyboard {
  id: string;
  title: string;
  logline: string;
  genre: string;
  aspectRatio: "16:9" | "2.39:1" | "4:3" | "1:1";
  directorNotes: string;
  scenes: Scene[];
}

export interface DirectingCommand {
  cameraShake: boolean;
  filmGrain: boolean;
  scanlines: boolean;
  slowMotion: boolean;
  muteSound: boolean;
  autoPlay: boolean;
  colorFilter: "vintage" | "cyberpunk" | "monochrome" | "golden-hour" | "high-contrast" | "none";
}
