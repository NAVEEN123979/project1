# AI Playground Prototype (Improved)

This project is a frontend-only Next.js + TypeScript + Tailwind prototype with enhancements:
- Modern UI styling + Framer Motion animations
- Typing / streaming mock responses
- Template loader + delete + localStorage persistence
- Polished dark mode colors and tokens
- Chat bubbles, timestamps, copy response, auto-scroll
- Mobile responsive drawer sidebar and hamburger
- Sidebar icons
- Optional OpenAI proxy: pages/api/chat will forward to OpenAI if OPENAI_API_KEY is set, otherwise it returns mock streaming

## Run locally
1. `npm install`
2. `cp .env.example .env.local` and add `OPENAI_API_KEY` if you want real responses
3. `npm run dev`
4. Open http://localhost:3000
