# Wildlife safari website

A static Next.js site. Visitors plan a safari, print or calendar order, and send it on WhatsApp.

## Run it
- `npm run dev` for editing, at http://localhost:3000
- `npm run build` makes the finished site in `/out`. Upload that folder to any static host.
- `npm run preview` shows the finished site at http://localhost:4173

## Put it on GitHub Pages
`npm run deploy` builds the site and uploads it. The address is https://sharmadevanshi147.github.io/wildlife-with-alankrit/

## Change it
| What | Where |
|---|---|
| Name, WhatsApp number, email, Instagram, logo, signature | `src/data/site.ts` |
| Safari types, seasons, FAQ, what's included | `src/data/safaris.ts` |
| Places on the map | `src/data/places.ts` |
| Print sizes, print prices, calendar price | `src/data/shop.ts` |
| Home text, hero clips, testimonials | `src/data/home.ts` |
| About page | `src/data/about.ts` |
| Terms, privacy, safety, shipping | `src/data/policies.ts` |
| Photo titles and descriptions | `src/data/photos.json` |

## Photos
Save originals in `/photos` with the file names listed in `PHOTOS-NEEDED.md`, then build. Originals are never changed, and they are left out of GitHub on purpose.

## Logo
The original is in `/brand`. If it changes, replace that file and run `node scripts/logo.mjs`.

## Hero clips
Put clips in `/public/video`, save the first frame of each as `/photos/hero-1.jpg` and so on, and list them in `src/data/home.ts`.

## Before launch
1. Fill in everything in `src/data/site.ts`, including `url`.
2. Replace every part in [square brackets] in `src/data/policies.ts`.
3. Set `live: true` in `src/data/site.ts`. Until then search engines are told to stay away.

Map outline: MapSVG, CC BY 4.0 (keep the credit under the map).
