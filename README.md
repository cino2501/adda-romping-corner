# Adda Romping Corner

A free 3D Malaysian restaurant cooking game that runs in the browser, built for phones and tablets.

Works upright or sideways, with a one-tap rotate button. Players run Adda Romping Corner as chef and owner: take dine-in and food-delivery orders, cook Malay, Chinese and Indian dishes through cooking mini-games, and serve them the way a real Malaysian kedai makan would.

- **Modes:** normal days (with VVIP guests, regulars and special days), practice, Cooking Battle against a rival chef, and a daily challenge with the same menu for every player
- **Continue a shift:** a normal day is kept on the device every few seconds, so a call or a closed browser does not lose it
- **Accounts:** Google login (Supabase) to save progress, or guest mode that saves on the device
- **Language:** Bahasa Melayu by default, with an English option
- **Support:** "Belanja chef" tips with feedback

Live: https://adda-romping-corner.netlify.app

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game (HTML, CSS and JS in one file; uses three.js and supabase-js from jsDelivr) |
| `art/` | Food and kitchen pictures for the cooking steps, loaded when needed |
| `voice/` | Voice clips. Many names are built in code (`reg_`, `vip_`, `riv_`, `pay_`), so a search may wrongly show them as unused |
| `sw.js` | Service worker for offline / installable PWA |
| `manifest.webmanifest`, icons | PWA manifest and app icons |
| `privacy.html`, `terms.html` | Privacy policy and terms |
| `_headers`, `_redirects` | Netlify settings |

## Run locally

Any static server works, for example:

```bash
npx serve .
```

## Deploy

Hosted on Netlify as a static site: publish directory is the repo root, no build command. When `index.html` changes, raise the `CORE` version in `sw.js` so installed copies update. When a picture in `art/` changes, put it in a new folder number, because pictures are kept for a year.

> Note: this snapshot was taken from the live Netlify deploy. Any Netlify Functions (for example the Stripe "Belanja chef" checkout) live on the server side and are not included here.
