# A High-Frequency Trading Website Template: Audit, Performance and Accessibility Engineering

**Project report** · Kathan Zula · December 2026
Repository: `kathanCodes/HFT_Template_1` · Live demo: https://hft-template-six.vercel.app

---

## Abstract

This report documents a React and Vite single-page website template for a fictional quantitative-trading firm, and a structured audit of its first version against professional front-end standards. The audit found twenty-four defects in four groups:

- **Functional:** every navigation link pointed to a section id that didn't exist, all nine footer links were `#`, and on hover the menu turned its giant link text black on a black background.
- **Performance:** the page hot-linked a 20.8 MB video twice, and three animation loops ran forever, even off-screen.
- **Accessibility and layout:** no focus handling in the menu, team names visible only on hover, and horizontal scrolling on phones.
- **Presentation:** raw LaTeX source shown as if it were rendered maths, and simulated charts not labelled as simulated.

All were fixed and the visual design was kept. Media fell from about 42 MB transferred to 1.6 MB, all self-hosted. The simulation became a pure, seeded and unit-tested module. The project now has 9 unit tests and 26 browser tests per device, including WCAG 2.2 AA checks with axe, zero known vulnerabilities, a strict Content-Security-Policy and continuous integration.

## 1. Introduction

### 1.1 Background

Trading firms use their websites mainly to recruit and to signal technical credibility, so design and engineering quality are part of the message. A finance site also carries a specific risk: figures that look real can be read as performance claims. A template must make clear which numbers are illustrative.

### 1.2 Objectives

1. Present a fictional firm's capabilities with a strong brutalist identity and live-feeling data.
2. Make the motion cheap: animate only what is visible, and respect reduced-motion preferences.
3. Be accessible and responsive from 320 px upwards.
4. Meet the quality bar of production front-end work: security, maintainability and automated verification.

### 1.3 Scope

The audit covers the whole repository. The visual identity (palette, typography, boot sequence, hover wipes, telemetry) was kept.

## 2. System Overview

### 2.1 Architecture

Each section is a component with its own stylesheet, and all copy lives in `content.js`. The candlestick simulation lives in `lib/market.js`: a seeded mulberry32 generator, an approximately normal sampler, and geometric Brownian motion,

close = open · exp((μ − σ²/2)·Δt + σ·√Δt·Z),

so it can be unit-tested apart from rendering. The three animated sections (chart, telemetry, kernel log) use `useInView`, which pauses them when they are off-screen or the tab is hidden.

```mermaid
flowchart LR
  App --> Preloader & Navigation & Sections & Footer
  Navigation --> useDialog
  Sections --> DataDashboard & Infrastructure & Hardware
  DataDashboard --> market[lib/market.js]
  DataDashboard & Infrastructure & Hardware --> useInView
```

### 2.2 Technology

React 19, Vite 8, Canvas 2D, SVG and CSS animation, lucide-react. Quality tooling: ESLint 10, Prettier 3, the Node.js test runner, Playwright, axe-core and GitHub Actions. Hosted on Vercel (Hobby plan).

## 3. Features and Current Status

| Feature                               | Status                                                                             |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| Boot-sequence intro                   | Working; once per session, skipped for reduced motion, timers cleaned up           |
| Globe video hero                      | Working; self-hosted 1.4 MB grayscale video with a poster                          |
| Full-screen menu                      | Fixed: links reach real sections; keyboard and focus support; readable hover state |
| Core competencies with hover wipe     | Working; titles fit at every width                                                 |
| Simulated market chart and order book | Working; sharp on high-DPI screens, labelled "Simulated data", pauses off-screen   |
| Network telemetry                     | Working; pauses off-screen                                                         |
| Hardware stats and kernel log         | Working; pauses off-screen, exposed as a log region                                |
| Research list                         | Fixed: formulas readable, "Request" links work                                     |
| Team                                  | Working; self-hosted images, alt text, names visible on touch screens              |
| Contact                               | **New:** general and careers e-mail cards                                          |
| Footer                                | Fixed: real links, fictional-company and no-advice notice                          |

## 4. Issues Identified and Resolutions

