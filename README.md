# Samajh AI

A bilingual (Roman Urdu + English) AI-literacy companion built for students in under-resourced schools. Text-first, works on low bandwidth, no jargon. Built for the **AI for SDGs — Global Youth AI Future Innovation Competition 2026** (Track: AI for LDCs).

- **Tutor** — live bilingual AI chat that explains any AI/tech concept
- **Spot the Fake** — 8 misinformation-literacy exercises with bilingual explanations
- **Literacy Quiz** — 8 bilingual questions covering core AI concepts
- **Pilot & About** — live, anonymous usage counters (sessions/questions/quiz completions) — this is your real-world pilot evidence for the competition's TRL 6 requirement

## Tech stack

React + Vite + Tailwind CSS, deployed as a static site with two small Vercel serverless functions (`/api/tutor`, `/api/log`, `/api/stats`).

## 1. Run locally

```bash
npm install
cp .env.example .env.local
# open .env.local and paste your Anthropic API key
npm run dev
```

The Tutor tab needs ANTHROPIC_API_KEY to work locally — get a key at console.anthropic.com. The rest of the app (quiz, misinformation module) works without any key.

## 2. Deploy on Vercel
Push this folder to a GitHub repo.

Go to vercel.com/new and import the repo. Vercel auto-detects the Vite framework — no config changes needed.

Before the first deploy (or right after), go to Project Settings → Environment Variables and add:

ANTHROPIC_API_KEY — your key from console.anthropic.com. Without this, the Tutor tab will return a friendly setup-error message instead of crashing.

Deploy.

Optional: turn on real pilot-data logging
The Pilot & About tab reads live usage counters from Vercel KV. Without it, the app still works fine — the counters just stay at zero.

To enable it:

In your Vercel project, go to Storage → Create Database → KV, and connect it to this project. Vercel automatically injects the KV_REST_API_URL and KV_REST_API_TOKEN environment variables — you don't need to copy anything by hand.

Redeploy. The About tab will now show real counts as people use the app.

This is what turns the app from a static demo into a genuine pilot instrument: send the deployed link to real students, have them try all three modules, and the counters become your evidence that the project has moved past the lab stage — which is what TRL 6 is checking for.

```
samajh-ai/
├─ api/
│  ├─ tutor.js      # calls the Claude API for bilingual explanations
│  ├─ log.js        # increments usage counters in Vercel KV
│  └─ stats.js      # reads usage counters for the About tab
├─ src/
│  ├─ components/   # Hero, Tabs, Tutor, Misinfo, Quiz, About, Stitch
│  ├─ data/         # claims.js, quiz.js — edit these to add more content
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
└─ vercel.json## 3. Project structure
```

## Notes for the competition write-up

1.Usage counters are anonymous and aggregated — no names or personal data are collected, only counts of sessions/questions/quiz completions.

2.To strengthen your TRL 6 case: after a real pilot, screenshot the About tab's live numbers, and collect 3–5 direct quotes from student testers about what confused them or helped them.
