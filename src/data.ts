import { Storyboard } from "./types";

export const INITIAL_STORYBOARD: Storyboard = {
  id: "the-explosion-of-creation",
  title: "The Explosion of Creation",
  genre: "Sci-Fi / Cinematic Drama",
  logline: "A late-night programmer's routine typing reaches a critical frequency, transforming their monitor into an immersive cinematic gateway that redefines their reality.",
  aspectRatio: "2.39:1", // Cinematic widescreen anamorphic ratio
  directorNotes: "This sequence focuses on sensory contrast. We start in a claustrophobic, monochrome workspace, shifting abruptly into a vibrant, high-exposure cinematic experience. Keep pacing slow and deliberate until the screen explodes in Scene 3.",
  scenes: [
    {
      id: "scene-1-typing",
      title: "Scene 1: The Blueprint",
      description: "A dark, moody room. A creator's hands type rhythmically on a glowing mechanical keyboard. Dust motes dance in the cold blue backlight.",
      cameraAngle: "Extreme Close-Up (ECU) - Macro shot of fingers hovering over illuminated keycaps with high-speed focus.",
      lighting: "Chiaroscuro: Dark shadows with high-contrast cold blue keyboard underglow casting long shadows of fingers.",
      sound: "Rhythmic, tactile mechanical keyboard typing sounds. Quiet late-night ticking underpins the silence.",
      duration: 5,
      imageUrl: "/src/assets/images/creator_hands_1779772726783.png",
      screenplayText: "INT. COLD STUDY - NIGHT\n\nShadows drape the room. The rhythm is relentless. TAP, CLACK, TAP. \n\nBehind a curtain of darkness, fingers cascade across glowing plastic keycaps. The screen remains unseen, yet its cold, static presence hovers over the desk.",
      promptDescription: "A cinematic close-up of a creator's hands typing on a modern, backlit mechanical keyboard. Cozy, dramatic atmosphere, neon keys casting soft light on fingers, dust particles floating in the light beams, shallow depth of field, photorealistic, 4K, movie style."
    },
    {
      id: "scene-2-reflection",
      title: "Scene 2: Digital Eyes",
      description: "The camera is positioned where the screen would be, looking directly at the creator. The bright code of the monitor reflects symmetrically in their dilated eyes.",
      cameraAngle: "Extreme Close-Up (ECU) on eyes. Deep focus on the iris showing a green and blue terminal screen reflection.",
      lighting: "Glow illumination: Saturated neon matrices of amber, cyan, and gold reflecting on skin surfaces and irises.",
      sound: "Low electronic hum. Typing becomes distant, echoey, sound begins to warble as if compressed in low-frequency space.",
      duration: 6,
      imageUrl: "/src/assets/images/eye_reflection_1779772745195.png",
      screenplayText: "INT. COLD STUDY - LATER\n\nA pair of intense, bloodshot EYES stare directly into the monitor. \n\nLINES OF CODE, compile symbols, and digital waterfalls reflect vividly over the glossy depth of pupils. The eyes do not blink. The world inside has taken over.",
      promptDescription: "A cinematic close-up of a person's eyes, with the bright glow of a terminal screen showing code blocks and digital matrices reflecting perfectly in the pupils and iris. Dynamic, dramatic neon lighting, rich eye colors, macro shots, sharp focus, slow motion cinematic film scene feel, 4K resolution."
    },
    {
      id: "scene-3-explosion",
      title: "Scene 3: The Catalyst",
      description: "Suddenly, the glass screen cracks outward, bursting into a brilliant volumetric orange and gold explosion of film frames and stars.",
      cameraAngle: "Slow Motion Wide Angle. The screen explodes forward toward the viewer, light expanding in circular waves.",
      lighting: "High dynamic range shift: Searing white and warm-gold starfield explosion, shattering darkness completely.",
      sound: "Unearthly cinematic boom combined with glass shattering in slow motion. An orchestral riser swells violently.",
      duration: 5,
      imageUrl: "/src/assets/images/screen_explosion_1779772761881.png",
      screenplayText: "INT. COLD STUDY - PROUD MOMENT\n\nSuddenly—\n\nCRACK!\n\nThe screen breaks. Not with glass shards, but with LIGHT. \n\nA cinematic explosion of brilliant gold flares, film particles, and shimmering stardust bursts forth, drowning the room in an blinding, slow-motion cosmos.",
      promptDescription: "A dramatic, cinematic wide slow-motion scene of a computer monitor screen literally exploding outwards in a brilliant flash of bright volumetric golden-orange light beams, flying digital code particles, and film strip sparkles. High-contrast transitional lighting shift from dark coding room to bright burst of stardust, 4K IMAX quality."
    },
    {
      id: "scene-4-cosmos",
      title: "Scene 4: IMAX Horizon",
      description: "The creator is fully integrated into a brilliant 4k wide visual of a cosmic landscape. An endless cybercity sits beneath a gold and twilight sky.",
      cameraAngle: "Panoramic IMAX Wide Shot. The camera sweeps slowly around the creator looking out into the expansive sunset.",
      lighting: "Golden hour sunset blending with high-contrast galactic purples. Soft volumetric fog reflecting on surfaces.",
      sound: "An expansive, awe-inspiring cinematic soundtrack cascade. Elegant French horns and synthesizer sweeps.",
      duration: 8,
      imageUrl: "/src/assets/images/cinematic_masterpiece_1779772776957.png",
      screenplayText: "EXT. CYBER HORIZON - GOLDEN TWILIGHT\n\nThe programmer stands tall at the edge of a high-tech precipice. \n\nBefore them lies an endless, jaw-dropping canvas of neon grids and digital spires, bathed in a beautiful, warm, 4K IMAX twilight. They have entered the film.",
      promptDescription: "A wide, gorgeous cinematic landscape scene depicting a futuristic creator standing at the edge of a high-tech platform, overlooking a vibrant cybernetic city. Warm sunset golden hour lighting blending with deep twilight blues, volumetric atmosphere, rich visual depth, 4K resolution, 16:9 aspect ratio, IMAX film aesthetic."
    }
  ]
};
