# Cursor Quest: The First 100 Days

A five-world, click-through interactive experience built as an application
for the Product Marketing Manager role at Cursor — built by Becca Meyer.

## What it is

A single-page React app styled like a classic platformer world map.
Becca's character hops between five worlds, each one pitching a real
growth/marketing idea for Cursor (community, content, engagement,
build-in-public, and long-term vision), ending in a personalized
"hire scorecard" with confetti and a direct email CTA.

Takes about 60–90 seconds to play through.

## Tech stack

- React + TypeScript
- Tailwind CSS v4
- Framer Motion for animation
- Web Audio API for sound effects (no external audio files)
- No backend, no auth, no database — fully static

## Running it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

## Building for production

```bash
npm run build
```

Output goes to `dist/`. This is a fully static site — any static host works.

## Deploying (so you can send a real link)

This is the easiest part. Two good free options:

**Vercel**
1. Push this folder to a GitHub repo (or use `vercel` CLI directly with `vercel deploy`)
2. Import the repo at vercel.com → it auto-detects Vite → deploy
3. You get a URL like `cursor-quest.vercel.app`

**Netlify Drop**
1. Run `npm run build` locally
2. Go to https://app.netlify.com/drop
3. Drag the `dist/` folder in
4. You get a live URL instantly, no account required

## Editing content

All the actual pitch copy lives in `src/worldData.tsx` — that's the one file
you'd touch to change wording, stats, or examples per world. The character
illustration and world-map trail are in `src/components.tsx`. App flow and
the final scorecard are in `src/App.tsx`.
