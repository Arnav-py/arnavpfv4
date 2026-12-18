# Arnav — Portfolio

A multi-page personal portfolio built with React, Vite and a lightweight real-time 3D hero scene.

## Stack

- React + Vite
- Tailwind CSS v4 (design tokens and utility foundation)
- Motion for interface transitions and interaction
- GSAP + ScrollTrigger for scroll reveals
- Three.js + React Three Fiber + Drei for the home hero
- React Router for page navigation
- Lucide for interface icons

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Vite outputs the production site to `dist/`.

## Deployment

Connect this repository to Vercel. The project is configured for the Vite framework:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Vercel rewrites route requests to the application entry so direct links to pages and project case studies work.

## Project structure

```
config.js                 Site identity and navigation
content.js                Profile, project and experience content
src/
  animations/              GSAP scroll behaviour
  components/              Shared navigation, sections and project cards
  data/                    Central data exports
  pages/                   Home, About, Work, Experience, Lab, Contact
  styles/                  Design tokens and responsive styles
  three/                   React Three Fiber scenes
  App.jsx                  Route definitions
  main.js                  React application entry
vite.config.js
vercel.json
```

## Content updates

Edit `config.js` for site identity and navigation. Edit `content.js` for profile copy, project case studies, experience and lab entries. Keep project roles and statuses accurate; do not add unverified metrics.

## Performance and accessibility

The 3D hero is lazy-loaded, the scene uses a capped pixel ratio, the layout is mobile-first, navigation is keyboard accessible, and reduced-motion preferences are respected.
