# ?? StyleSense AI

An AI-powered fashion stylist built with React, Tailwind CSS, Node.js + Express and the Groq API. Users select their gender, hairstyle, occasion, weather and mood, and StyleSense AI builds a complete outfit: a live animated Virtual Mirror avatar, a structured 5-colour palette with hex codes, an interactive Color Harmony Wheel, a skin/hair tone Color Match Engine, and a follow-up Stylist Chat.

Live demo: https://stylesense-ai-sepia.vercel.app/

---

## ? Features

- **Gender & Hairstyle Selector** — Female (Ponytail / Bun) and Male (Short Fade / Quiff).
- **Virtual Mirror Try-On** — Animated SVG avatar that wears the AI-generated outfit colours live, with blinking eyes, gentle floating motion, sparkles, necklace, earrings, handbag and watch.
- **AI Outfit Generation** — Complete look (top, bottom, footwear, outerwear, accessories) with a 4–5 colour palette, hex codes, colour harmony type, mood vibe and styling tips.
- **Color Harmony Wheel** — Interactive HTML5 canvas colour wheel that plots your palette colours by hue and saturation, and displays WCAG contrast ratios against white.
- **Color Match Engine** — Select your skin tone (Fair / Wheaty / Dusky / Deep) and hair tone (Black / Dark Brown / Brown / Blonde) to get a live suitability score (%) with a per-colour breakdown.
- **Ask Stylist** — Follow-up styling chat about the generated outfit (e.g., "Can I swap heels for flats?" or "Will this suit my skin tone?").
- **Moodboard PNG Download** — Export the complete outfit look as a styled PNG image using html2canvas.
- **Recent Looks** — Save up to 8 outfits in localStorage, reopen any look, delete individual looks (×), or clear all.
- **Copy Color Hex** — Click any swatch to copy its hex code with a "Copied!" confirmation.
- **Surprise Me** — Randomly picks gender, hairstyle, occasion, weather and mood.
- **Responsive Layout** — Clean cream/pink/purple UI that works smoothly on phones and desktops.

---

## ??? Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Component-based UI and fast development setup |
| Tailwind CSS | Responsive styling and custom design tokens |
| Node.js + Express | Small backend that keeps the API key secret |
| Groq API (openai/gpt-oss-120b) | Generates the outfit and palette as structured JSON |
| Framer Motion | Avatar animations, blink, floating, card transitions |
| html2canvas | Exports the outfit moodboard as PNG |
| lucide-react | Clean icons across the UI |
| localStorage | Saves recent looks in the browser |
| ESLint + Git | Code quality and version control |

---

## ?? How It Works

The browser never talks to the AI directly. It sends the occasion, weather, mood and gender to an Express server (/api/outfit), and the server calls the Groq API using a secret key stored in server/.env. This keeps the API key out of the frontend code.

The second route (/api/chat) receives the current outfit JSON plus the user's question and returns plain-text stylist advice.

The .env file is listed in .gitignore, so the API key is never committed.

---

## ?? Project Structure

    stylesense-ai/
    +-- client/
    ¦   +-- public/
    ¦   +-- src/
    ¦   ¦   +-- components/
    ¦   ¦   ¦   +-- VirtualMirror.jsx      # Animated avatar (gender + hairstyle)
    ¦   ¦   ¦   +-- ColorWheel.jsx         # Canvas colour wheel + contrast ratios
    ¦   ¦   ¦   +-- ColorMatchEngine.jsx   # Skin/hair tone suitability score
    ¦   ¦   +-- utils/
    ¦   ¦   ¦   +-- api.js                 # Fetch wrapper for the backend
    ¦   ¦   +-- App.jsx
    ¦   ¦   +-- main.jsx
    ¦   ¦   +-- index.css
    ¦   +-- tailwind.config.js
    ¦   +-- postcss.config.js
    ¦   +-- package.json
    +-- server/
    ¦   +-- index.js                       # Express server and Groq prompts
    ¦   +-- .env                           # (ignored — add your key here)
    ¦   +-- .gitignore
    ¦   +-- package.json
    +-- .gitignore
    +-- README.md

---

## ?? Installation

Clone the repository:

    git clone https://github.com/shiprasonal/stylesense-ai.git
    cd stylesense-ai

Install dependencies:

    cd server
    npm install
    cd ../client
    npm install

Get a free Groq API key from https://console.groq.com. Sign in, go to API Keys -> Create API Key, and copy the key (gsk_...).

Create a .env file inside server/:

    GROQ_API_KEY=your_api_key_here
    PORT=5000

Start the backend and the frontend in two separate terminals:

Terminal 1 — backend:

    cd server
    npm run dev

Terminal 2 — frontend:

    cd client
    npm run dev

Open `http://localhost:5173` in your browser.

---

## ?? How to Use

1. Pick **Gender** (Female / Male) and a **Hairstyle**.
2. Choose **Occasion**, **Weather** and **Mood**.
3. Click **Generate Outfit** and wait a few seconds for the AI.
4. Explore the Virtual Mirror, Color Palette, Color Harmony Wheel, Color Match Engine, Pieces, Accessories and Styling Tips.
5. Ask follow-up questions in **Ask Stylist**.
6. Use **Download PNG** to save the look as a moodboard, and reopen or delete saved outfits from **Recent Looks**.

---

## ?? Notes

- Outfit colours, fabrics and styling tips are AI-generated guidance. Use them as inspiration.
- Model names change over time. If you see a model_not_found error from Groq, update the MODEL constant in server/index.js to a currently supported model.
- Never commit your .env file. It is listed in .gitignore.

---

## ?? What I Learned

- Building a small Express backend so the API key never reaches the browser.
- Writing prompts that make an AI return structured JSON with response_format: json_object.
- Building custom SVG components with Framer Motion for a live animated fashion avatar.
- Using the HTML5 Canvas API to draw a colour wheel and compute WCAG contrast ratios.
- Exporting React DOM to PNG using html2canvas.
- Managing persistence with localStorage, including per-item delete and clear-all.
- Using Git and GitHub, including keeping secrets out of a repository with .gitignore.

---

## ????? Author

**Shipra Sonal**

- GitHub: https://github.com/shiprasonal
- LinkedIn: https://www.linkedin.com/in/shipra-sonal-554a50258/

---

? If you find this project interesting, feel free to explore the repository!
