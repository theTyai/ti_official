# Think India – MANIT Chapter website

React + Vite single-page site.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for deployment

```bash
npm run build    # output in dist/
npm run preview  # check the production build locally
```

## Where to edit content

The code is organised by feature (`src/features/<area>/`) with shared pieces in `src/shared/`. See [structure.md](structure.md) for the full map.

- `src/features/events/data/events.js` – events (set `featured: true` to show one on the home page)
- `src/features/events/data/awsCommunityDayBhopal2026.js` – the AWS Community Day portal
- `src/features/buzz/buzz.js` – Bharat Buzz editions, lead story and ECI recognition
- `src/features/guests/guests.js` – previous guests
- `src/features/team/team.js` – leadership and student team
- `src/shared/data/stats.js` – impact numbers (used everywhere they appear)
- `src/shared/data/join.js` – joining steps (home page and Sampark)
- `src/shared/data/site.js` – join form link, Instagram, contact email
- Images live in `src/assets/` (prefer `.webp`) and are referenced by path or file name from the data files.
