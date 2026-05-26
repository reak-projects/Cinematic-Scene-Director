import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Initialize environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. Server will use mock fallbacks.");
}

// Ensure static media files are served if we have any generated assets
app.use("/src/assets", express.static(path.join(process.cwd(), "src/assets")));

/**
 * API: Generate structured cinematic storyboard
 */
app.post("/api/cinematic/storyboard", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Missing or invalid 'prompt' field in request body." });
  }

  // If Gemini API is not initialized, run clean fallback
  if (!ai) {
    return res.json(createFallbackStoryboard(prompt));
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create a gorgeous, professional Director's Storyboard detailed script with exactly 4 narrative scenes based on this cinematic screenplay prompt limit:\n"${prompt}"`,
      config: {
        systemInstruction: `You are an elite Hollywood director, screenwriter, and storyboard designer. 
Break down the requested prompt into a detailed, visually spectacular film storyboard with exactly 4 scenes.
Craft gorgeous, professional screenplay formatted paragraphs complete with sluglines (e.g., INT. COLD STUDY - NIGHT).
Choose the best classic cinematic camera angles (such as Close-Up, Low Angle Tracker, Panoramic Sweep), atmospheric lighting directions, sensory audiophilic sound design notes, and scene timings.
Provide an evocative promptDescription for each scene that acts as a perfect prompt for generating a high-quality cinematic 4K 16:9 keyframe representing that specific scene.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Elegant, punchy title of this movie sequence" },
            genre: { type: Type.STRING, description: "Cinematic genres, e.g. Cyberpunk Noir, High Fantasy, Cinematic Thriller" },
            logline: { type: Type.STRING, description: "A high-concept, single-sentence logline describing the narrative thrust of this sequence" },
            directorNotes: { type: Type.STRING, description: "An elite filmmaker's commentary on the style, contrast, pacing, and emotional focus of the sequence" },
            scenes: {
              type: Type.ARRAY,
              description: "Strictly exactly 4 scenes forming the dynamic storyboard build",
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Scene sequence title (e.g. Scene 1: The Gathering)" },
                  description: { type: Type.STRING, description: "A crystal-clear, evocative visual summary of the shot actions" },
                  cameraAngle: { type: Type.STRING, description: "Exact film camera movements, lens specs, and angles (e.g. Macro Close-Up, Tracking pan)" },
                  lighting: { type: Type.STRING, description: "High-level cinematic lighting cues, lens flare directives, or shadow details" },
                  sound: { type: Type.STRING, description: "Detailed audio design, score, sound effects, or dialog undercurrents" },
                  duration: { type: Type.INTEGER, description: "The length of this scene in seconds" },
                  screenplayText: { type: Type.STRING, description: "Elite narrative screenplay in standard script caps, dialogue, or description format" },
                  promptDescription: { type: Type.STRING, description: "Descriptive 4K photorealistic prompt to render the scene image keyframe" }
                },
                required: ["title", "description", "cameraAngle", "lighting", "sound", "duration", "screenplayText", "promptDescription"]
              }
            }
          },
          required: ["title", "genre", "logline", "directorNotes", "scenes"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    
    // Inject mock image keys for client presentation
    if (parsedData.scenes && Array.isArray(parsedData.scenes)) {
      parsedData.scenes = parsedData.scenes.map((scene: any, ind: number) => ({
        ...scene,
        id: `sc-gen-${Date.now()}-${ind}`,
        imageUrl: `https://picsum.photos/seed/cinema-${ind}-${encodeURIComponent(parsedData.title || "film")}/1280/720`
      }));
    }

    return res.json(parsedData);

  } catch (error: any) {
    console.error("Gemini Storyboard Generation Error:", error);
    return res.status(500).json({
      error: "Could not generate storyboard from Gemini. Using resilient fallback.",
      details: error?.message || error,
      fallback: createFallbackStoryboard(prompt)
    });
  }
});

/**
 * API: Render an image keyframe using gemini-2.5-flash-image
 */
app.post("/api/cinematic/render-image", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Missing or invalid 'prompt' field in request body." });
  }

  if (!ai) {
    return res.status(503).json({
      error: "Gemini Image API is offline as GEMINI_API_KEY is not configured.",
      fallbackUrl: `https://picsum.photos/seed/render-${encodeURIComponent(prompt.slice(0, 20))}/1280/720`
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: `${prompt}. Photorealistic, high-contrast gorgeous movie cinematic lighting, shallow depth of field, 4K resolution, 16:9 widescreen layout.`,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
          imageSize: "1K",
        },
      },
    });

    let base64Url = "";
    if (response?.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString: string = part.inlineData.data;
          base64Url = `data:image/png;base64,${base64EncodeString}`;
          break;
        }
      }
    }

    if (base64Url) {
      return res.json({ imageUrl: base64Url });
    } else {
      throw new Error("No image bytes returned in the response.");
    }

  } catch (error: any) {
    console.error("Gemini Image Generation Error:", error);
    // Create a beautifully responsive Unsplash keyword fallback so the application keeps running flawlessly
    const keywords = prompt
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .split(" ")
      .slice(0, 3)
      .join(",");
    const fallbackUrl = `https://picsum.photos/seed/${encodeURIComponent(keywords || "cinematic")}/1280/720`;
    
    return res.json({
      imageUrl: fallbackUrl,
      warning: "Successfully fell back to curated static generation due to API constraints.",
      info: error.message || error
    });
  }
});

