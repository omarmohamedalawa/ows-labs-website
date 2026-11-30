# OWS Labs — Website

Marketing website for **OWS Labs** and its flagship product **OWS Intelligence** (Intelligent Business Platform, MENA market), built from the owner's "Website Content & Brand Guide".

## Stack

Plain HTML/CSS/JS, no build step. Hash-based routing (`#/home`, `#/platform`, ...), so it runs from any static host or directly from disk.

- `index.html` — shell (header, nav, main, footer)
- `styles.css` — brand styles (minimal, modern, professional; logical CSS properties for full RTL)
- `content.js` — all copy, English + complete Arabic translation
- `app.js` — router, renderer, EN/AR toggle

## Pages

Home, Platform, AI Agents, Automation, Commerce, Business Intelligence, Integrations, Solutions, About, Pricing, Contact, plus a "Coming soon" placeholder for footer links (Careers, Documentation, Help Center, Blog, System Status, Privacy, Terms, Cookie Policy).

## Localization

- English is the default language; Arabic is a complete translation with full RTL (navigation, forms, layout).
- Product names (OWS Labs, OWS Intelligence) stay in English in both languages.
- Per the brand guide, integrations are labeled "Available on request" (none are presented as live connections), and the pricing page carries no prices until plans are finalized.

## Notes

- The contact form validates and confirms client-side only; it is not wired to a backend yet.
- Fonts: Inter (Latin) and IBM Plex Sans Arabic, loaded from Google Fonts.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```
