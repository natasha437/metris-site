# Metris Site

Next.js app for Metris solar energy asset management.

## Setup

From the project root (where Node/npm are available):

```bash
cd metris-site
npm install
```

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run start` – run production build
- `npm run lint` – run ESLint

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **ESLint**
- `src/` directory, `@/*` import alias

## Adding images

Put replacement images in **`public/`**:

- **Hero:** Add `public/hero.jpg` (or .png / .webp) for the top banner.
- **Logos:** Add files in `public/logos/` (e.g. `solaredge.svg`, `xero.svg`) for the Data section.

See **`public/IMAGES.md`** for exact paths and sizes.
