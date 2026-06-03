# Plan — Stocker

## Stack (chosen)
- **Framework:** Next.js 14 (App Router) + TypeScript — first-class Vercel target, file-based API routes.
- **Styling:** Tailwind CSS, custom dark "trading terminal" theme (tokens in `tailwind.config.ts`).
- **Charts:** `lightweight-charts` (TradingView OSS) for candlesticks + indicator panes; `recharts` for allocation pies.
- **Data:** `yahoo-finance2` (server-side only) in API routes. NSE `.NS`, BSE `.BO`, indices `^…`.
- **State/Storage:** React state + browser `localStorage` (portfolio, watchlists). No server DB → $0 on Vercel.
- **Icons:** `lucide-react`.

## Architecture
```
Browser (client components, localStorage)
        │  fetch()
        ▼
Next.js API routes (serverless, Node runtime)
        │  yahoo-finance2
        ▼
Yahoo Finance public endpoints
```
- Client never calls Yahoo directly (avoids CORS, hides nothing sensitive but centralizes shaping/caching).
- API routes set `Cache-Control: s-maxage` so Vercel's edge caches quotes briefly → fewer upstream calls.
- Portfolio math (`computeHoldings`, `xirr`) is pure and unit-testable in `lib/portfolio.ts`.

## Key modules
| Path | Responsibility |
|---|---|
| `app/api/*` | quote, search, history, movers, fundamentals, news, screener |
| `lib/yahoo.ts` | quote mapping helpers |
| `lib/indicators.ts` | SMA/EMA/RSI/MACD/Bollinger math |
| `lib/portfolio.ts` | localStorage store, holdings, XIRR, watchlists |
| `components/charts/*` | PriceChart, RSI, MACD |
| `app/(pages)` | Dashboard, Stock, Portfolio, Watchlist, Screener |

## ADR-001: localStorage over a database
**Decision:** Persist portfolio/watchlists in the browser. **Why:** single private user, zero cost, instant on Vercel, no auth needed. **Trade-off:** single-device; mitigated by JSON import/export. **Reversible:** swap the store functions in `lib/portfolio.ts` for Vercel KV/Postgres later.

## ADR-002: Yahoo Finance as the free data source
**Decision:** `yahoo-finance2`. **Why:** free, broad NSE/BSE + indices coverage, fundamentals + news in one library. **Trade-off:** ~15-min delayed, unofficial API. **Reversible:** routes are thin adapters; a broker API can replace `lib/yahoo.ts`.
