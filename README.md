# ApexFlow · High-Frequency Trading Website Template

> **This template has moved.** It is now the [`hft-trading`](https://github.com/kathanCodes/UI_templates-/tree/main/hft-trading) folder of [UI Templates](https://github.com/kathanCodes/UI_templates-), with its full history. The live demo is at https://kathan-apexflow.vercel.app, and the old demo address redirects there. This repository is kept for reference and is no longer updated.

[![CI](https://github.com/kathanCodes/HFT_Template_1/actions/workflows/ci.yml/badge.svg)](https://github.com/kathanCodes/HFT_Template_1/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-vercel-black?logo=vercel)](https://hft-template-six.vercel.app)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-1d6b3a)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A brutalist, black-and-white single-page website template for a quantitative trading firm. It has a "system boot" intro, a globe video hero, a live-simulated candlestick chart with an order-book heat map, network telemetry, a scrolling kernel log, research, team and contact sections.

> **Fictional content.** ApexFlow, its people, figures and research are invented. The chart, telemetry and logs are **simulated** in the browser and are not market data. Nothing on the site is investment advice.

**Live demo:** https://hft-template-six.vercel.app

## Features

- **Simulated market microstructure:** geometric-Brownian-motion candles and a jittering depth-of-market heat map, drawn on a canvas sized to the screen's pixel density. It runs about eight candles per second and pauses when off-screen.
- **Infrastructure telemetry and kernel log** that update only while visible and stay still for visitors who prefer reduced motion.
- **Boot-sequence intro** that plays once per session (1.9 s) and is skipped for reduced motion.
- **Full-screen menu** as a proper modal dialog: focus moves into it and stays there, Escape closes it, and focus returns to the menu button.
- **Working links:** every menu and footer link goes to a real section, deep links such as `/#research` work on first load, and the contact cards open pre-addressed e-mails.
- **Accessible:** WCAG 2.2 AA (verified with axe), skip link, visible focus, real headings, lists and description lists, alt text, readable formulas (with spoken equivalents for screen readers), and team names that are visible on touch screens.
- **Self-hosted, light media:** a 1.4 MB grayscale video and WebP photos. Before, the page hot-linked a 20.8 MB video twice, plus four images from third-party hosts.
- **Secure:** strict Content-Security-Policy (no inline scripts or styles) and security headers; `vite preview` sends the same headers, so the tests run under them.

## Tech stack

| Layer    | Choice                                                       |
| -------- | ------------------------------------------------------------ |
| UI       | React 19 · plain CSS per component · lucide-react icons      |
| Graphics | Canvas 2D (chart), SVG and CSS animation                     |
| Build    | Vite 8                                                       |
| Quality  | ESLint 10 · Prettier 3 · Node test runner · Playwright · axe |
| CI / CD  | GitHub Actions · Vercel (Hobby, free)                        |

## Architecture

```mermaid
flowchart TB
  C[src/content.js<br/>all copy] --> App
  App[App: boot once per session, reduced motion, deep links] --> PL[Preloader]
  App --> N[Navigation dialog] --> UD[hooks/useDialog]
  App --> H[Hero] & V[ValueProps] & D[DataDashboard] & I[Infrastructure] & HW[Hardware] & R[Research] & T[Team] & CT[Contact] & F[Footer]
  D --> M[lib/market.js<br/>seeded RNG · GBM candles · order book]
  D & I & HW --> IV[hooks/useInView<br/>pause off-screen]
```

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

[SETUP.md](SETUP.md) has the full instructions: requirements, tests, re-branding and deployment.

## Project structure

```
├── public/media/        hero video + poster, photos (WebP)
├── src/
│   ├── components/      one component + stylesheet per section
│   ├── hooks/           useDialog, useInView, useReducedMotion, useHashScroll
│   ├── lib/market.js    pure, seeded market simulation (unit-tested)
│   ├── content.js       all copy
│   └── App.jsx
├── tests/
│   ├── unit/            node:test tests for the simulation
│   └── e2e/             Playwright: behaviour, layout, performance, axe
├── docs/REPORT.md       audit and engineering report
└── vercel.json          build, caching and security headers
```

## Testing

```bash
npm run check        # lint + format check + unit tests + build
npm run test:e2e     # Playwright on desktop Chrome and Pixel 7
```

## Deployment

The site deploys to Vercel's free Hobby plan as a static build. Pushes to `main` go to production at https://hft-template-six.vercel.app. Details are in [SETUP.md](SETUP.md#deployment).

## Roadmap

- Pre-render the page for crawlers.
- Self-host the Inter font.
- Optional live data through a WebSocket feed, behind a clear "live" label.

## Documentation

- [SETUP.md](SETUP.md): how to run, configure, test and deploy.
- [docs/REPORT.md](docs/REPORT.md): features, issues found and fixed, industry expectations, test results.

## Credits and license

Code is MIT-licensed (see [LICENSE](LICENSE)). Media are re-encoded copies used under their free licences:

- Globe video: [Pexels video 3129957](https://www.pexels.com/video/3129957/) (Pexels License).
- Photographs: Unsplash images `photo-1591405351990-4726e331f141`, `photo-1573496359142-b8d87734a5a2`, `photo-1560250097-0b93528c311a` and `photo-1580489944761-15a19d654956` (Unsplash License).

The people pictured are models, not the fictional staff named on the site.

## Author

Kathan Zula · GitHub [@kathanCodes](https://github.com/kathanCodes)
