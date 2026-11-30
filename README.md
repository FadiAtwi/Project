# REP ROOM Beirut

A responsive React website for a fictional strength and conditioning club in Beirut. Visitors can explore the gym, compare memberships, filter a sample timetable, and save or cancel a class or complimentary intro visit in the current browser.

## Run locally

Install Node.js 22 or later and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Use the local URL that Vite prints. To check the production build locally, stop the dev server and run the following commands.

```sh
npm run build
npm run preview
```

The Vercel rewrite keeps direct links and refreshes working on nested pages. The timetable uses a sample week and saves reservations in the current browser. The inquiry form validates entries locally. REP ROOM is fictional, and its membership prices are sample amounts in USD.

## Screenshots

### Desktop home

![REP ROOM homepage showing the gym hero and first-visit action](docs/screenshots/home-desktop.jpg)

### Membership comparison

![The Open Gym, Class Pass and All Access cards with monthly USD prices](docs/screenshots/memberships-desktop.jpg)

### Mobile booking

<img src="docs/screenshots/booking-mobile.jpg" alt="Mobile timetable with filters, a saved booking confirmation and the option to manage that booking" width="330">

## Branding and photography

The temporary text wordmark lives in `src/components/Layout.jsx` and its browser icon in `public/favicon.svg`. The website uses locally hosted Barlow Condensed and DM Sans. Their licenses are in `public/fonts/`.

The following temporary JPEGs are stored in `public/images/`. They were created with built-in ImageGen as editorial reference imagery for the fictional club.

- `hero.jpg` — Wide architectural hero of a blackened-steel strength gym at blue hour, with warm light strips, a single athlete on the right and deep shadow on the left for the headline.
- `floor.jpg` — Angled close-up of black hex dumbbells and benches, with squat racks, amber lighting and a restrained bronze color grade.
- `studio.jpg` — Editorial documentary picture of a woman training with a kettlebell in a small-group studio, with other participants softly out of focus.
- `coach.jpg` — Candid side-lit picture of a coach helping a client set up a barbell in a charcoal-and-oak weight room.
- `visit.jpg` — Minimal training club reception with a burnt-oak desk, concrete walls and a view into the gym.
- `cardio.jpg` — Architectural photograph of rowing machines and an air bike beside the cardio floor’s industrial windows.
- `mobility.jpg` — Editorial picture of seated hip mobility practice, with amber sidelight and a coach in the background.

## Design references

The site's Project Research page (`/project-research`) explains how Fitness Zone, 180 Gym & Spa, PureGym, Barry’s, and ClassPass informed the visitor flow, training pages, plan comparison, and schedule.

- [Equinox](https://www.equinox.com/) informed the dedicated training pages and prominent club-visit action.
- [Third Space City](https://www.thirdspace.london/clubs/city/) informed facility pages with concrete equipment and visit details.
- [Third Space classes](https://www.thirdspace.london/classes/) informed class detail pages that lead into the timetable.
- [Life Time](https://www.lifetime.life/) informed the clear path from exploring the club to comparing ways to join.

