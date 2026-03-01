# Adding replacement images

All static files go in the **`public`** folder. Paths in your code are from the site root (e.g. `public/hero.jpg` → use `src="/hero.jpg"`).

## 1. Hero image

- **File:** `public/hero.jpg` (or `hero.png` / `hero.webp`)
- **Used in:** Top of the homepage (Hero section)
- **Suggested size:** About 1920×600px (or similar wide crop). Next.js will resize; keep file size reasonable (&lt; 500 KB).

If the file is missing, the hero shows a neutral gray bar until you add it.

## 2. Partner / integration logos (Data section)

- **Folder:** `public/logos/`
- **Filenames:** Lowercase, one word or hyphenated, with extension:
  - `solaredge.svg`
  - `sma.svg`
  - `fronius.svg`
  - `huawei.svg`
  - `sungrow.svg`
  - `solis.svg`
  - `xero.svg`
  - `sunsystems.svg`
  - `stripe.svg`
  - `salesforce.svg`
  - `hubspot.svg`

Name must match the integration label (e.g. “SolarEdge” → `solaredge.svg`). SVG or PNG is fine; the code looks for `.svg` first. If a logo file is missing, the section falls back to the company name as text.

## 3. Feature or section images

To add pictures to other sections (e.g. Features, AI section, Comparison):

1. Put the file in `public/`, e.g. `public/features-ai.png`.
2. In the component, import Next.js Image and use it:

```tsx
import Image from "next/image";

<Image
  src="/features-ai.png"
  alt="Describe the image"
  width={600}
  height={400}
  className="…"
/>
```

Use `fill` plus a wrapper with `position: relative` for full-width or responsive images (see `HeroImage` in `src/components/HeroImage.tsx`).

## Tips

- Prefer **WebP** or **SVG** where possible for smaller size and sharpness.
- **next/image** is already used for the hero and logos; it optimizes and lazy-loads.
- For external images (e.g. CDN), add the host to `images.remotePatterns` in `next.config.ts`.
