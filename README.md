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
- Randomized photo rotation every 4.2 seconds, rippling to the nearest neighbouring tile
- Airport-board-inspired split-flap transition with a single falling leaf and rotation-linked shading
- Reduced-motion support through `prefers-reduced-motion`
- Rotation pauses while the browser tab is hidden
- Live clock and editorial status card
- Local upload preview flow for prototype testing
- Replaceable gallery repository for future API integration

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

The upload dialog creates local object URLs only. It is intentionally a prototype flow and does not persist files to a backend yet.

## Photo assets

The local harbour and Hong Kong city images are sourced from [Pexels](https://www.pexels.com/) for prototype use. They are stored in `public/photos/` so the app does not depend on runtime image hotlinking or an API key.

## Validation

The repository is expected to pass:

```sh
npm test
npm run typecheck
npm run build
```
