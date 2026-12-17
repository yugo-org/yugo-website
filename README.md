# yugo-website

The public landing site for Yugo, smart fares and live bus tracking for Kathmandu Valley.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TanStack Start](https://img.shields.io/badge/TanStack%20Start-1-FF4154)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

[Yugo overview](https://github.com/yugo-org) · [Architecture](https://github.com/yugo-org#architecture) · [Run the platform](https://github.com/yugo-org/yugo-infra)

## What it does

A server-rendered marketing site that explains how Yugo works to riders and bus operators. It does not call the Yugo backend; its "get started" links point to the web dashboard. The platform code lives at [github.com/yugo-org](https://github.com/yugo-org).

## Features

- Landing page with scroll animations and a route map drawn from GeoJSON
- How it works page and FAQ
- Privacy policy and terms pages
- Sitemap, robots file and web app manifest

## Tech stack

TanStack Start and Router, React, TypeScript, Tailwind CSS, Radix UI, Framer Motion, GSAP, Lenis, Leaflet, Nitro (Vercel preset).

## Getting started

Prerequisites: Node.js with npm, or Bun.

```bash
npm install
npm run dev
```

| Command | Does |
|---|---|
| `npm run build` | Production build |
| `npm run preview` | Preview the build |
| `npm run lint` | ESLint |

No environment variables are required.

## Project layout

```
src/routes/             pages
src/components/landing/ page sections
src/components/ui/      UI primitives
src/content/landing.ts  site copy
public/                 icons, sitemap, route GeoJSON
```

## Part of Yugo

[github.com/yugo-org](https://github.com/yugo-org)

## License

[MIT](LICENSE)
