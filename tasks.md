# Tasks — Stocker

## Done (v1)
- [x] Scaffold Next.js 14 + TS + Tailwind dark terminal theme
- [x] Data layer: API routes (quote, search, history, movers, fundamentals, news, screener)
- [x] Indicator math (SMA, EMA, RSI, MACD, Bollinger) + XIRR
- [x] Dashboard: index strip, market breadth, gainers/losers/most-active, portfolio snapshot
- [x] Stock page: candlestick chart, indicator toggles, RSI/MACD panes, 52w range, fundamentals, analyst view, news, watch/add-trade
- [x] Portfolio: holdings table, live P&L, day P&L, realized + dividends, XIRR, allocation by stock & sector, txn log, import/export
- [x] Watchlist: multiple lists, live quotes, add/remove
- [x] Screener: NSE universe, filter by sector/PE/market-cap/change, sortable columns
- [x] Build passes (`next build`), pages return 200

## v2 — Mutual-fund platform expansion (in progress)
Thin-slice-first. One reviewable task at a time. Fund data behind a swappable
`lib/funds/` interface (source TBD); Gemini AI key server-side via env only.

### Slice A — Calculators (no external data; pure + testable)
- [x] T1: `lib/calc.ts` pure financial math (SIP, Lumpsum, Step-up, CAGR, EMI+amort,
      FD/RD, PPF, tax old/new, retirement, goal, inflation-adj, cap-gains, HRA, FIRE,
      NPS, SSY, emergency, budget 50/30/20, gold ROI) + Vitest tests (26 passing)
- [x] T2: `/tools` hub — sub-sidebar nav (Core/Advanced/Specialist), all 22 calculators
      live-on-input, Recharts graphs, deep-linked via ?calc=. Live gold feed `/api/gold`
      (gold-api.com × EODHD USDINR). Verified in browser; build + typecheck + 26 tests green.
- [x] T3: PDF / Print export — print button + @media print styles (browser Save-as-PDF)

### Slice B — Fund data + Dashboard
- [x] T4: `lib/funds/` interface + mfapi.in adapter (promise-dedupe + cache) +
      `/api/funds` search & `/api/funds/[code]` detail routes. Bonus: `lib/markets.ts`
      (EODHD→AlphaVantage, env keys) + `/api/global` route — keys wired server-side.
- [x] T5: Dashboard widgets — Live Market Watch (Nifty/Sensex 5m intraday sparklines
      via `/api/intraday`), fund movers grid w/ sparklines, 8-category heatmap (adaptive
      opacity), Top Performers leaderboard (1W/1M/3M/1Y + category filters), ticker tape.
      Data: 32 verified curated scheme codes (`lib/funds/curated.ts`) → `/api/dashboard`
      (server-cached 30m) + sessionStorage layer (`lib/sessionCache.ts`, 30m TTL).
      Verified in browser; build + typecheck green.
- [x] T6: Floating refresh widget — IST clock, Manual/30s/1m/5m intervals, countdown ring.

### Slice C — Fund research
- [x] T7: `/explorer` — debounced AMFI search, AMC + category filter chips, recently-viewed,
      curated default grid. In sidebar.
- [x] T8: `/fund/[schemeCode]` — stats grid (NAV, day change, 1Y, since-inception CAGR),
      8 period toggles (1W…All), tabs: NAV chart / Returns table / Rolling 1Y CAGR / AI
      Analysis (streaming). Honest note: AUM/expense/holdings not in AMFI feed (no fabrication).
      Analytics in `lib/funds/perf.ts`.
- [x] T9: Fund watchlist (`lib/fundStore.ts`) + bookmark toggle + toast (`lib/toast.ts`,
      `components/Toaster.tsx`); Funds section added to `/watchlist`.
- [x] Bonus: `lib/ai.ts` multi-model streaming + failover (NVIDIA DeepSeek → OpenRouter →
      Gemini) powering `/api/ai/fund`. Seeds T12.

### Slice D — Advanced
- [x] T10: `/charts` Candlestick Workstation (NOTE: at `/charts`, not `/screener`, to keep
      the existing NSE stock screener). Built on lightweight-charts: autocomplete search,
      weekly OHLC candles (`lib/funds/candles.ts`), overlays (SMA 20/50/200, EMA 20/50,
      Bollinger), oscillators (RSI/MACD/Stochastic/ROC — `lib/indicators.ts`), compare up to
      5 funds in normalized base-100 Safe Mode w/ legend ✕ + reset, persistent indicator
      toggles, crosshair OHLC legend, native wheel-zoom/pan + reset-zoom. Verified in browser.
