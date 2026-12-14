# Dinner Helper — prototype

A mobile-first PWA that answers one question for domestic helpers: **"What can I cook tonight?"**
It is built from the Dinner Helper PRD and covers the launch scope in PRD §13.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it

```bash
cd dinner-helper
python3 -m http.server 8080
```

Open http://localhost:8080 on a phone or in a 360 px-wide browser window.
The page also opens straight from `index.html`, but offline mode and installing need a web server.

## What works

| PRD section | In the prototype |
|---|---|
| 6.1 Language | Bahasa Indonesia, Filipino and English. The choice is remembered and can be changed from the top bar. Read-aloud uses the phone's text-to-speech. |
| 6.2 Family profile | Family size, allergies, foods avoided, notes, cuisine, equipment, weekday time limit and budget. Stored only on the phone. |
| 6.3 Home | 3 suggestion cards with time, main ingredient, difficulty and warning icons. Filters: use what I have, quick, one-pot, soup, lunchbox. "Show other ideas" and "Cook again". |
| 6.4 Library | Search by dish or ingredient in any language, plus category, main ingredient and time filters. Unsafe recipes are hidden by default and can be shown. |
| 6.5 Recipe page | Warnings above the ingredients, a portion scaler for 2–6 people, metric quantities, optional items and substitutes, local market names, equipment, numbered steps with timers, and save, cooked and rating buttons. |
| 6.7 Shopping list | Merges ingredients from several recipes, grouped by market section, with tick-off, custom items, WhatsApp sharing and copy. Works offline. |
| 6.9 Saved and history | Favourites, recently cooked recipes and recipes the family disliked (with "Show again"). |
| 8 Cooking mode | One step at a time in large text. Keeps the screen on with the Wake Lock API. Timers keep running between steps, with sound and vibration when they end. |
| 9 PWA | Manifest and service worker, so the app can be installed and works offline. |

## Not done yet (gaps against the PRD)

- **Photos are emoji placeholders.** PRD §6.6 needs real overhead and close-up ingredient photos, plus photos of key steps. Each emoji marks where a photo goes.
- **9 recipes, not 60.** The content is in `js/data.js`. Add recipes there until an admin panel exists.
- **Translations are a first draft.** Native Bahasa Indonesia and Filipino speakers must review them (PRD §7).
- Not built yet: weekly meal plan, read-only family link, sync and an admin panel (PRD §6.8 and §9; out of the §13 launch scope).
- The iOS home-screen icon needs a PNG. Only an SVG icon is included.
- Read-aloud depends on the phone having an Indonesian or Filipino voice installed. Without one it falls back to the default voice and shows a message.

## Files

- `index.html`: app shell
- `styles.css`: styles, with an 18 px minimum text size
- `js/i18n.js`: interface text in 3 languages
- `js/data.js`: ingredient catalogue and recipes
- `js/app.js`: screens, filters, timers, shopping list and routing
- `sw.js`, `manifest.webmanifest`, `icon.svg`: PWA support
