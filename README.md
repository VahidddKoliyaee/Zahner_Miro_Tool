# Zahner Materials Tool — Miro

A Miro **toolbar tool** (side panel) that lets designers select a sticky note and instantly find matching materials and systems from [azahner.com](https://www.azahner.com) using AI.

---

## Folder Structure

```
Zahner_Miro_Tool/          ← your repo root
├── src/
│   ├── components/
│   │   ├── Panel.tsx / .module.css
│   │   ├── Header.tsx / .module.css
│   │   ├── ModeTabs.tsx / .module.css
│   │   ├── StickyInput.tsx / .module.css
│   │   ├── ManualInput.tsx / .module.css
│   │   ├── ResultCard.tsx / .module.css
│   │   ├── Results.tsx / .module.css
│   │   └── States.tsx / .module.css
│   ├── data/
│   │   └── catalog.ts
│   ├── hooks/
│   │   ├── useMiro.ts
│   │   └── useSearch.ts
│   ├── lib/
│   │   └── search.ts
│   ├── styles/
│   │   └── global.css
│   ├── types/
│   │   └── index.ts
│   ├── index.ts
│   └── panel.tsx
├── index.html
├── panel.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Setup

### 1. Install & run

```powershell
cd C:\Users\vkoliyaee\Documents\GitHub\Zahner_Miro_Tool
npm install
npm start
```

App runs at `http://localhost:3000`

### 2. Configure Miro

1. Go to [developers.miro.com](https://developers.miro.com) → your app
2. **App URL** → `http://localhost:3000`
3. **Features → Web SDK** → enable
4. Upload an icon (any SVG)
5. **Permissions** → `boards:read`
6. Install app on a board

### 3. Use it

- Click the tool icon in Miro's left toolbar
- **From Sticky**: click any sticky note → its text auto-fills → click **Find matches**
- **Type Query**: type anything (e.g. "double curvature", "coastal patina", "sun shading")
- Results show matched systems, materials, and surfaces with AI reasoning + links to azahner.com

---

## Deploy

```powershell
npm run build
# Upload dist/ to Netlify/Vercel
# Update App URL in Miro settings
```
