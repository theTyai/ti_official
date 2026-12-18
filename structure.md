# Think India MANIT (`ti_official`) — Site Structure & Update Guide

A **React + Vite** single-page site using **Framer Motion**, **Three.js** (only for the opening globe intro, loaded on demand), **Lucide icons** and plain CSS custom properties.

The code is organised **by feature**: everything about events lives in `src/features/events/`, everything about the team in `src/features/team/`, and so on. Anything used by more than one feature lives in `src/shared/`. Each folder has an `index.js` that lists what it offers to the rest of the site, so that is the first file to open.

---

## 1. Folder map

```text
src/
├── main.jsx                  Entry: global styles + <App />
├── app/
│   └── App.jsx               Shell: hash routing, navbar, footer, background,
│                             page transitions, intro, event popup, page loading
├── features/                 One folder per area of the site
│   ├── home/                 Landing page (#/)
│   │   ├── HomePage.jsx      The sections in order
│   │   └── sections/         Hero, About, WhyUs, Events, BharatBuzz, Guests, CTA (#join)
│   ├── about/                AboutPage (#/about)
│   ├── events/               Everything events (#/events, #/events/<id>)
│   │   ├── data/events.js                      All events
│   │   ├── data/awsCommunityDayBhopal2026.js   The AWS Community Day portal data
│   │   ├── EventsPage.jsx    Listing: flagship, upcoming, archive
│   │   ├── EventCard.jsx     Card used on Home and Events
│   │   ├── EventModal.jsx    Details sheet for regular events
│   │   ├── EventDetailPage.jsx  Full portal for events with a `detail` object
│   │   ├── EventPromo.jsx    Home-page popup for an upcoming event
│   │   ├── eventDates.js     Date parsing, "is upcoming", countdown
│   │   └── events.css        Card extras, portal and popup styles
│   ├── buzz/                 Bharat Buzz (#/bharat-buzz): buzz.js, BuzzCard, MedalStrip, page
│   ├── guests/               Guests (#/guests): guests.js, page
│   ├── team/                 Leadership & Team (#/team): team.js, page, team.css
│   ├── sampark/              Join & contact (#/sampark)
│   └── intro/                Opening sequence (Intro, GlobeScene, globeData)
├── shared/                   Used by more than one feature
│   ├── index.js              Everything below, importable from one place
│   ├── router.js, context.js Hash router and useApp() (route, navigate, openDetail …)
│   ├── components/           Navbar, Footer, PageHero, PageCurtain, Sheet, Ornaments,
│   │                         FlagWord, HeritageMap, GlobalBackground, ImageWithFallback,
│   │                         motion.jsx (Reveal, Stagger, SectionHeader, variants)
│   ├── hooks/                useActiveSection, useCountUp, useCopy, useDialog, useMediaQuery
│   ├── data/                 site.js (links), join.js (join steps), stats.js (impact
│   │                         numbers), indiaPath.js (map outline)
│   ├── utils/assets.js       Resolves image paths from data files to bundled URLs
│   └── styles/               base.css (tokens, layout, sections), effects.css (intro,
│                             curtain, backdrop, ornaments, sub-pages)
└── assets/                   Images (events/, buzz/, guests/, team/, heritage/, logo.jpg)
```

### How the pieces import each other
- A feature imports shared things from the shared index: `import { PageHero, Reveal, useApp } from '../../shared';`
- A feature imports another feature only through that feature's index: `import { EVENTS, EventCard } from '../events';`
- Inside a feature, files import each other directly (`./EventCard`).
- Each page is loaded on demand. Its feature index exports a loader (`loadEventsPage`, `loadTeamPage` …) that `src/app/App.jsx` uses.

---

## 2. How the app works

```mermaid
flowchart TD
    Main["src/main.jsx"] --> App["src/app/App.jsx (routing + shell)"]
    App --> Bg["shared: GlobalBackground (fixed backdrop + travelling map)"]
    App --> Nav["shared: Navbar + mobile drawer"]
    App --> Pages["page switch (by URL hash)"]
    App --> Footer["shared: Footer"]
    App --> Curtain["shared: PageCurtain (page transition)"]
    App --> Promo["events: EventPromo (popup on home)"]
    App --> Intro["intro: Intro (fresh load of #/ only)"]

    Pages --> Home["home: HomePage (loaded with the app)"]
    Pages -.on demand.-> About["about: AboutPage"]
    Pages -.on demand.-> Events["events: EventsPage"]
    Pages -.on demand.-> Buzz["buzz: BharatBuzzPage"]
    Pages -.on demand.-> Guests["guests: GuestsPage"]
    Pages -.on demand.-> Team["team: TeamPage"]
    Pages -.on demand.-> Sampark["sampark: SamparkPage"]

    Events -->|"event has detail"| Detail["EventDetailPage (#/events/:id)"]
    Events -->|"no detail"| Modal["EventModal (shared Sheet)"]
```

