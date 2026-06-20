# Project Instructions: DailyPactice

## Architecture & Tech Stack
- **Structure**: Single Page Application (SPA) built with a single `index.html`.
- **Data Layer**: Static database managed in `data.js`.
- **State Management**: `userProgress` and `state` objects managed in-memory and persisted via `localStorage`.
- **Styling**: Tailwind CSS (CDN version) and FontAwesome for icons.
- **AI Integration**: Gemini Pro via Netlify Functions proxies:
  - Speaking: `/.netlify/functions/gemini-proxy`
  - Writing: `/.netlify/functions/gemini-writing`

## Development Conventions
- **Naming**: 
  - UI Renderers: `render[ComponentName]` (e.g., `renderPlannerRoadmap`)
  - Data Loaders: `load[Feature]Day` (e.g., `loadWritingDay`)
  - Feedback Logic: `get[Feature]Feedback` (e.g., `getWritingTaskFeedback`)
- **Localization**: Primary language is Korean (ko).
- **Responsiveness**: Mobile-first design using Tailwind's utility classes.

## Data Persistence
- **localStorage**: Client-side persistent storage.
- **progress-api**: Local dev only (`user_progress.json`). Not functional in production.
- **cloud-sync**: Production cross-device synchronization (requires JSONBin).

## Workflow Rules
- **Data Updates**: When adding new days (e.g., Day 46+), update `data.js` first, then ensure UI counters and roadmap logic in `index.html` reflect the change.
- **Bug Fixes**: Document all critical bug fixes in the private memory folder before and after implementation.
- **State Safety**: Always use deep merging or default object patterns when loading state to prevent crashes from legacy schema versions.
- **Search & Tool Constraints**: Never index or recursively search the `.netlify/` directory (especially `.netlify/db/` which contains local PostgreSQL binary database files) or large `*.pdf` files. This prevents tool freezing, timeouts, or high memory/CPU usage. Always respect `.gitignore` rules and target files surgically.

## Infrastructure
- **Development**: Recommended to use `netlify dev` for local testing with functions.
- **Deployment**: Automated via Netlify (includes 4 serverless functions).
