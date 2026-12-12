# Lewis Scrimgeour: Web Design & Development

Portfolio site for Lewis Scrimgeour, a freelance web designer and developer on the Isle of Skye who builds online shops, booking sites and portfolios for artists, makers and independent businesses.

**Live:** https://lewisscrimgeour.com

## Features

- **Parallax hero and projects page**, with layered artwork moved on scroll by a custom hook
- **Featured work** on the homepage in a curated order; the projects page lists everything newest first
- **Case study pages** for each project: video preview, write-up, key features, role, tech and live link
- **About me** section with a portrait and a call to action
- **Google reviews**, fetched on the server from the Places API, cached for a day and shown in the site's own design
- **Contact form** that slides out from under the page, using Netlify Forms with a honeypot field
- **Smooth scrolling** with Lenis, plus GSAP ScrollTrigger animations
- **SEO:** per-page metadata, canonical URLs, JSON-LD (`ProfessionalService` and `CreativeWork`), a generated sitemap and robots.txt, and Open Graph and Twitter images
- **Accessibility:** reduced-motion support, keyboard-accessible navigation and form labels

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, GSAP, Anime.js, Lenis, Knip, Netlify.

## Getting started

```sh
npm install
cp .env.local.example .env.local   # optional, for Google reviews
npm run dev
```

Open http://localhost:3000.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run deadcode:check` | Find unused files and exports with Knip |

## Managing content

### Projects: `app/data/projects.ts`

Each project has a `title`, `slug`, `brief` (card text and meta description), `description` (blank lines start new paragraphs), `highlights`, `role`, `img`, optional `vid`, `url`, optional `status` and a `date` (`YYYY-MM-DD`).

- **Homepage order:** set `featured: 1`, `2`, `3`… Projects without `featured` appear only on the projects page.
- **Projects page:** always sorted by `date`, newest first.
- **Archive a project:** set `archived: true`. It is removed from the site, the sitemap and the generated pages, but the entry stays in the file.
- **Media:** images go in `public/projects/`, videos in `public/Vids/compressed/`. If there is no `vid`, the image is shown instead.

### About me: `app/components/Sections/Home/AboutMe.tsx`

Set `portrait` to your photo, e.g. `/about/lewis.webp` (portrait orientation, roughly 4:5).

### Google reviews: `app/lib/googleReviews.ts`

1. In Google Cloud, enable **Places API (New)** and create an API key restricted to that API.
2. Find your Business Profile's place ID with Google's [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
3. Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in `.env.local` and in Netlify's environment variables.

The key is only used on the server. Reviews refresh at most once a day. Google returns up to 5 reviews, in its own "most relevant" order. If the API isn't configured, the section falls back to `app/data/reviews.ts`, and it's hidden when both are empty.

### Contact form

`app/components/Layout/Form.tsx` posts to `/contact.html`. Netlify detects that file at build time and records the submissions. Set where notification emails go in Netlify under **Forms > Form notifications**.

## Project structure

```
app/
  components/
    Layout/       Header, Footer, Form
    Sections/     Home (Hero, About, AboutMe, Reviews), Projects (parallax container, list)
    UI/           Card, Button, NavIcon, AnimateIn, useInView
    Functions/    LenisScroll, useParallax
  data/           projects.ts, reviews.ts, services.ts
  lib/            site.ts (site URL), googleReviews.ts, socialImage.tsx
  projects/       /projects and /projects/[slug]
  page.tsx        Homepage
  layout.tsx      Root layout and metadata
public/
  Layered/        Parallax layers
  projects/       Project images
  Vids/           Project preview videos
  fonts/          Karla, Ballmer
```

## Design tokens

Defined in `app/globals.css`: background `#f2f2ec`, foreground `#0b0b0b`, primary `#6C9A8B`, secondary `#32726d`, accent `#e9d7d3`, button `#864d34`. Body text is set in Karla, and the hero and display headings use Ballmer (`.home-title`).

## Deployment

The site is deployed on Netlify. `netlify.toml` redirects the old `lpscrim.com` domain to `lewisscrimgeour.com`.

## Contact

hello@lewisscrimgeour.com · [LinkedIn](https://www.linkedin.com/in/lewis-scrimgeour-13389b243/) · [GitHub](https://github.com/lpscrim)

© Lewis Scrimgeour. All rights reserved.
