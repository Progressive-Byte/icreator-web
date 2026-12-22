# ICreator

Portfolio site with a Next.js App Router frontend and an Express + MongoDB API. In production both run in one Vercel project: the Express app is served at `/api/*` through `pages/api/[...path].ts`.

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
| `JWT_SECRET` | Secret used to sign admin panel JWTs (required in production) |
| `JWT_EXPIRES_IN` | Token lifetime, default `7d` |
| `ADMIN_NAME` | Display name for the account created by `admin:create` |
| `ADMIN_EMAIL` | Email for the account created by `admin:create` |
| `ADMIN_PASSWORD` | Password for the account created by `admin:create` (min 8 chars) |

Then seed sample content:

```bash
npm run db:seed
```

To import the portfolio projects and upload their images:

```bash
npm run db:seed:projects
```

The seed stores the full case-study content in MongoDB and upserts by slug. Images upload to Cloudinary under `CLOUDINARY_FOLDER/projects` using deterministic public IDs, so rerunning the command is safe. Cloudinary uploads require an API key with the **create** permission; if the key is restricted, the seed keeps local image paths and prints a warning. Enable create/upload on the key (or use a full-access key), then rerun the command.

To import the initial service entries and their detail-page content:

```bash
npm run db:seed:services
```

The service seed upserts the six starting services by slug into MongoDB.

The `/work` pages read projects from `GET /api/projects` and revalidate every 60 seconds. The `/services` pages read the managed services from `GET /api/services`. The `/how-we-work` page reads its managed sections from `GET /api/how-we-work`, falling back to the bundled defaults when no document has been saved yet. The `/about` page reads its hero, Who we are section and team content from `GET /api/about`, with the same fallback. The decorative prefooter logo and its opacity come from `GET /api/prefooter`.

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

## Admin panel

The admin panel lives at `/admin` and is protected by JWT auth against the `User` collection.

1. Fill in `MONGODB_URI` in `.env`.
2. Set `JWT_SECRET` to a long random string, plus `ADMIN_EMAIL`, `ADMIN_PASSWORD` and optionally `ADMIN_NAME`.
3. Create or update the admin account:

   ```bash
   npm run admin:create
   ```

4. Start the app and API (`npm run dev:full`), open http://localhost:3000/admin and sign in.

From the panel you can manage homepage content, the How We Work page (sections, plans, lists and images with a live preview panel), the About page (hero, Who we are section and team content), the prefooter logo and opacity, portfolio projects and services (create, edit, delete, upload images), and read contact enquiries, with filters for new/read/archived messages.

## API

| Method | Route                  | Purpose                    |
| ------ | ---------------------- | -------------------------- |
| GET    | `/api/health`          | Service health and uptime  |
| GET    | `/api/homepage`        | Homepage content (hero, video, reviews) |
| GET    | `/api/how-we-work`     | How We Work page content (all sections) |
| GET    | `/api/about`           | About page content (hero, Who we are, team) |
| GET    | `/api/prefooter`       | Prefooter logo image and opacity |
| GET    | `/api/services`        | List services with their detail content |
| GET    | `/api/services/:slug`  | Single service by slug     |
| GET    | `/api/projects`        | List portfolio projects    |
| GET    | `/api/projects/:slug`  | Single project by slug     |
| GET    | `/api/posts`           | List published posts       |
| GET    | `/api/posts/:slug`     | Single published post      |
| POST   | `/api/contact`         | Validated contact message  |
| POST   | `/api/uploads`         | Upload up to 5 images      |
| DELETE | `/api/uploads`         | Delete by `?publicId=`     |

Admin routes require `Authorization: Bearer <token>` from `POST /api/auth/login`:

