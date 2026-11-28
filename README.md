# Collision Football

A tendency-to-practice compiler for football staffs: pair an opponent's tendencies with your own self-scout leaks, rank the collisions (weighted by sample size), and compile a practice script that fits the clock.

## Pages

| Path        | What it is                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `/`         | Landing page for collisionfootball.com                                                                              |
| `/app/`     | The compiler app (offense, defense, special teams, blind spots, compiler, CSV import, call sheet, workload, ledger) |
| `/handout/` | One-page US Letter clinic handout (print from the browser)                                                          |

The app runs entirely in the browser. Data saves to `localStorage` and can be exported as CSV or a JSON backup.

## Deployment

Every push to `main` builds the site and publishes `dist/` to GitHub Pages (`.github/workflows/deploy.yml`). The site lives at https://canadavarsity.github.io/collisionfootball/. One-time setup: in the repo's Settings → Pages, set **Source** to **GitHub Actions**.

## Development

```bash
npm install
npm run dev      # dev server
npm run build    # static build in dist/
npm run preview  # serve the build
npm run format   # prettier
```

## Code layout

- `src/app/CompilerLogic.js`: all state, scoring (Wilson lower-bound confidence weighting), the practice compiler, CSV import, and `renderVals()`, which builds the view model, handlers included.
- `src/app/App.jsx`: renders `AppView` from that view model.
- `src/app/components/`: one presentational component per section. Each takes the view model `v`, or a single row `r`.
- `src/app/app.css`: design tokens (dark and light boards, unit accent colors) and shared classes (`.btn`, `.seg`, `.chip`, `.card`, `.fld`, …), plus print styles.
- `src/landing/`, `src/handout/`: static pages.

## Placeholders to fill in

`[YOUR PRICE]` (landing editions), `[YOUR EMAIL]` (landing footer, handout), `[YOUR NAME]` and `[QR CODE]` (handout). The landing page's early-access form isn't connected to anything yet.
