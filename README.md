# Digital CV

Single-page portfolio for Shreyas Kamath. Blueprint design, React and Vite, responsive dark theme.

## Stack

- React 19
- Vite 7
- CSS variables
- Lucide icons
- `react-ga4` for optional analytics

## Development

```sh
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

## Deploy

Pushes to `main` deploy to GitHub Pages through `.github/workflows/deploy.yml`.

`npm run deploy` is available for a manual `gh-pages` deployment.

## Content

All shipped copy lives in `src/data/cv.js`. The selected design source is `mockups/blueprint.html`; `mockups/data.js` mirrors the shipped data. Do not hardcode copy in components.

## Analytics

Copy `.env.example` to `.env` and set `VITE_GOOGLE_ANALYTICS_ID`.

For GitHub Actions, set the `GOOGLE_ANALYTICS_ID` repository secret.
