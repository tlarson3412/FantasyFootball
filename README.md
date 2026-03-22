# The League

A static fantasy football league website built with React, Vite, and React Router for GitHub Pages.

## What is included

- Home page with league overview, quick links, commissioner update, and season stats
- Rules page with editable rule sections
- Keepers page with filtering, eligibility status, and years-remaining sorting
- History page with past champions and notable players
- Teams page with owner snapshots and recent results
- Local data files for easy manual updates each season

## Project structure

- `src/pages` for route-level pages
- `src/components` for reusable UI building blocks
- `src/data` for static league content
- `src/styles` for the site theme and layout

## Updating for a new season

Most yearly changes should happen in these files:

- `src/data/league.js` for season name, commissioner update, stats, and homepage text
- `src/data/rules.js` for rules content
- `src/data/keepers.js` for keeper eligibility and years remaining
- `src/data/history.js` for prior champions and MVP notes
- `src/data/teams.js` for owner and team summary details

## Run locally

1. Install dependencies:
   `npm install`
2. Start the dev server:
   `npm run dev`

## Build for production

`npm run build`

## Deploy to GitHub Pages

This project is configured for deployment from the `TheLeague` repository.

1. Make sure the repository name stays `TheLeague`.
2. If the repository name changes, update the `base` value in `vite.config.js`.
3. Install dependencies if needed:
   `npm install`
4. Deploy:
   `npm run deploy`

The app uses `HashRouter`, which avoids the broken refresh and direct-link issues that commonly affect `BrowserRouter` on GitHub Pages.

## Notes

- No backend, database, authentication, or external APIs are used.
- Player images are intentionally not used; the keeper UI relies on initials and badges instead.
- Styling is plain CSS for easier maintenance.
