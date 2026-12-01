# FitTrack — Fitness Tracker

A React + Vite fitness dashboard with activity logging, edit/delete, daily statistics, weekly charts, and browser LocalStorage persistence.

## Run locally

1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Notes
- Activity data is stored in this browser's LocalStorage under `fittrack-activities-v1`.
- The first launch includes two sample activities for today's dashboard preview. You can edit or delete them.
- Charts use Recharts. Icons use lucide-react.
