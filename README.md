# TRIO — NYC Food Crawl (React + Vite + Tailwind v4)

Ported from the single-file app to the AI Studio stack, with all real features kept.

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build
    npm run build      # outputs dist/

## Deploy (Netlify, via Git)
netlify.toml is already set:
- build command: `npm run build`
- publish: `dist`
- functions: `netlify/functions`
Push to GitHub → Netlify installs deps (incl. @netlify/blobs), builds, and serves the
shared-state function. No API keys needed. Use Node 18+.

## What's real
- Finalized 4-day itinerary (src/data.ts)
- Live weather (Open-Meteo, no key)
- Per-day Leaflet maps + Google Maps walking route
- Cross-phone sync of ticked stops + skip/reset (Netlify Blobs) — packing stays per-device
- Chat planner: "mark <place> done", "skip <place>", "unskip <place>", "reset plan"
- STATS uses honest computed numbers (crow-fly walking estimate from coordinates)

The mockups' fake live-GPS tracking / ETA countdown / step & calorie counters were left out
(no real data source).
