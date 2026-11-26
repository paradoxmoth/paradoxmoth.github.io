# Paradox Moth

One debate a day, argued with lines from literature and film — in English, 简体中文 and Deutsch.

**https://paradoxmoth.github.io**

The full plan is in [PLAN.md](PLAN.md).

## Run locally

Needs Node 22 (`nvm install 22`).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Dev server. `/dev/illustrations` shows all illustrations (dev only). |
| `npm run validate` | Checks every file in `content/topics/`. |
| `npm run build` | Typecheck + production build into `dist/` (also writes `404.html` for client-side routes). |
| `npm run preview` | Serves the built `dist/`. |

## Adding topics

1. Generate a batch with the prompt in [docs/content-prompt.md](docs/content-prompt.md).
2. Check every quote by hand — sources, translations, balance. Open items live in [docs/review-checklist.md](docs/review-checklist.md).
3. Save each topic as `content/topics/YYYY-MM-DD.json`.
4. `npm run validate`, then commit and push to `main`.

The site shows the topic for the visitor's local date, so topics can be written ahead of time; future topics stay hidden.

## Deploy

Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml): `npm ci` → `npm run validate` → `npm run build` → GitHub Pages. If validation fails, nothing is deployed.

One-time setup: repository **Settings → Pages → Source: GitHub Actions**.
