# 📈 Stocker

A personal, professional-grade web terminal for **analysing Indian equities (NSE/BSE) and managing your portfolio** — built for serious, full-time analysis. Dark trading-terminal UI, live-ish market data (free), candlestick charts with technical indicators, fundamentals, a stock screener, watchlists and a full portfolio tracker with XIRR.

> Quotes come from Yahoo Finance (free) and are typically delayed ~15 minutes — ideal for analysis, not HFT.

## ✨ Features

**Dashboard**
- Live index strip: Nifty 50, Sensex, Bank Nifty, Nifty IT/Auto/Pharma
- Market breadth (advancing/declining), Top Gainers, Top Losers, Most Active
- Portfolio snapshot (value, invested, overall & day P&L)

**Stock page** (`/stock/RELIANCE`)
- Candlestick chart with volume; toggle MA20/50/200, EMA21, Bollinger Bands
- RSI(14) and MACD(12,26,9) indicator panes; ranges 1M → 5Y
- 52-week range marker, full quote stats
- Fundamentals: Market Cap, P/E, Fwd P/E, P/B, EPS, Book Value, Dividend Yield, Beta
- Profitability/growth: ROE, ROA, margins, revenue & earnings growth, debt/equity
- Analyst recommendation, mean target & implied upside, company profile, latest news
- One-click **Watch** and **Add Trade**

**Portfolio** (`/portfolio`)
- Add Buy/Sell/Dividend transactions; edit & delete
- Holdings with live LTP, current value, day P&L, overall P&L, weight
- Realized gains + dividends, and **XIRR** (true money-weighted return)
- Allocation donut charts by holding and by sector
- **Import / Export** your data as JSON (private, stored in your browser)

**Watchlist** (`/watchlist`) — multiple named lists, live quotes, add/remove.

**Screener** (`/screener`) — filter the NSE universe by sector, max P/E, min market cap, min day change; sortable columns.

## 🚀 Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:
```bash
npm run build && npm start
```

> ℹ️ Requires outbound internet to `query1/2.finance.yahoo.com`. If quotes show "—", your network/proxy is blocking Yahoo.

## ☁️ Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com → **New Project** → import the repo.
3. Framework preset auto-detects **Next.js**. No env vars needed.
4. **Deploy.** Done — your terminal is live.

(Or: `npm i -g vercel && vercel`.)

## 🧱 Tech
Next.js 14 (App Router) · TypeScript · Tailwind CSS · lightweight-charts · recharts · yahoo-finance2 · lucide-react.

## 📁 Structure
```
app/            pages (dashboard, stock, portfolio, watchlist, screener) + api routes
components/     UI shell, search, charts, modals
lib/            yahoo helpers, indicators, portfolio engine, formatting, symbols
spec.md plan.md tasks.md   project docs (the-builder artifacts)
```

## 🔒 Privacy
Your portfolio and watchlists live only in your browser's `localStorage`. Nothing is uploaded. Use **Export** to back up.

## 🛣️ Roadmap
Price/indicator alerts · cross-device sync (Vercel KV) · options chain · multi-year financial statements · broker CSV import. See `tasks.md`.

---
Built with the-builder. Educational/personal use; not investment advice.
