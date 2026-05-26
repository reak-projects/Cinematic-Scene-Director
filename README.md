# Cinematic Scene Director

Cinematic Scene Director is an AI-powered web application that generates professional cinematic storyboards, screenplay scenes, and AI-rendered visual keyframes from user prompts. It helps users create structured film-style narratives with scene breakdowns, camera directions, lighting, sound design, and visual storytelling.

---

## 🚀 Features

- Generate cinematic storyboards from prompts
- AI-powered screenplay scene creation
- Exactly 4-scene structured narrative generation
- Camera angle and lighting suggestions
- Sound design notes
- AI-generated cinematic image keyframes
- Interactive storyboard viewing
- Gemini API integration
- Fast React + Vite frontend
- Express backend with fallback handling
- TypeScript support

---
## 🚀 Live Demo

**Deployed URL:** https://cinematic-scene-director-9lw2dzzdy-reak-projects-projects.vercel.app/

> **Note:** This deployment is intended for UI demonstration purposes only. Certain advanced features may be unavailable without the required API keys.


## 🛠 Tech Stack

### Frontend
- React 19
- Vite
- TypeScript
- Tailwind CSS
- Motion
- Lucide React

### Backend
- Node.js
- Express.js
- Gemini API (`@google/genai`)
- dotenv

### Build Tools
- ESBuild
- TSX
- Vite

---

## 📁 Project Structure

```bash
Cinematic-Scene-Director/
│
├── index.html
├── server.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── .env / .env.local
└── src/
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/reak-projects/Cinematic-Scene-Director
cd Cinematic-Scene-Director
```

### Install Dependencies

```bash
npm install
```

### Setup Environment Variables

Create `.env` or `.env.local`

```env
GEMINI_API_KEY=your_gemini_api_key
```

---

## ▶️ Run Locally

```bash
npm run dev
```

Runs app on:

```bash
http://localhost:3000
```

---

## 📦 Available Scripts

### Development Server
```bash
npm run dev
```

### Build Project
```bash
npm run build
```

### Start Production
```bash
npm run start
```

### Type Check
```bash
npm run lint
```

### Clean Build
```bash
npm run clean
```

---

## 🧠 How It Works

1. User enters a cinematic prompt.
2. Backend sends request to Gemini API.
3. Gemini generates structured screenplay + storyboard.
4. AI creates scene descriptions.
5. Keyframe image prompts are generated.
6. Frontend displays interactive cinematic storyboard.

---

## 🔌 API Endpoints

### POST `/api/cinematic/storyboard`

Generates a structured cinematic storyboard.

### Request

```json
{
  "prompt": "A hacker escaping a futuristic city"
}
```

### Response

```json
{
  "title": "Cyber Escape",
  "genre": "Sci-Fi Thriller",
  "logline": "A fugitive hacker races through a collapsing neon city.",
  "directorNotes": "High contrast, fast pacing, dramatic framing.",
  "scenes": [
    {
      "title": "Scene 1",
      "description": "Opening pursuit scene",
      "cameraAngle": "Tracking shot",
      "lighting": "Blue neon glow",
      "sound": "Heavy synth bass",
      "duration": 12,
      "screenplayText": "INT. CITY ALLEY - NIGHT...",
      "promptDescription": "4K cinematic night chase"
    }
  ]
}
```

---

### POST `/api/cinematic/render-image`

Renders AI-based cinematic keyframe images.

### Request

```json
{
  "prompt": "Dark cyberpunk rooftop battle"
}
```

---

## 🎬 Storyboard Output Includes

- Movie Title
- Genre
- Logline
- Director Notes
- Scene Titles
- Camera Angles
- Lighting Setup
- Sound Design
- Scene Duration
- Screenplay Text
- Visual Prompt Descriptions
- Image Keyframes

---

## 🔐 Environment Variables

| Variable | Description |
|---------|---------|
| `GEMINI_API_KEY` | Gemini API key for AI generation |

---

## 🏗 Backend Responsibilities

- Prompt validation
- Gemini API integration
- Storyboard generation
- AI image rendering
- Fallback responses
- Static asset serving
- Dev/production handling

---

## 🎨 Frontend Responsibilities

- Prompt input
- Storyboard rendering
- Scene navigation
- Image previews
- UI animations
- User feedback states

---

## 📈 Future Improvements

- Video storyboard playback
- Export PDF screenplay
- Download scene images
- Timeline editing
- Multiple storyboard themes
- Dark/Light mode
- Prompt history
- Scene regeneration

---

## 🚀 Deployment

Build app:

```bash
npm run build
```

Start server:

```bash
npm run start
```

Deploy on:
- Vercel
- Render
- Railway
- AWS
- DigitalOcean
- Any Node.js hosting platform

---

## 🤝 Contributing

1. Fork repo
2. Create branch
3. Commit changes
4. Push changes
5. Open Pull Request

---

## 📝 License

MIT License

---

## 👨‍💻 Author

Built using React, Vite, Express, TypeScript, and Gemini API for AI-powered cinematic storytelling.