| Method | Route                        | Purpose                          |
| ------ | ---------------------------- | -------------------------------- |
| POST   | `/api/auth/login`            | Email/password login, returns JWT |
| GET    | `/api/auth/me`               | Current admin user               |
| GET    | `/api/admin/stats`           | Dashboard counters and recents     |
| GET    | `/api/admin/homepage`        | Homepage content for the editor    |
| PATCH  | `/api/admin/homepage`        | Update homepage content            |
| GET    | `/api/admin/how-we-work`     | How We Work content for the editor |
| PATCH  | `/api/admin/how-we-work`     | Update How We Work content         |
| GET    | `/api/admin/about`           | About content for the editor       |
| PATCH  | `/api/admin/about`           | Update About content               |
| GET    | `/api/admin/prefooter`       | Prefooter logo and opacity         |
| PATCH  | `/api/admin/prefooter`       | Update prefooter logo and opacity  |
| GET    | `/api/admin/services`        | List services (`q`, page)           |
| GET    | `/api/admin/services/:id`    | Single service                      |
| POST   | `/api/admin/services`        | Create a service                    |
| PATCH  | `/api/admin/services/:id`    | Update a service                    |
| DELETE | `/api/admin/services/:id`    | Delete a service                    |
| GET    | `/api/admin/messages`        | List messages (`status`, `q`, page) |
| GET    | `/api/admin/messages/:id`    | Single message                   |
| PATCH  | `/api/admin/messages/:id`    | Set status (`new`/`read`/`archived`) |
| DELETE | `/api/admin/messages/:id`    | Delete a message                 |
| GET    | `/api/admin/projects`        | List projects (`q`, page)        |
| GET    | `/api/admin/projects/:id`    | Single project                   |
| POST   | `/api/admin/projects`        | Create a project                 |
| PATCH  | `/api/admin/projects/:id`    | Update a project                 |
| DELETE | `/api/admin/projects/:id`    | Delete a project                 |

Uploads are multipart under the `files` field (JPEG, PNG, WebP, AVIF, 8 MB each) and accept either the `x-admin-key` header or an admin JWT. Cloudinary URLs are allowlisted in `next.config.mjs` for `next/image`.

## Deploying to Vercel

One Vercel project serves the site and the API. `pages/api/[...path].ts` hands every `/api/*` request to the Express app in `server/`, which connects to MongoDB Atlas on the first request and reuses the connection while the function stays warm.

1. **MongoDB Atlas:** under Network Access, allow `0.0.0.0/0` (Vercel functions have no fixed IP). Copy the connection string.
2. **Import the repo in Vercel** (framework: Next.js, default build command). No `vercel.json` is needed.
3. **Environment variables** (Project → Settings → Environment Variables):

   | Variable | Value |
   | -------- | ----- |
   | `MONGODB_URI` | Atlas connection string (required) |
   | `MONGODB_DB` | `icreator` |
   | `JWT_SECRET` | Long random string (required for admin login) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `NEXT_PUBLIC_SITE_URL` | Your domain, e.g. `https://icreator.com` (SEO, sitemap, share links) |
   | `CORS_ORIGIN` | Same domain |
   | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER` | For admin image uploads |
   | `ADMIN_API_KEY` | Optional, for `x-admin-key` uploads |

   Leave `NEXT_PUBLIC_API_URL` **unset** on Vercel. The browser then calls `/api` on the same domain, and server rendering uses the deployment URL (`VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`). See `lib/api/base.ts`.

4. **Seed and admin account:** run these locally with `MONGODB_URI` pointing at Atlas: `npm run db:seed:projects`, `npm run admin:create`.

Notes:

- On the very first deployment the API is not live yet while the site builds, so the work pages are built from the bundled project list (`lib/data/project-seed.ts`). Redeploy once after the first deployment succeeds; from then on builds read projects from the live API.
- Vercel limits request bodies to 4.5 MB, so a single admin upload request must stay under that, even though Multer allows 8 MB per file.
- Rate limits (login, contact, uploads) are kept in memory per function instance.
- Locally, `npm run dev` also serves the API at http://localhost:3000/api. `npm run dev:server` still runs the standalone Express server; set `NEXT_PUBLIC_API_URL` to use it.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run build:server
```