- **Routing** (`src/shared/router.js`): `#/`, `#/about`, `#/events`, `#/events/<id>`, `#/bharat-buzz`, `#/bharat-buzz/<id>`, `#/guests`, `#/guests/<id>`, `#/team`, `#/sampark`, plus home anchors such as `#why` and `#join`. `useApp()` gives `route`, `navigate`, `openDetail`, `closeDetail` and `introDone`.
- **Loading:** only the home page is in the first download. The other pages are separate chunks: they are fetched in the background once the home page is idle, and again the moment a visitor clicks a link, so page changes are instant. While a page loads, its space is held so the footer does not jump.
- **Images** fade in once decoded (`ImageWithFallback`) and load lazily. All photos and posters are WebP.
- **Intro** (`features/intro`): plays on a fresh load of `#/` only. Uses Three.js if WebGL is ready within 1.4 s, otherwise a 2D map. When it finishes, `introDone` becomes true and the hero and popup can play.
- **Backdrop** (`shared/components/GlobalBackground.jsx`): the India map docks in the hero and glides to the centre as you scroll. Ambient motion uses only `transform`/`opacity`; the dust canvas runs at 30 fps and pauses while scrolling.

---

## 3. How to update the site

### Links and contact details — `src/shared/data/site.js`
`JOIN_FORM_URL`, `INSTAGRAM_URL`, `INSTAGRAM_HANDLE`, `CONTACT_EMAIL`. Adding a `JOIN_FORM_URL` switches the Join band and Sampark page to **Apply to Join**.
`DEVELOPER` fills the footer's "Meet the developers" popup (name, role, photo in `src/assets/team/`, LinkedIn URL, Instagram handle).

### Joining steps — `src/shared/data/join.js`
`JOIN_STEPS` is shown both on the home page (#join) and on the Sampark page. Edit it once here.

### Impact numbers — `src/shared/data/stats.js`
The only place the chapter's numbers are written (2.5M+ views, 600+ students, 200K+, 7,828 followers, guests). The home page, About page and Bharat Buzz page all read from it. In code, use `STAT['<id>'].display` for one figure.

### Events — `src/features/events/data/events.js`
1. Put the poster in `src/assets/events/` (WebP preferred).
2. Add an entry to `EVENTS`:
   - `featured: true` puts it in the home page's 4-card preview.
   - To count as **Upcoming** (and trigger the popup), `date` must be `"D Month YYYY"`, e.g. `"20 December 2026"`. Ranges like `"7 – 9 February"` count as past.
   - Optional `gallery: [paths]` shows extra photos under the highlights in the event popup.
3. **Full event portal (like AWS Community Day):** make a file next to `events.js` with a `detail` object (speakers, topics, schedule, merch, tickets, discount, links) and import it into `EVENTS`.
   - `detail.promo.enabled: true` shows the home-page popup while the event is upcoming.
   - `detail.links.register: ''` hides every Register button (including the floating Register bar).
   - Topic and merch `icon` names must exist in `ICONS` in `EventDetailPage.jsx`.
   - After the event date, the portal switches itself to an "event took place" state: Register buttons and the countdown disappear and tickets show as closed.

### Bharat Buzz — `src/features/buzz/buzz.js`
Add the story to `BUZZ_ITEMS` (image in `src/assets/buzz/`), give it a category in `BUZZ_CATEGORY`, and choose the lead story (`LEAD_STORY_ID`) and the home page's side stories (`HOME_SIDE_STORY_IDS`) in the same file.

### Guests — `src/features/guests/guests.js`
Add `{ id, name, designation, imagePath }` and put the portrait in `src/assets/guests/`. The Guests page groups guests by keywords in `designation` and links events that mention their name.

### Leadership & Team — `src/features/team/team.js`
Edit `INSTITUTE_DIRECTOR`, `INSTITUTE_DEANS`, `FACULTY_COORDINATOR`, `STUDENT_TEAM` and `CORE_TEAM`. Portraits live in `src/assets/team/`.
- `CORE_TEAM` is the current session's core team (`CORE_TEAM_SESSION`), in announcement order; the first `CORE_TEAM_LEADS` people get the larger cards. Each person can have `photo`, `instagram` (handle) and `linkedin` (URL). Without a photo the card shows initials; the links appear over the photo on hover.
- Heritage photos in `src/assets/heritage/` are Madhya Pradesh monuments from Wikimedia Commons; their credits and licences are in `src/assets/heritage/CREDITS.md`.

### Images — `src/shared/utils/assets.js`
Every file in `src/assets/` is bundled. Data files refer to images by path (`'../assets/events/aws.webp'`) or by file name. Use unique file names and prefer `.webp` (convert large PNG/JPG first; a 300 KB PNG poster is about 20–40 KB as WebP).

### Adding a new page
1. Create `src/features/<name>/<Name>Page.jsx` and `src/features/<name>/index.js` exporting `load<Name>Page = () => import('./<Name>Page')`.
2. Add the route in `src/shared/router.js` (`PAGES`, `SLUG`, `ALIAS`, `PAGE_LABEL`) and the page in the `PAGES` map in `src/app/App.jsx`.
3. Add a link in `NAV_LINKS` in `src/shared/components/Navbar.jsx`.

---

## 4. Local commands

```bash
npm install
npm run dev      # dev server (http://localhost:5173)
npm run build    # production bundle in dist/
npm run preview  # preview dist/ locally
```
