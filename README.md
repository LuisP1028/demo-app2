# Kuro-Cha — Tea House

A minimalist single-page site for a fictional matcha/boba/tea shop. Black and
white base; saturated color is reserved exclusively for the drink visuals
(locally-generated inline SVG — no external assets).

## Run locally

```sh
npm install
npm run dev
```

Then open the URL Vite prints (default `http://127.0.0.1:5173`).

## Build / preview production bundle

```sh
npm run build
npm run preview
```

## Tests

Automated Playwright suite (loads the production preview server itself):

```sh
npx playwright install chromium   # first time only, if needed
npm test
```

The suite verifies: zero console errors, full menu rendering with prices,
category filtering, anchor navigation/smooth-scroll to Menu, and layouts at
375px and desktop viewports.