# Sheher Yar: Portfolio

My portfolio: AI & data science, technology curriculum design, and the projects I've built.

**Live website:** https://sheheryar285.github.io/personal-site/

## Stack

| Part | Technology |
|---|---|
| App | React 19, TypeScript, Vite, React Router |
| 3D hero | Three.js via React Three Fiber (custom point-cloud shader, loaded lazily) |
| Styling | Tailwind CSS 4, Instrument Serif + Geist |
| Motion | Motion (Framer Motion), Lenis smooth scrolling; both respect "reduce motion" |
| Data | Live GitHub REST API (public, cached for 30 minutes per visit) |

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds to dist/
npm run preview    # serve the build
```

## Edit the content

Everything you read on the site lives in two files:

- `src/data/profile.ts`: experience, education, certifications, skills, links.
- `src/data/projects.ts`: projects and case studies.

Every project has a **status**: `Completed`, `In progress`, `Prototype` or `Concept`.
Concept means designed but not built, and its case-study page says so.

To add screenshots, put them in `public/projects/<slug>/` and list them in that project's `gallery`.
To add a credential link, set `credentialUrl` on the certification.

## Smart Classroom firmware

`firmware/smart_classroom/` holds the Arduino sketch (C++) for the Smart Classroom Energy
Optimization System. It is a reference implementation written from the project report's algorithm;
pins, sensors (IR, LDR, LM35, I2C LCD, 2-channel relay) and thresholds are listed at the top of the sketch.
The decision logic is in `classroom_logic.h` and can be tested without a board:

```bash
./firmware/test/run.sh
```

The case-study page shows these files directly, so editing them updates the site.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`. Turn it on in
**Settings → Pages → Source: GitHub Actions**. GitHub Pages on a private repository needs a paid plan;
make the repository public or deploy `dist/` to Netlify, Vercel or Cloudflare Pages instead
(build command `npm run build`, output `dist`).

Deep links such as `/projects/nutrinest/` work on GitHub Pages: `scripts/spa-routes.mjs` writes an
`index.html` for every project page (so they return 200, which search engines need) and a `404.html`
for anything else.

## Previous version

The first version of this site (plain HTML, Tailwind CSS and daisyUI, no JavaScript) is kept under the
git tag `course-version`.
