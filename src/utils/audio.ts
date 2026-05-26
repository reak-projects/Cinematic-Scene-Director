/**
 * HTML5 Web Audio API Synthesizer for Atmospheric Cinema & Sound Cues
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    // Standard AudioContext initialization
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playKeyboardClick() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Mechanical typing clack: combine high sine with swift decay
  osc.type = "sine";
  osc.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.04);

  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.06);
}

export function playCinematicBoom() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Create a deep low-frequency sub-boom
  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  
  subOsc.type = "sine";
  subOsc.frequency.setValueAtTime(65, now); // C2 Sub-frequency
  subOsc.frequency.exponentialRampToValueAtTime(20, now + 1.2);

  subGain.gain.setValueAtTime(0.4, now);
  subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

  subOsc.connect(subGain);
  subGain.connect(ctx.destination);

  subOsc.start(now);
  subOsc.stop(now + 1.6);

  // Combine with a filtered sudden white noise explosion for glass/sparks
  try {
    const bufferSize = ctx.sampleRate * 1.5; // 1.5 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1500, now);
    filter.frequency.exponentialRampToValueAtTime(150, now + 0.8);
    filter.Q.setValueAtTime(2.0, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + 1.0);
  } catch (e) {
    console.warn("Noise buffer error skipped gracefully", e);
  }
}

export function playAtmosphericHum() {
  const ctx = getAudioContext();
  if (!ctx) return null;

  const now = ctx.currentTime;

  // Cinematic Sci-Fi low ambient drone pad
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = "sawtooth";
  osc2.type = "triangle";

  osc1.frequency.setValueAtTime(110, now); // A2 drone
  osc2.frequency.setValueAtTime(110.8, now); // Detuned and rich

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(180, now);
  
  // Sweep filter with slow progression to simulate cinematic air movement
  filter.frequency.linearRampToValueAtTime(450, now + 4.0);
  filter.frequency.linearRampToValueAtTime(180, now + 8.0);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.18, now + 1.5); // Slow majestic fade in

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);

  return {
    stop: (fadeDuration: number = 1.0) => {
      try {
        const stopTime = ctx.currentTime;
        gain.gain.cancelScheduledValues(stopTime);
        gain.gain.setValueAtTime(gain.gain.value, stopTime);
        gain.gain.exponentialRampToValueAtTime(0.001, stopTime + fadeDuration);
        
        setTimeout(() => {
          try {
            osc1.stop();
            osc2.stop();
          } catch(err){}
        }, fadeDuration * 1000 + 100);
      } catch (err) {}
    }
  };
}

export function playAngelicChoirRise() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // High brass / angelic golden sweep for Scene 4 landscape
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = "triangle";
  osc2.type = "sine";

  // Majestic A4 and E5 harmonies
  osc1.frequency.setValueAtTime(220, now); // Fundamental A3
  osc1.frequency.exponentialRampToValueAtTime(440, now + 2.0); // Smooth upward lift to A4

  osc2.frequency.setValueAtTime(330, now); // Fifth E4
  osc2.frequency.exponentialRampToValueAtTime(659.25, now + 2.0); // Lift to E5

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.12, now + 1.2);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 3.0);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);

  osc1.stop(now + 3.2);
  osc2.stop(now + 3.2);
}
