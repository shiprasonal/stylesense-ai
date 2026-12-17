# 👗 StyleSense AI

An AI-powered fashion stylist built with React, Tailwind CSS, Node.js + Express and the Groq API. Tell it your gender, hairstyle, occasion, weather, and mood — and it designs a complete outfit with a live animated Virtual Mirror avatar, an interactive Color Harmony Wheel, a Skin/Hair Color Match Engine, and a follow-up Stylist Chat.

---

## ✨ Features

- Gender & Hairstyle Selector — Female (Ponytail / Bun) and Male (Short Fade / Quiff)
- Virtual Mirror Try-On — Animated SVG avatar that wears outfit colors live
- AI Outfit Generation — Complete look + 4–5 color palette with hex codes & harmony
- Color Harmony Wheel — Canvas color wheel + WCAG contrast ratios
- Color Match Engine — Skin/hair tone suitability score
- Ask Stylist — Follow-up styling chat
- Moodboard PNG Download — html2canvas export
- Recent Looks — localStorage save/delete
- Surprise Me — Random styling

## 🛠️ Tech Stack
React + Vite | Tailwind CSS | Node.js + Express | Groq API | Framer Motion | html2canvas | lucide-react | localStorage | ESLint + Git

## 🔐 How It Works
Browser calls Express server -> server calls Groq API with secret key in server/.env -> returns JSON -> UI renders Virtual Mirror, palette, wheel, chat.

## 🚀 Installation
1. git clone https://github.com/shiprasonal/stylesense-ai.git
2. cd stylesense-ai/server && npm install
3. cd ../client && npm install
4. Create server/.env with GROQ_API_KEY=gsk_your_key_here and PORT=5000
5. Run server: cd server && npm run dev
6. Run client: cd client && npm run dev

## 👩‍💻 Author
Shipra Sonal — https://github.com/shiprasonal
