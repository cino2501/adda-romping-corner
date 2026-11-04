# Adda Romping Corner

A free 3D Malaysian restaurant cooking game that runs in the browser, built for phones and tablets.

Players run Adda Romping Corner as chef and owner: take dine-in and food-delivery orders, cook Malay, Chinese and Indian dishes through cooking mini-games, and serve them the way a real Malaysian kedai makan would.

- **Modes:** normal (with VVIP guests), Cooking Battle against a rival chef, and endless
- **Accounts:** Google login (Supabase) to save progress, or guest mode that saves on the device
- **Language:** Bahasa Melayu by default, with an English option
- **Support:** "Belanja chef" tips with feedback

Live: https://adda-romping-corner.netlify.app

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game (HTML, CSS and JS in one file; uses three.js and supabase-js from jsDelivr) |
| `sw.js` | Service worker for offline / installable PWA |
| `manifest.webmanifest`, icons | PWA manifest and app icons |
| `privacy.html` | Privacy policy |

## Run locally

Any static server works, for example:

```bash
npx serve .
```

## Deploy

Hosted on Netlify as a static site: publish directory is the repo root, no build command.

> Note: this snapshot was taken from the live Netlify deploy. Any Netlify Functions (for example the Stripe "Belanja chef" checkout) live on the server side and are not included here.
