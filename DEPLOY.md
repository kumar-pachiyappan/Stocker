# 🚀 Deploying Stocker (free)

Stocker is a standard **Next.js 14** app. The data sources are all free-tier APIs, so it
hosts comfortably on any free Next.js platform. **Vercel is the easiest** (native Next.js).

> You don't commit secrets. `.env.local` is gitignored — you set the keys in the host's
> dashboard instead. Copy [`.env.example`](.env.example) for the full list of variable names.

---

## ✅ Pre-flight (once)

```bash
npm install
npm run build      # must succeed
npm test           # 26 unit tests should pass
```

If both pass, you're ready to deploy.

---

## Option A — Vercel (recommended, free)

**Via GitHub (easiest):**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) → **Import** the repo.
3. Framework preset auto-detects **Next.js** — leave build settings default.
4. Open **Environment Variables** and add the keys from `.env.example`
   (`EODHD_API_KEY`, `GEMINI_API_KEY`, `OPENROUTER_API_KEY`, `NVIDIA_API_KEY`,
   `MASSIVE_API_KEY`, `ALPHAVANTAGE_API_KEY`). Set each for **Production + Preview**.
5. **Deploy.** Done — you get a `*.vercel.app` URL.

**Via CLI:**
```bash
npm i -g vercel
vercel            # first run links/creates the project
# add each secret:
vercel env add EODHD_API_KEY production
vercel env add GEMINI_API_KEY production
# …repeat for the other keys…
vercel --prod     # deploy to production
```

> Vercel Hobby is free. The dashboard route fans out to ~32 funds on a cold start; it's
> set to `maxDuration = 60`s so it won't time out. Server-side caches reset on cold starts
> (just means an occasional re-fetch) — totally fine for this app.

---

## Option B — Netlify (free)

1. Push to GitHub → [app.netlify.com](https://app.netlify.com) → **Add new site → Import**.
2. Build command `npm run build`, publish handled by the **Next.js Runtime** (auto-installed).
3. **Site settings → Environment variables** → add the keys from `.env.example`.
4. Deploy.

---

## Option C — Self-host (Docker) — Render / Railway / Fly.io / any VPS

A [`Dockerfile`](Dockerfile) is included (uses Next.js `standalone` output → tiny image).

```bash
docker build -t stocker .
docker run --env-file .env.local -p 3000:3000 stocker
# → http://localhost:3000
```

- **Render / Railway:** create a new Web Service from the repo, runtime = Docker, add the
  env vars in their dashboard. Both have free tiers.
- **Fly.io:** `fly launch` (detects the Dockerfile), `fly secrets set EODHD_API_KEY=…`, `fly deploy`.

---

## Option D — Plain Node server (VPS)

```bash
npm install
npm run build
# provide env vars (e.g. an .env.local file or real env), then:
npm start          # serves on http://localhost:3000 (set PORT to change)
```
Put Nginx/Caddy in front for HTTPS, or run behind a process manager (pm2/systemd).

---

## 🔑 Environment variables

| Variable | Powers | Needed? |
|---|---|---|
| `EODHD_API_KEY` | Indian indices, global ETF quotes, forex, EOD charts | **Strongly recommended** |
| `MASSIVE_API_KEY` | US ETF intraday charts (Polygon) | Optional |
| `ALPHAVANTAGE_API_KEY` | Global-quote fallback | Optional |
| `GEMINI_API_KEY` / `OPENROUTER_API_KEY` / `NVIDIA_API_KEY` | AI chat + fund AI analysis (any one works; they fail over) | Optional |
| *(none)* | **Mutual funds** via mfapi.in — funds, explorer, charts, dashboard movers | Always free, no key |

**Graceful degradation:** with zero keys the whole mutual-fund side still works (mfapi is keyless).
Missing EODHD → indices/global blank. Missing all AI keys → `/chat` + AI tab disabled.

⚠️ **Rotate the keys** you shared earlier before going public, and paste the fresh ones into
your host's env settings.

---

## 🧾 Post-deploy smoke test

Open these on your live URL:
- `/` dashboard (indices + fund movers load)
- `/explorer` search a fund → `/fund/<code>` opens with NAV chart
- `/global` region tabs (US/UK/Europe) show prices
- `/chat` returns a streamed answer
- `/tools` calculators compute live
