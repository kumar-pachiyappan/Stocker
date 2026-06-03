# Stocker — Where Things Are & How to Run

## 📍 Project location
All files live in your connected project folder:

```
C:\Users\Mr K\OneDrive\Documents\Claude\Projects\Stock market Website.
```

## 🗂️ Folder layout
```
Stock market Website.\
├─ README.md             ← full feature list + deploy guide
├─ GETTING_STARTED.md    ← this file
├─ spec.md / plan.md / tasks.md   ← project docs
├─ package.json          ← dependencies & scripts
├─ app\                  ← pages + API routes
│   ├─ page.tsx          ← Dashboard
│   ├─ portfolio\        ← Portfolio tracker
│   ├─ watchlist\        ← Watchlists
│   ├─ screener\         ← Stock screener
│   ├─ stock\[symbol]\   ← Stock detail (charts, fundamentals, news)
│   └─ api\              ← quote, search, history, movers, fundamentals, news, screener
├─ components\           ← UI shell, search, charts, modals
└─ lib\                  ← yahoo helpers, indicators, portfolio engine, formatting
```

> Note: there is no `node_modules\` folder yet — you create it with `npm install` (step 2 below).

## ▶️ Run it locally (3 steps)
1. **Open a terminal** in the project folder.
   - In File Explorer, go to the folder, click the address bar, type `cmd`, press Enter.
2. **Install dependencies** (one time):
   ```bash
   npm install
   ```
3. **Start the app:**
   ```bash
   npm run dev
   ```
   Then open **http://localhost:3000** in your browser.

To stop the server: press `Ctrl + C` in the terminal.

## 🏭 Production mode (optional)
```bash
npm run build
npm start
```

## ☁️ Deploy free to Vercel
1. Push this folder to a GitHub repo.
2. Go to vercel.com → **New Project** → import the repo.
3. It auto-detects Next.js — no settings needed. Click **Deploy.**

(Or run `npm i -g vercel` then `vercel` from the folder.)

## ⚙️ Requirements
- **Node.js 18.18+** (Node 20 LTS recommended). Get it from https://nodejs.org
- Internet access (live data comes from Yahoo Finance; quotes are ~15 min delayed).

## ℹ️ Good to know
- Your **portfolio & watchlists are stored privately in your browser** (localStorage). Use the Export button in the Portfolio page to back them up as JSON.
- If quotes show "—", your network/proxy is blocking Yahoo Finance — the app code is fine.
- This is for personal analysis; not investment advice.