| #   | Issue                                                                                                                | Resolution                                                                                          |
| --- | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 1   | Menu links pointed to `#algorithms`, `#infrastructure`, `#manifesto` and `#careers`, but no section had an id        | Gave every section an id and generated the menu from `content.js`; a test checks every in-page link |
| 2   | All 9 footer links were `href="#"`, three of them to legal pages that don't exist                                    | Linked to real sections; replaced the "Legal" column with a fictional-company and no-advice notice  |
| 3   | Hovering a menu link turned its text black over a 20 px white strip, so most of each word disappeared                | The highlight now covers the whole link; it also appears on keyboard focus                          |
| 4   | Menu had no focus management, Escape or `aria-expanded`, and the open/close button sat outside the overlay           | Made the menu a modal dialog (shared `useDialog` hook) with its own close button                    |
| 5   | A 20.8 MB 1080p video was hot-linked from Pexels and downloaded twice (preloader and hero)                           | Self-hosted a 1.4 MB grayscale 1280 px copy; the preloader uses the 29 KB poster                    |
| 6   | Four photographs hot-linked from Unsplash                                                                            | Self-hosted WebP copies (17–43 KB each); a test fails on any third-party media request              |
| 7   | Preloader `requestAnimationFrame` and timeout were never cancelled (doubled under StrictMode) and ran on every visit | Cleaned up both; plays once per session and never for reduced motion                                |
| 8   | Chart redrew at 60 fps forever (60 new candles per second), even off-screen                                          | Throttled to about 8 per second, paused off-screen and in hidden tabs, static for reduced motion    |
| 9   | Telemetry (every 200 ms) and kernel log (every 150 ms) updated React state forever                                   | Run only while visible; static for reduced motion                                                   |
| 10  | Canvas had a fixed 1200 × 500 backing store, so it was blurry on high-DPI screens and distorted when narrow          | Backing store follows the CSS size × devicePixelRatio through `ResizeObserver`                      |
| 11  | Simulated data was not labelled, and the canvas had no text alternative                                              | "Simulated data" badge and a descriptive `role="img"` label                                         |
| 12  | Research formulas showed raw LaTeX (`\mu`, `\sqrt{v_t}`, `\mathbb{E}`)                                               | Unicode formulas, plus spoken text for screen readers                                               |
| 13  | Research rows and cards had `cursor: pointer` but did nothing; "READ\_" was not a link                               | Removed the false affordances; "REQUEST\_" links to contact                                         |
| 14  | Team names and roles appeared only on hover                                                                          | Always visible on touch screens                                                                     |
| 15  | Horizontal scrolling on phones: the team grid forced 350 px columns, and kernel-log lines stretched the stats grid   | `minmax(min(100%, …), 1fr)` tracks, `minmax(0, 1fr)`, fluid card and research titles                |
| 16  | "ALGORITHMS" broke mid-word on 4-column desktops                                                                     | Titles sized with container-query units                                                             |
| 17  | `.section-title` was used five times but never styled                                                                | Defined the section heading style                                                                   |
| 18  | Footer used an undefined `--color-primary-glow` and an undefined `pulse-glow` animation                              | Defined both                                                                                        |
| 19  | Deep links (`/#research`) didn't scroll, because the target rendered after the browser tried                         | `useHashScroll` scrolls once the page is in the DOM                                                 |
| 20  | Contrast: hidden hover-wipe layer counted as the text background (axe); "BID" label at 3.6:1                         | Wipe uses `scaleX(0)` at rest; muted text at 7.4:1                                                  |
| 21  | Inter loaded twice (an `@import` and a `<link>`, different weights)                                                  | One request for the three weights used                                                              |
| 22  | Lint failed with 11 errors and 1 warning; `npm audit` reported 13 vulnerabilities                                    | Lint clean; 0 vulnerabilities                                                                       |
| 23  | Default Vite favicon, no description or social metadata, unused assets                                               | Monogram favicon, Open Graph tags and image, robots and sitemap; unused files removed               |
| 24  | Boilerplate README; no licence, tests, CI or security headers                                                        | Wrote a README, SETUP and this report; added MIT licence, tests, CI and headers                     |

## 5. Industry Expectations and Improvements Implemented

