# Think India MANIT (`ti_official`) — Site Structure & Update Guide

This is a **React + Vite** single-page application using **Framer Motion**, **Three.js** (lazy-loaded for the opening 3D intro), **Lucide icons**, and plain CSS custom properties.

---

## 1. How the App Works (High-Level Flow)

```mermaid
flowchart TD
    HTML["index.html"] --> Main["src/main.jsx (loads CSS + App)"]
    Main --> App["src/App.jsx (AppContext + Hash Router)"]

    App --> Bg["GlobalBackground (fixed backdrop + MapStage)"]
    App --> Nav["Navbar + Mobile Drawer"]
    App --> Pages["main (switches page by URL hash)"]
    App --> Footer["Footer + FlagWord"]
    App --> Curtain["PageCurtain (page transition)"]
    App --> Promo["EventPromo (upcoming popup on home)"]
    App --> Intro["Intro (plays on fresh #/ load)"]

    Pages --> Home["HomePage (7 sections)"]
    Pages --> About["AboutPage (#/about)"]
    Pages --> Events["EventsPage (#/events)"]
    Pages --> Buzz["BharatBuzzPage (#/bharat-buzz)"]
    Pages --> Guests["GuestsPage (#/guests)"]
    Pages --> Team["TeamPage (#/team)"]
    Pages --> Sampark["SamparkPage (#/sampark)"]

    Events -->|"has event.detail"| Detail["EventDetailPage (#/events/:id)"]
    Events -->|"no detail object"| Modal["EventModal (Sheet)"]
```

### Core Mechanics
- **Hash Routing ([src/router.js](src/router.js)):** Routes use `#/` (`#/` Home, `#/about`, `#/events`, `#/events/<id>`, `#/bharat-buzz`, `#/bharat-buzz/<id>`, `#/guests`, `#/guests/<id>`, `#/team`, `#/sampark`) plus home anchors (`#why`, `#join`, etc.). [src/context.js](src/context.js) exposes `route`, `navigate`, `openDetail`, `closeDetail`, and `introDone`.
- **Opening Intro ([src/components/intro/Intro.jsx](src/components/intro/Intro.jsx)):** Plays on initial load of `#/` (skipped on deep links or internal navigation). Uses Three.js ([GlobeScene.jsx](src/components/intro/GlobeScene.jsx)) if WebGL is ready within 1.4s, otherwise falls back to a 2D SVG map. Finishing sets `introDone = true`, revealing `Hero` animations and `EventPromo`.
- **Scroll-Linked Map Backdrop ([src/components/GlobalBackground.jsx](src/components/GlobalBackground.jsx)):** On the home page, `MapStage` docks [HeritageMap.jsx](src/components/HeritageMap.jsx) over the empty `.hero-stage` slot. As you scroll past the hero, the map glides to screen center, fades into a watermark behind a parchment veil, and stays centered on sub-pages.
- **Event Views:** Events with a `detail` object open the full portal ([EventDetailPage.jsx](src/pages/EventDetailPage.jsx)); regular events open [EventModal.jsx](src/components/EventModal.jsx) inside the shared [Sheet.jsx](src/components/Sheet.jsx) dialog.

---

## 2. Folder Map

| Path | Role |
| --- | --- |
| `index.html`, `src/main.jsx` | Entry HTML, Google Fonts (`Oswald`, `Mukta`), and CSS load order (`index.css` → `phase2.css` → `event-detail.css` → `team.css`). |
| `src/App.jsx`, `src/router.js`, `src/context.js` | Top-level shell, hash router, history handling, and `HomePage` layout. |
| `src/sections/` | Active Home page bands in vertical order: `Hero`, `About`, `WhyUs`, `Events`, `BharatBuzz`, `Guests`, `CTA`. |
| `src/pages/` | Dedicated views: `AboutPage`, `EventsPage`, `EventDetailPage`, `BharatBuzzPage`, `GuestsPage`, `TeamPage`, `SamparkPage`. |
| `src/components/` | Shared UI (`Navbar`, `Footer`, `PageHero`, `PageCurtain`, `Sheet`, `EventCard`, `EventModal`, `EventPromo`, `BuzzCard`, `MedalStrip`, `Ornaments`, `FlagWord`, `HeritageMap`, `GlobalBackground`, `ImageWithFallback`, `motion`). |
| `src/data/` | All editable content: `site.js`, `stats.js`, `guests.js`, `team.js`, `buzz.js`, `events.js`, `events/*.js`, `indiaPath.js`, `globeData.js`. |
| `src/hooks/` | `useActiveSection.js` (navbar highlight on home scroll), `useCountUp.js` (animated stats/medals). |
| `src/utils/` | `assets.js` (eager Vite glob image resolver), `eventDates.js` (upcoming date parser). |
| `src/assets/` | Images for events, Bharat Buzz, guests, heritage photos, and chapter logo. |

