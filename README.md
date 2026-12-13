# ICreator

Portfolio site with a Next.js App Router frontend and a dedicated Express + MongoDB API.

## Stack

- Next.js 16 (App Router, Turbopack, Cache Components, typed routes)
- React 19 and TypeScript
- Tailwind CSS 4 (CSS-first theme in `styles/globals.css`)
- Motion, GSAP, and Lenis for animation and smooth scrolling
- Express 5, Mongoose 9, Zod for the API
- Cloudinary (server-signed uploads) with Multer

## Design system

Global tokens live in `styles/globals.css` and are consumed as Tailwind utilities.

- Surfaces: white page, navy `#020C13` panels, nav and footer
- Palette: accent `#01A2FF`, mist `#EAEAEA`, body `#B5BBBF` on dark, ink `#020C13` on light
- Gradients: button `#005CFF → #00E0FF`, Panel A, Panel B, glow line `#019CFE`
- Service glows: blue, sunset, violet, aqua, rose
- Type: Inter Tight — display 72, heading 64, card title 40, copy 18/16, nav 15, eyebrow 13
- Layout: `max-w-page` (1408px), `rounded-panel` / `rounded-card`, `shadow-glow`
- Motion: `lib/motion.ts` plus `ease-out-expo` / `ease-out-quint` tokens

Reusable UI primitives: `Button`, `Container`, `Eyebrow`, `AccentText`, `SectionHeading`, `ServiceCard`, `Reveal`.

## Project structure

```
app/          Next.js routes, layouts, metadata routes
components/   UI primitives, sections, admin components
lib/          API client, data access, SEO, shared utilities
server/       Express API: config, middleware, models, routes
scripts/      Seeding and maintenance scripts
styles/       Global CSS and design tokens
types/        Shared API and content contracts
public/       Static assets
```

## Setup

```bash
npm install
```

A local `.env` is already created. Fill in the secrets:

| Variable | Purpose |
| -------- | ------- |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `CLOUDINARY_FOLDER` | Upload folder prefix (default `icreator`) |
| `ADMIN_API_KEY` | Shared key for admin-only routes, sent as `x-admin-key` |

Then seed sample content:

```bash
npm run db:seed
```

## Development

Run the web app and API together:

```bash
npm run dev:full
```

Or run them separately:

```bash
npm run dev
npm run dev:server
```

- Web: http://localhost:3000
- API: http://localhost:4000/api

## API

| Method | Route                  | Purpose                    |
| ------ | ---------------------- | -------------------------- |
| GET    | `/api/health`          | Service health and uptime  |
| GET    | `/api/projects`        | List portfolio projects    |
| GET    | `/api/projects/:slug`  | Single project by slug     |
| GET    | `/api/posts`           | List published posts       |
| GET    | `/api/posts/:slug`     | Single published post      |
| POST   | `/api/contact`         | Validated contact message  |
| POST   | `/api/uploads`         | Upload up to 5 images      |
| DELETE | `/api/uploads`         | Delete by `?publicId=`     |

Uploads are multipart under the `files` field (JPEG, PNG, WebP, AVIF, 8 MB each) and require the `x-admin-key` header. Cloudinary URLs are allowlisted in `next.config.mjs` for `next/image`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run build:server
```
