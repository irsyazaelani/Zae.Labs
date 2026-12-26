# Zae Labs

Personal portfolio & brand landing page for **Zae Labs** (Irsya Zaelani) — AI workflows, prompt systems, and web development experiments for modern builders.

## Stack

- **React 18** + **Vite 7** + **TypeScript**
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

## Deploy from GitHub with Vercel

1. Buat repository kosong di GitHub. Dari folder proyek ini, jalankan perintah berikut dan ganti URL remote dengan URL repository Anda:

   ```bash
   git init -b main
   git add .
   git commit -m "Prepare Zae Labs for deployment"
   git remote add origin https://github.com/USERNAME/REPOSITORY.git
   git push -u origin main
   ```

   `.gitignore` sudah mengecualikan `node_modules`, `dist`, dan file `.env` lokal.
2. Import repository tersebut dari dashboard Vercel. Framework **Vite**, perintah build, dan folder output `dist` sudah diatur di `vercel.json`.
3. Di **Vercel → Project Settings → Environment Variables**, tambahkan `GEMINI_API_KEY` dari [Google AI Studio](https://aistudio.google.com/apikey) (contoh nama variabel ada di `env.example`).
4. Deploy. Setelah integrasi GitHub aktif, push berikutnya akan memicu deployment baru.

Proyek ini memakai fungsi serverless di folder `api/`, jadi gunakan Vercel sebagai host. GitHub Pages hanya menyajikan file statis dan tidak menjalankan endpoint tersebut.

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
├── .gitignore
├── tailwind.config.cjs
├── tsconfig.json
├── vercel.json
└── vite.config.js
```
