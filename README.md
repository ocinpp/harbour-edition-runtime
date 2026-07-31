# Harbour Edition Runtime

Harbour Edition is a responsive community photo-wall prototype based on the Harbour Edition Figma concept. It presents a Hong Kong harbour editorial layout with a variable-size 1:1 mosaic, local Pexels imagery, split-flap photo transitions, and a backend-ready gallery data boundary.

## Stack

- Vue 3 with `<script setup>` and TypeScript
- Vite
- Pinia
- Tailwind CSS v4
- GSAP
- Vitest and Vue Test Utils

## Features

- Responsive Harbour Edition poster layout
- Typed `xs`, `sm`, `md`, `lg`, and `hero` square tile variants
- 24 local Pexels photo assets for a non-repeating initial wall
- Reserved `3 × 3` editorial quote slot that never obscures a photo
- Randomized photo rotation every 4.2 seconds, rippling to the nearest neighbouring tile
- Airport-board-inspired split-flap transition with a single falling leaf and rotation-linked shading
- Reduced-motion support through `prefers-reduced-motion`
- Rotation pauses while the browser tab is hidden
- Live clock fixed to the `Asia/Hong_Kong` timezone and editorial status card
- Local upload previews that replace existing `xs` wall slots, show a temporary `NEW` badge, and clean up browser object URLs
- Replaceable gallery repository for future API integration

## Responsive modes

The layout is orientation- and width-aware, driven entirely by CSS media queries in `src/style.css`. There are three display states:

- **Portrait — rotate-device notice.** In any portrait orientation the poster is hidden and a full-screen notice (`.rotate-notice`, rendered in `App.vue`) asks the visitor to rotate their device. The poster is designed for landscape viewing, so this avoids a cramped portrait render. The notice's device glyph animates and respects `prefers-reduced-motion`.
- **Landscape, full design (`min-width: 1200px`).** The complete poster: feature panel, photo wall, editorial header, sidebar, and action rail. A `max-height: 860px` refinement compacts spacing on short desktop windows without changing the layout.
- **Landscape, exhibition mode (`max-width: 1199px`).** A wall-first layout for kiosk and tablet-scale screens. The feature panel, sidebar, and action rail are hidden so the photo wall expands to the full available width.

Landscape has exactly these two tiers, split at 1200px. Both editorial header blocks — the header note (`.header-note`) and the community story (`.header-story`) — stay visible in both tiers.

## Getting started

```sh
npm install
npm run dev
```

The development server runs on the Vite default port, `http://localhost:5173`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Typecheck and create a production build |
| `npm run preview` | Preview the production build |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run typecheck` | Run `vue-tsc` without building |

## Project structure

```text
src/
  components/       Harbour layout and interactive UI components
  composables/      Clock, GSAP reveal, and photo rotation behavior
  data/             Typed mock photos and the local Pexels pool
  services/         Repository boundary for future API integration
  stores/            Pinia gallery and UI state
  types/             Shared gallery and tile types
  utils/             Tile sizing and placement helpers
public/photos/      Local static prototype images
```

## Architecture notes

The UI reads photos through `src/services/galleryRepository.ts`. The current `MockGalleryRepository` returns local typed data, so it can later be replaced by an HTTP implementation without changing the components or Pinia store contract.

Tile placement is represented by typed grid coordinates and size tokens. `PhotoTile.vue` owns the split-flap transition, while `usePhotoRotation.ts` chooses a randomized queue of tile positions, cascades each flip to its nearest queued neighbour, and avoids duplicate images currently visible on the wall.

The editorial note is a first-class mosaic item rather than a visual overlay. `QUOTE_SLOT` in `src/utils/tileLayout.ts` reserves columns 5–7 and rows 4–6, and `QuoteCard.vue` uses the same placement helper as photo tiles. The mock gallery deliberately leaves this area empty, with test coverage ensuring that no photo intersects it. Container-relative sizing keeps the note typography, tape, and heart legible across both landscape tiers.

The poster stage (`.poster-stage`) is a CSS grid with two columns (feature panel + wall) and explicit rows so that the wall heading (`.mosaic-heading`) sits in its own row directly above the tiles, while the feature panel (`.feature-panel`) and the photo wall tile grid (`.mosaic-wall`) share the same grid row — giving them perfectly aligned top and bottom edges. `MosaicWall.vue` uses `display: contents` on its wrapper so the heading and tile grid participate directly in the stage grid, and the feature panel stretches to match the wall's `14 / 6` aspect-ratio height.

The upload dialog creates local object URLs only. New previews cycle through existing `xs` positions on the right side of the wall instead of expanding the grid. A freshly uploaded photo is *featured* for a fixed window (`FEATURED_DURATION_MS` in `src/stores/gallery.ts`, 30 seconds): it shows a `NEW` badge and is exempt from rotation. When the window elapses the badge clears on its own, and the tile rejoins normal rotation — the next rotation pass swaps it back into the shared photo pool and revokes its object URL. This keeps the wall from locking up under heavy upload volume, since only recent uploads are ever held in place. Replaced and active object URLs are revoked when appropriate. This remains a prototype flow and does not persist files to a backend yet.

## Photo assets

The local harbour and Hong Kong city images are sourced from [Pexels](https://www.pexels.com/) for prototype use. They are stored in `public/photos/` so the app does not depend on runtime image hotlinking or an API key.

## Validation

The repository is expected to pass:

```sh
npm test
npm run typecheck
npm run build
```
