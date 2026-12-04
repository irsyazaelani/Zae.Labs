# Zae Labs

Personal portfolio & brand landing page for **Zae Labs** (Irsya Zaelani) — AI workflows, prompt systems, and web development experiments for modern builders.

## Stack

- **React 18** + **Vite 5** + **TypeScript**
- **Tailwind CSS** + **Framer Motion** + **GSAP ScrollTrigger**
- **lucide-react** & **react-icons**
- **Vercel Serverless Functions** (`/api/zae-chat`, `/api/zae-tts`)

## Development

```bash
# Install dependencies
npm ci

# Start dev server
npm run dev

# Type-check & build for production
npm run typecheck
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel (Recommended)

1. Push folder ini ke GitHub (atau jalankan `npx vercel --prod` dari folder ini).
2. Di **Vercel → Project Settings → Environment Variables**, tambahkan:
   - `GEMINI_API_KEY` = API key dari [Google AI Studio](https://aistudio.google.com/apikey) (lihat `env.example`).
3. Framework preset otomatis terbaca sebagai **Vite** via `vercel.json`, output di `dist`, dan `/api/*` otomatis aktif sebagai serverless function.

## Project Structure

```text
├── api/
│   ├── zae-chat.js          # Gemini AI chat serverless endpoint
│   └── zae-tts.js           # Neural Indonesian TTS serverless endpoint
├── public/                  # Static images & favicon.svg
├── src/
│   ├── App.jsx              # Main sections, navigation, tools & modals
│   ├── index.css            # Fonts, Tailwind CSS, animations
│   ├── main.jsx             # React entry point
│   └── components/ui/       # 3D Drum, Contribution Skyline, Timeline, Dock, Orb
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.js
```
