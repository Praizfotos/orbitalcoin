# Orbital

Stablecoin infrastructure concept demo: payments, payouts, embedded wallets, cards and treasury on one ledger, with a working demo console.

Converted from the exact live Orbital Space export on 2026-12-30. The stylesheet is carried over verbatim, and the markup, copy, data and images match the live version, including the split-section globe and currency coin artwork on the homepage and the original blank-coin artwork on the About page.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Import the repository into Vercel or Netlify. The included `vercel.json` and `netlify.toml` need no extra settings. Routing uses hash URLs, so the site also works from any static host with no rewrite rules.

## Notes

- Front-end only concept demo with sample data. No real money moves, no account is created, and nothing here is financial advice.
- Balances, activity, quotes, webhook events and form validation run in browser state and reset on reload.
- Fonts load from Fontshare and Google Fonts CDNs.
- Images are WebP files in `src/assets`.

## Portfolio blurb

Orbital is a stablecoin infrastructure flagship: a dark cinematic Earth hero with an elliptical orbit, cream editorial sections, five product pages, developer docs with a webhook simulator, a pricing estimator, and a working demo console where sending a payment quotes fee and FX live, deducts the balance, advances a settlement timeline and prepends the activity ledger. React, Vite and React Router, converted to match the live version exactly.
