# Bipin Kumar Nepak — Developer Portfolio (IDE Edition)

A responsive, scroll-driven developer portfolio built with React, TypeScript, Vite and a custom HTML Canvas particle portrait.

## Design direction

This edition uses a code-editor / developer-workspace visual language: IDE window chrome, file explorer, syntax-highlighted TypeScript profile, terminal output, code-file panels, and a deep navy palette with cyan, blue, purple and green syntax accents. The portrait still reconstructs from sampled image particles as the visitor scrolls.

## Run locally

1. Install Node.js 20.19+ or 22.12+.
2. Open this folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The deployable production files are generated in `dist/`.

## Deploy

The project can be deployed to Vercel, Netlify or another static host. For Vercel, import the project folder/repository and use:

- Build command: `npm run build`
- Output directory: `dist`

## Personalisation

- Main content and projects: `src/App.tsx`
- Styling and responsive layouts: `src/styles.css`
- Particle portrait behaviour: `src/components/ParticlePortrait.tsx`
- Portrait image: `public/images/bipin-beach.webp`

The particle animation uses the original uploaded portrait. As the visitor scrolls through the portrait section, sampled image particles converge and the original photo fades in for a crisp final reveal. The animation respects reduced-motion preferences.

## Project notes

- AniStream links to the supplied live project and GitHub repository and is marked in development.
- CampusRide is described without inventing a public URL.
- Desktop Buddy is marked in development, matching the supplied project status.
- No resume download is shown because a resume file was not provided.
