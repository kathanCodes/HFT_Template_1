# Setup

How to run, configure, test and deploy the ApexFlow website template.

## Requirements

| Tool    | Version                                             |
| ------- | --------------------------------------------------- |
| Node.js | 20.19 or newer (CI uses 24)                         |
| npm     | 10 or newer                                         |
| Browser | Chromium for the end-to-end tests (installed below) |

## Install

```bash
git clone https://github.com/kathanCodes/HFT_Template_1.git
cd HFT_Template_1
npm install
```

## Environment variables (optional)

| Variable        | Purpose                                                     | Default                               |
| --------------- | ----------------------------------------------------------- | ------------------------------------- |
| `VITE_SITE_URL` | Public URL, used for the canonical link and Open Graph tags | `https://hft-template-six.vercel.app` |

Copy `.env.example` to `.env.local` to override it.

## Run

```bash
npm run dev        # development server on http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ on http://localhost:4173 with the production security headers
```

## Scripts

| Script                 | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Vite development server                               |
| `npm run build`        | Production build                                      |
| `npm run preview`      | Serve the build with the headers from `vercel.json`   |
| `npm run lint`         | ESLint                                                |
| `npm run format`       | Prettier (write)                                      |
| `npm run format:check` | Prettier (check only)                                 |
| `npm test`             | Unit tests for `src/lib/market.js`                    |
| `npm run test:e2e`     | Playwright browser tests (builds and serves the site) |
| `npm run check`        | Lint, format check, unit tests and build              |

## Tests

```bash
npm test                              # unit tests, under a second
npx playwright install chromium       # first time only
npm run test:e2e                      # desktop Chrome + Pixel 7
npx playwright show-report            # after a failure
```

The browser tests stub Google Fonts, so they need no network. A test fails if any request goes to a third-party host other than Google Fonts.

## Re-branding

- **Copy:** edit `src/content.js` (name, notice, navigation, competencies, stats, research, team, e-mail addresses).
- **Simulation:** tune drift, volatility and speed in `src/lib/market.js` and the `TICK_MS` constant in `src/components/DataDashboard.jsx`.
- **Media:** replace the files in `public/media/`. Keep the video short, silent and grayscale. For example:
  `ffmpeg -i in.mp4 -t 14 -vf "scale=1280:-2,format=gray,format=yuv420p" -c:v libx264 -crf 30 -an -movflags +faststart hero.mp4`
- **Metadata:** title, description and Open Graph tags are in `index.html`, and the social image is `public/og-image.jpg`. Update the URLs in `public/robots.txt` and `public/sitemap.xml` too.
- **External media:** if you load images or video from another host, add that origin to `img-src` or `media-src` in `vercel.json`.

## Deployment

The Vercel project `hft-template` (free Hobby plan) is linked to this repository:

- Pushes to `main` deploy to production at https://hft-template-six.vercel.app.
- Other branches get preview deployments, which are visible only to the logged-in owner.

The build works on any static host; copy the headers from `vercel.json` into that host's configuration.

## Troubleshooting

| Problem                                            | Fix                                                                           |
| -------------------------------------------------- | ----------------------------------------------------------------------------- |
| `Executable doesn't exist … chrome-headless-shell` | `npx playwright install chromium`                                             |
| `http://localhost:4173 is already used`            | Stop the other preview server; outside CI the tests reuse it.                 |
| The boot sequence doesn't play                     | It plays once per tab session, and never when the OS asks for reduced motion. |
| The chart is still                                 | It pauses when off-screen, in background tabs and for reduced motion.         |
