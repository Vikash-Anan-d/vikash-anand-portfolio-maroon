# Vikash Anand — Dark Maroon Rose Software & AI Atelier

An advanced interactive portfolio built with **React 19, TypeScript, Vite, Three.js (custom GLSL shaders + 3D falling botanical rose petals), and GSAP ScrollTrigger**, dressed in a deep dark-maroon and champagne rose-gold aesthetic.

## Features

- **WebGL Velvet Rose & Atmosphere Engine (`src/components/RoseWebGLScene.tsx`)**: Domain-warped GLSL liquid maroon-silk fragment shader paired with 3D curved rose petal meshes and reactive cursor lighting.
- **3D Layered Animated Portrait Altar (`src/components/PortraitStage.tsx`)**: Multi-depth parallax stage featuring Vikash's cutout portrait (`public/portrait.png`) cradled in a rotating sacred rose mandala, contour rim lighting, back/front particle sandwich canvases, and an interactive atmosphere dock (**Petals · Golden · Rain · Snow · Auto**).
- **Cinematic Rose Opening Bloom (`src/components/OpeningBloom.tsx`)**: Canvas2D multi-tier rose bloom sequence on first session visit (replayable anytime via the header or footer).
- **Interactive AI & Engineering Atelier (`src/components/InteractiveAtelier.tsx`)**: Live browser playgrounds for **Lingua** (English ↔ Hindi streaming captions), **Grounded or not?** (real-time lexical claim-grounding evaluator), and **CodeBench AI** (12-case coding evaluation scorer).
- **3D Spatial Carousel & Matrix Project Gallery (`src/components/ProjectGallery.tsx`)**: Generative SVG rose-tech covers, category filters, interactive skill-chip filtering from the Toolkit, and detailed case-study modals.

## Development & Preview

```bash
npm install
npm run dev
```

Build the production static bundle into `dist/`:

```bash
npm run build
```

You can also preview the compiled static output directly:

```bash
python -m http.server 8000 --directory dist
```

## Deploy

Run `npm run build` (or deploy the `dist` directory directly):

| Host | Settings |
| --- | --- |
| Vercel | Build command: `npm run build`, Output directory: `dist`. |
| Netlify | Build command: `npm run build`, Publish directory: `dist`. |
| Static hosting | Serve the contents of `dist/` with standard `.js` and `.css` MIME types. |