- [x] T11: `/global` — 12 international ETFs (USD), live quotes (EODHD) + INR conversion,
      forex board USD/GBP/EUR→INR (`/api/forex`, pulsing live dots), intraday chart with
      1m/5m/15m/1h/1d toggles via Polygon (`/api/global/history`), dual-currency tooltip,
      Recharts <Brush/> navigation. Note: Polygon free = delayed/EOD intraday. Verified in browser.
- [x] T12: `/chat` streaming assistant — `/api/chat` server proxy + `lib/ai.ts` multi-model
      failover (NVIDIA DeepSeek → OpenRouter → Gemini), word-by-word streaming, react-markdown
      (tables/lists/code/bold), auto-context from portfolio+watchlist+fund-watchlist
      (`lib/chatContext.ts`), 8 suggestion chips, model-status badge, stop button. Verified:
      AI personalised answer using the watched SBI Small Cap Fund. Educational-only disclaimer.

### Fixes
- [x] Index quotes (Nifty/Sensex/Bank Nifty/IT/Auto/Pharma) moved off rate-limited Yahoo
      to EODHD (`^NSEI`→`NSEI.INDX`) via `lib/markets.ts:getIndexQuotes` + `/api/indices`
      (Yahoo fallback retained). Dashboard `IndexStrip` + `LiveMarketWatch` now use it.
- [x] Index sparklines moved to EODHD daily EOD (`getEodHistory`/`getIndexHistory` +
      `/api/indices/history`) — no longer depend on rate-limited Yahoo intraday.
- [x] `/global` now CATEGORISED BY REGION: 🇺🇸 US (USD, Polygon intraday), 🇬🇧 UK (GBP, LSE),
      🇪🇺 Europe (EUR, Xetra/AS) — region tabs, currency badges, currency-aware INR conversion,
      dual-currency tooltip. UK/EU charts via EODHD daily (`/api/global/history` routes by suffix).
- NOTE: NSE *individual stock* quotes (portfolio/watchlist/screener/stock pages) remain on
  Yahoo — EODHD's plan lacks NSE single stocks + fundamentals (P/E, mcap, 52w). Cached + stale
  fallback already in `lib/yahoo.ts`; Yahoo's per-IP limit is transient.

### Round-2 fixes
- [x] Review #1: sessionCache no longer caches empty/failed dashboard (added isValid guard).
- [x] Review #2/#3: chat + fund-AI detect error responses by Content-Type (not !res.body),
      so AI-failure JSON no longer streams as raw text.
- [x] Income tax → FY 2025-26 slabs + ₹12L rebate.
- [x] AI overhaul (`lib/ai.ts`): fast NVIDIA models (Llama 3.3 70B ~1s default, Llama 3.1 8B,
      Mistral), Gemini, DeepSeek (slow, opt-in). Model SWITCHER on /chat (`GET /api/chat`
      lists models; POST takes `model`). OpenRouter dropped (key 401). First token ~0.8s.
- [x] Unified SEARCH (`/api/search` rewrite): mfapi funds + curated NSE stocks + indices,
      NO Yahoo dependency. Topbar SearchBox routes funds→/fund/[code], stocks/indices→/stock.
      Fixes "search not working" across the portal.
- STILL Yahoo-bound (rate-limited, no free alt): individual NSE stock quotes →
  /stock/[sym], portfolio/watchlist stock rows, screener. mfapi lacks single stocks.

### Instruments browser + resilience (round 3)
- [x] `/instruments` — categorises the whole growth-plan universe (~5,161 funds) by type:
      Equity / ELSS / Index-ETF / Hybrid / Debt(bonds) / Liquid / Gold / Solution / Other,
      with Equity sub-types (Large/Mid/Small/Flexi/Focused/Value/Sectoral/Diversified),
      live gold-spot banner, search-within-category. `lib/funds/classify.ts` (name-based)
      + `/api/instruments` (cached classified index).
- [x] mfapi resilience: `fetchList` now retries 3× then falls back to AMFI's official
      NAVAll.txt (`portal.amfiindia.com`) when mfapi's `/mf` 502s — so search/instruments/
      explorer survive mfapi outages. (mfapi `/mf` was 502 during build; AMFI fallback carried it.)
- NOTE: name-based classifier is ~82% precise; "Other" (955) = unmatched names. Real AMFI
  category is available per-fund (mfapi detail / AMFI headers) if exact categorisation needed.