/**
 * Resilient local fallback builder
 */
function createFallbackStoryboard(prompt: string) {
  const keywords = prompt.substring(0, 30);
  return {
    title: `Project: ${prompt.split(" ").slice(0, 3).join(" ") || "Imaginarium"}`,
    genre: "Cinematic Dramatic Sequence",
    logline: `A custom-tailored sequence inspired by: "${prompt}"`,
    directorNotes: "Fell back to automatic template orchestration. Each frame is designed with high cinematic composition, standard three-act dramatic narrative arcs, and dynamic widescreen crops.",
    scenes: [
      {
        id: `sc-f-1-${Date.now()}`,
        title: "Act I: The Inception",
        description: `Establishing shot launching the narrative of "${keywords}..." with quiet dramatic tension.`,
        cameraAngle: "Widescreen Panoramic Sweep - Slow creep on the target context.",
        lighting: "Moody atmospheric side-light with cold cyan hues.",
        sound: "Low digital synth rumble. Distant echoes.",
        duration: 5,
        screenplayText: `INT. COLD SPACE - DAY\n\nShadows loom long. The silent atmosphere hangs heavy with expectation. A localized presence initiates.`,
        promptDescription: `${prompt}. Stage 1 visual introduction, moody dramatic atmosphere.`,
        imageUrl: `https://picsum.photos/seed/inception-${encodeURIComponent(keywords)}/1280/720`
      },
      {
        id: `sc-f-2-${Date.now()}`,
        title: "Act II: The Confrontation",
        description: `Macro details exploring variables within the space of: ${keywords}.`,
        cameraAngle: "Extreme Close-Up (ECU) with rich shallow depth of field.",
        lighting: "Saturated rim-light highlighting key profiles and textures.",
        sound: "Tension riser. Crisp organic sound effects aligning with slow clock ticks.",
        duration: 6,
        screenplayText: `EXT. RAIN ENGINE - CONTINUOUS\n\nA sharp gaze meets the surface. Every minute detail is magnified. Tension bubbles past the breaking point.`,
        promptDescription: `${prompt}. Stage 2 visual exploration, close-up, sharp macro focus, neon elements.`,
        imageUrl: `https://picsum.photos/seed/confrontation-${encodeURIComponent(keywords)}/1280/720`
      },
      {
        id: `sc-f-3-${Date.now()}`,
        title: "Act III: The Breakthrough",
        description: `The energetic apex of ${keywords} exploding outwards into intense illumination.`,
        cameraAngle: "Low Angle Dutch Tilt - Dynamic orbital whip-pan.",
        lighting: "Searing warm golden backlighting reflecting off dynamic dust and glass sparks.",
        sound: "Explosive symphonic brass climax, high cinematic sound punch.",
        duration: 6,
        screenplayText: `INT. HORIZON - UNKNOWN\n\nInstantly, the barriers dissolve. A golden burst of volumetric particles redefines the scene. Brightness erupts!`,
        promptDescription: `${prompt}. Stage 3 visual climax, gorgeous slow-motion light explosion, stardust, 4K.`,
        imageUrl: `https://picsum.photos/seed/breakthrough-${encodeURIComponent(keywords)}/1280/720`
      },
      {
        id: `sc-f-4-${Date.now()}`,
        title: "Act IV: The Horizon",
        description: "Expansive wide-screen landscape resolving the aftermath of the breakthrough.",
        cameraAngle: "IMAX Panoramic Drone Elevation. High vertical slow rise.",
        lighting: "Warm golden hour sunset ray reflections highlighting dynamic cloud structures.",
        sound: "Serene ambient strings, fading into soft, inspiring mechanical harmonics.",
        duration: 8,
        screenplayText: `EXT. INFINITE HORIZON - SUNSET\n\nThe dust settles. An unbelievable vista reveals itself. A new sky frames the silhouette of absolute triumph.`,
        promptDescription: `${prompt}. Stage 4 cinematic IMAX resolution, golden sunset, majestic atmosphere.`,
        imageUrl: `https://picsum.photos/seed/horizon-${encodeURIComponent(keywords)}/1280/720`
      }
    ]
  };
}


/**
 * Vite or static asset server pipeline
 */
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🎬 Cinematic App Server running in full-stack mode on port ${PORT}`);
  });
}

startServer();
