# Sanado Garden Hotel — Adding New Photographs

All website images are managed directly in source code — no CMS or database is required.

## How to add or replace a photo

1. Drop your new `.webp`, `.jpg`, or `.png` file into the matching folder under `src/assets/images/`:
   - `hero/` — Homepage & page cover photos
   - `rooms/` — AC and Non-AC room photography
   - `pool/` — Swimming pool & poolside deck photography
   - `wedding-hall/` — Grand wedding hall setups
   - `function-hall/` — Function hall & corporate/family celebration setups
   - `garden/` — Outdoor garden & courtyard views
   - `surroundings/` — Mountain views, tea, coconut, and rubber trees
   - `gallery/` — Additional general gallery photos
   - `branding/` — Sanado Garden Hotel logo & emblem files

2. Open `src/data/images.ts`.
3. Import your new image at the top of `src/data/images.ts` and add or replace its reference in the exported `siteImages` or `galleryImages` array.
4. Run `npm run dev` (or `npm run build`) to preview your updated website. Astro automatically optimizes all imported images.