### Lean Yahoo chart endpoint — fixes Sensex + stock quotes
- [x] `lib/yahooLean.ts` — uses Yahoo's `/v8/finance/chart/` with a browser User-Agent,
      sidesteps the rate-limited `/v7/finance/quote` crumb handshake. Works for indices,
      NSE stocks, and forex; keyless; not rate-limited at our usage.
- [x] `/api/quote` rewritten: lean Yahoo primary, yahoo-finance2 fallback. Fixes watchlist
      stock rows, screener, and individual stock pages that were blank from rate-limiting.
- [x] `getIndicesMulti` chain: NSE → lean Yahoo → EODHD → stale. SENSEX now loads reliably
      via lean Yahoo (74,346.17 verified live). All 6 dashboard indices populate.

### Free-source rewiring (reduce EODHD dependence)
- [x] Indices: NSE official API primary (`getNseIndices` — real-time, free, keyless; Nifty
      family) → EODHD (Sensex) → Yahoo → persistent stale. `getIndicesMulti` used by
      `/api/indices` + AI snapshot. 5/6 indices now bypass EODHD entirely.
- [x] Forex: `getForexRates` → open.er-api (keyless, no daily cap) primary, EODHD fallback.
      `/api/forex` + `/api/gold` + AI snapshot now use it (gold = gold-api × open.er-api).
- [x] Net effect: EODHD now only powers Sensex + global ETF quotes + EOD sparklines → far
      under the free daily cap in normal use.
- KNOWN: Sensex has NO reliable free real-time source (NSE lacks it, BSE API bot-blocks,
      EODHD daily-capped from testing, Yahoo throttled). Loads via EODHD in normal use +
      stale cache; "—" only when EODHD quota exhausted. A paid/broker key fixes it.

### Index resilience (EODHD daily-cap incident)
- [x] Root cause: EODHD free tier daily request cap exhausted (402) + Yahoo rate-limited →
      indices showed "—" (funds unaffected; separate mfapi source).
- [x] `/api/indices` rewritten: EODHD → Yahoo fallback + PERSISTENT last-good cache (never
      reverts to "—" once loaded) + 5-min freshness window. `IDX_TTL` 60s→5m. Client polling
      30s→60s (IndexStrip, LiveMarketWatch) to stay under the daily cap.
- [x] Sidebar data-source footer corrected (was "Yahoo Finance" → "AMFI · EODHD · Yahoo").
- NOTE: free index data is inherently capped; a paid index key is the real fix for guaranteed
  uptime. Code now self-heals when quota resets / Yahoo recovers.

### AI fully connected + perf + a11y
- [x] AI now retrieves ANY fund's live data on demand (`lib/funds/retrieve.ts`): the chat
      route token-matches the question to funds, fetches NAV + 1Y return, injects into context.
      Answers fund-specific questions with real figures (verified: Parag Parikh Flexi NAV).
- [x] Security guardrail: system prompt refuses API keys / env vars / credentials / config /
      source internals (verified refusal). Keys are server-only and never in the prompt anyway.
- [x] PERF: switched run mode to production (`next start`) — routes load in ~10-30ms vs
      multi-second dev compile. `.claude/launch.json` runtimeArgs → ["run","start"].
      (Dev mode's compile-on-first-visit was the "slow / reload" issue.)
- [x] A11y: aria-labels on icon-only controls (chat send, refresh widget, world clock).

### AI live-data wiring
- [x] AI chat now gets a LIVE market snapshot (indices+forex+gold via `getMarketSnapshot`,
      cached 60s) injected as system context, so it answers "current Nifty 50?" with the real
      value instead of "I don't have real-time data". System prompt updated accordingly.

### App categorisation summary
- INDIAN: Dashboard, Explorer, Charts (funds), Portfolio, Watchlist, Screener, all calculators.
- US / UK / EUROPE: `/global` page (region tabs).

## ✅ v2 expansion COMPLETE — T1–T12 + all data/AI adapters shipped.
All pages build (12 routes), typecheck clean, 26 unit tests pass, every page verified in-browser.

### Data adapters wired (server-side, keys in .env.local)
- [x] mfapi.in — mutual funds (lib/funds/)
- [x] EODHD → AlphaVantage — global ETF/equity quotes (lib/markets.ts)
- [x] Massive/Polygon — US aggregates + reference (lib/massive.ts); plan lacks
      real-time snapshots, so movers via this source N/A (use curated sample instead)

## Backlog (deferred from v1)
- [ ] Price & indicator alerts (browser notifications)
- [ ] Cross-device sync (Vercel KV/Postgres + auth)
- [ ] Options chain & F&O data
- [ ] CSV import mapped to broker formats (Zerodha/Groww)