| Expectation                   | Implementation                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| Honest financial presentation | Fictional-company and no-advice notice; simulated data labelled on the chart and in metadata             |
| Performance budget            | Media transferred down from about 42 MB to 1.6 MB; animations pause off-screen; one font request         |
| Accessibility (WCAG 2.2 AA)   | Modal dialog pattern, skip link, focus styles, semantic lists, alt text, spoken formulas, reduced motion |
| Responsive design             | No horizontal scroll at 320–1440 px; container-relative typography                                       |
| Security                      | CSP with no `unsafe-inline`, `frame-ancestors 'none'`, HSTS and nosniff; no third-party media            |
| Maintainability               | Content separated from components, a pure simulation module, shared hooks, Prettier and ESLint           |
| Automated verification        | Unit tests, Playwright and axe on desktop and mobile, GitHub Actions                                     |
| Documentation                 | README, SETUP and this report                                                                            |

## 6. Testing and Evaluation

### 6.1 Method

The simulation is unit-tested with the Node.js test runner. The tests cover determinism of the seeded generator, the sampler's mean and variance, the high ≥ body ≥ low invariants over 2,000 candles, exact drift with zero volatility, close-to-open chaining, the zero-span guard and order-book bounds. Browser tests run Playwright against the production build with the production headers, in desktop Chrome and on a Pixel 7 profile. Accessibility is checked with axe-core against the WCAG 2.0–2.2 A/AA rules.

### 6.2 Coverage

| Area          | What is verified                                                                                   |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Page          | All sections render with no console errors or CSP violations; no third-party media requests        |
| Metadata      | Title, description, Open Graph image, favicon, robots, sitemap; security headers                   |
| Motion        | Chart animates on screen, pauses off screen, is static for reduced motion; boot plays once         |
| Canvas        | Labelled as simulated; backing store matches the CSS size × DPR                                    |
| Navigation    | Skip link; dialog focus trap, Escape and focus return; links close the menu and scroll; deep links |
| Content       | Formulas readable; team images load with alt text; card titles on one line; contact mailto links   |
| Layout        | No horizontal scroll at 320, 375, 768 and 1440 px                                                  |
| Accessibility | axe on the page and on the open menu                                                               |

### 6.3 Results

| Check                 | Result                                             |
| --------------------- | -------------------------------------------------- |
| ESLint                | 0 problems (12 before)                             |
| Unit tests            | 9 passed                                           |
| Playwright            | 51 passed, 1 skipped (touch-only test on desktop)  |
| axe WCAG 2.2 AA       | 0 violations                                       |
| `npm audit`           | 0 vulnerabilities (13 before)                      |
| Production JavaScript | 211 KB (67 KB gzip)                                |
| Media                 | 1.6 MB self-hosted (about 42 MB hot-linked before) |

## 7. Deployment

The site is a static build on Vercel's free Hobby plan. The project is linked to the repository: `main` deploys to production at `hft-template-six.vercel.app`, and other branches get preview deployments that Vercel Authentication restricts to the owner. `vercel.json` sets the security headers, immutable caching for hashed assets, and 30-day caching for media. No paid services are used.

## 8. Limitations and Future Work

- **Client-side rendering:** crawlers that don't run JavaScript see an empty page. Pre-rendering would fix this.
- **Simulation realism:** candles follow a single-asset GBM, and the order book is random noise. A Hawkes-process order flow would look more realistic.
- **Third-party font:** Inter is loaded from Google Fonts. Self-hosting it would remove the last external request.
- **Stock photography:** the portraits are licensed stock images. A real firm would use its own photographs.

## References

1. Black, F. and Scholes, M. "The Pricing of Options and Corporate Liabilities." _Journal of Political Economy_ 81(3), 1973 (geometric Brownian motion).
2. W3C. _Web Content Accessibility Guidelines (WCAG) 2.2_, 2023. https://www.w3.org/TR/WCAG22/
3. W3C WAI. _ARIA Authoring Practices Guide: Dialog (Modal) pattern._ https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
4. Deque Systems. _axe-core Rules._ https://dequeuniversity.com/rules/axe/
5. MDN. _Optimizing canvas: scaling for high-resolution displays._ https://developer.mozilla.org/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
6. MDN. _Intersection Observer API._ https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API
7. MDN. _CSS container queries._ https://developer.mozilla.org/docs/Web/CSS/CSS_containment/Container_queries
8. MDN. _Content Security Policy (CSP)._ https://developer.mozilla.org/docs/Web/HTTP/CSP