---

## 3. How to Update the Site Properly

### Links & Contact Details (`src/data/site.js`)
Edit `JOIN_FORM_URL`, `INSTAGRAM_URL`, `INSTAGRAM_HANDLE`, and `CONTACT_EMAIL` in `src/data/site.js`.
- Adding a `JOIN_FORM_URL` automatically switches `CTA` and `SamparkPage` buttons to show **Apply to Join**.

### Events (`src/data/events.js` & `src/data/events/*.js`)
1. Put poster/media images in `src/assets/events/`.
2. Add an entry to `EVENTS` in `src/data/events.js`:
   - Set `featured: true` to include it in the Home page's 4-card preview.
   - To appear under **Upcoming** (and trigger `EventPromo`), `date` **must** use the format `"D Month YYYY"` (e.g., `"20 December 2026"`). Ranges like `"7 – 9 February"` are treated as past/archive items by `src/utils/eventDates.js`.
3. **Full Event Portal (like AWS Community Day):** Create a dedicated file in `src/data/events/` with a `detail` object (speakers, topics, schedule, merch, tickets, discount, links) and import it into `EVENTS` in `src/data/events.js`.
   - Set `detail.promo.enabled: true` to show the home-page popup while upcoming.
   - Set `detail.links.register: ''` to hide all Register buttons.
   - Topic/merch `icon` strings must match keys in `ICONS` inside `src/pages/EventDetailPage.jsx`.

### Bharat Buzz (`src/data/buzz.js`)
1. Add the story object to `BUZZ_ITEMS` and place its image in `src/assets/buzz/`.
2. Add its `id` to `BUZZ_CATEGORY` in `src/components/BuzzCard.jsx` (`Policy`, `Tribute`, `Sport`, etc.; defaults to `Digital`).
3. To change the featured lead story, update `LEAD` (and `SIDE` on the home page) in `src/sections/BharatBuzz.jsx` and `src/pages/BharatBuzzPage.jsx`.

### Guests (`src/data/guests.js`)
Add `{ id, name, designation, imagePath }` and place the portrait in `src/assets/guests/`.
- `GuestsPage.jsx` automatically categorizes guests from keywords in `designation` and cross-links any `EVENTS` item that mentions the guest's name.

### Leadership & Team (`src/data/team.js`)
Edit `INSTITUTE_DIRECTOR`, `INSTITUTE_DEANS`, `FACULTY_COORDINATOR`, and `STUDENT_TEAM`.
- Verified portraits live in `src/assets/team/`.
- Drop the real student team group photograph at `src/assets/team/team-group.jpg` to automatically populate the full-width group photo showcase on `#/team`.

### Stats & Joining Copy
- Update counters in `src/data/stats.js` (also check static stat mentions in `src/sections/About.jsx`, `src/sections/WhyUs.jsx`, `src/pages/AboutPage.jsx`, and `src/pages/BharatBuzzPage.jsx`).
- Joining steps (`STEPS`) appear in both `src/sections/CTA.jsx` and `src/pages/SamparkPage.jsx` — keep both in sync.

### Images (`src/utils/assets.js`)
- `assets.js` eagerly bundles all `.png/.jpg/.jpeg/.webp/.svg` files inside `src/assets/`.
- Always use unique filenames and folder-relative paths (e.g. `'../assets/events/poster.png'`) so filenames don't collide across folders.

---

## 4. Legacy / Unused Files (Do Not Edit)

These files remain from earlier iterations and are **not** used by the live app:
- **Root static files:** `script.js`, `style.css`
- **Outdated generator:** `src/data/write_data.py` *(do not run — it overwrites `events.js`, `guests.js`, `buzz.js`, `stats.js` with old paths)*
- **Unused React components/hooks:** `src/sections/Initiatives.jsx`, `src/sections/Stats.jsx`, `src/sections/DevotedToIndia.jsx`, `src/components/IndiaMap3D.jsx`, `src/components/IndiaMapBackground.jsx`, `src/components/ParticleCanvas.jsx`, `src/components/three/*`, `src/hooks/useReveal.js`

---

## 5. Local Commands

```bash
npm install
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production bundle in dist/
npm run preview  # Preview dist/ locally
```
