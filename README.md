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

The `/work` pages read projects from `GET /api/projects` and revalidate every 60 seconds.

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

From the panel you can manage portfolio projects (create, edit, delete, upload covers and gallery images) and read contact enquiries, with filters for new/read/archived messages.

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

Admin routes require `Authorization: Bearer <token>` from `POST /api/auth/login`:

| Method | Route                        | Purpose                          |
| ------ | ---------------------------- | -------------------------------- |
| POST   | `/api/auth/login`            | Email/password login, returns JWT |
| GET    | `/api/auth/me`               | Current admin user               |
| GET    | `/api/admin/stats`           | Dashboard counters and recents   |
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

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run build:server
```
