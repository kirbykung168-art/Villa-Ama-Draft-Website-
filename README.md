# Villa Ama — Draft Website

A one-page, long-scroll marketing site for **Villa Ama**, a private fully-staffed
beachfront villa on the Andaman coast of Phuket, Thailand. Luxury-minimal,
editorial, serif-led — built as a static site (no build step).

## Stack
- Plain **HTML / CSS / JavaScript** — no framework, no bundler.
- Fonts: Cormorant Garamond + Jost + Noto Sans Thai are **self-hosted**
  (`assets/fonts/`) so type renders identically on any host; Noto Sans SC
  (Chinese) loads from Google Fonts only when 中文 is selected.
- Photography processed with Pillow (watermark removal + tonal grading).
- Deploys as a static site (see `vercel.json`); no build step.

## Structure
```
index.html            # the whole page
assets/
  styles.css          # design system + all sections
  main.js             # hero slideshow, lightbox, reveals, enquiry form, chat/OTA handlers
  i18n.js             # EN / ไทย / 中文 / Русский translations + language switcher
  favicon.svg
  fonts/              # self-hosted woff2 + fonts.css (Cormorant, Jost, Noto Sans Thai)
  img/                # villa photography
  img/explore/        # Phuket attraction photos
brand_assets/         # brand guidelines PDF + source photography
serve.mjs             # local static server  →  http://localhost:3000
screenshot.mjs        # single screenshot helper (puppeteer)
shots.mjs             # section-by-section screenshot helper
```

## Run locally
```bash
npm install        # installs puppeteer-core (only needed for screenshots)
node serve.mjs     # serves the site at http://localhost:3000
```
The site itself needs no dependencies — `index.html` can be opened through any
static server. `npm install` is only required for the screenshot tooling.

## Features
- **Four languages** — English, Thai, Chinese (Simplified), Russian — with a nav
  switcher, browser-language auto-detect, and `localStorage` persistence.
- **Hero slideshow** that cross-fades between villa images.
- **Explore** section with nearby Phuket attractions and travel times.
- **Guest reviews**, **direct-booking** block (cheaper than OTAs), and a
  branded **enquiry form** delivered by email via FormSubmit.
- Floating **LINE + Messenger** chat buttons.

## Before going live — placeholders to fill
- **Receiving email:** `VILLA_EMAIL` in `assets/main.js` (currently `stay@villaama.com`).
  The first enquiry to a new address triggers a one-time FormSubmit activation email.
- **Chat links:** real LINE + Messenger URLs on `#chatLine` / `#chatMsg` in `index.html`
  (remove their `data-pending` attribute once set).
- **OTA links:** real Booking.com / Agoda / Tripadvisor / Airbnb URLs on the `.ota`
  cards (remove `data-ota` once set).
- **Review counts & ratings** are placeholder figures — replace with real numbers.
