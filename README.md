# Uniconnect US Atlas — UG

Interactive map of US universities, cities, and employers for undergraduate programs.
Built with Next.js (App Router); all map data is served from MongoDB.

## Stack

- **Next.js 14** — one app for the UI and the API routes
- **MongoDB (Atlas) + Mongoose** — universities, cities, text labels, logos, icons, and users
- **react-simple-maps / d3-geo** — the SVG map
- **JWT + bcrypt** — sign-in against users stored in the DB

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI and JWT_SECRET
npm run seed                 # loads data/*.json into MongoDB and creates the admin user
npm run dev                  # http://localhost:3000
```

Default sign-in after seeding: `Uniconnect` / `Uniconnect`
(override with `ADMIN_USERNAME` / `ADMIN_PASSWORD` when running the seed).

## Layout

- `app/` — pages and API routes (`/api/auth/login`, `/api/data`, `/api/health`)
- `components/` — the atlas UI (map, login, modals)
- `lib/` — Mongo connection, models, session helpers
- `data/` — JSON snapshots used by the seeder (and as an offline fallback)
- `public/USA/` — university brochure PDFs
- `public/USA_States_app content/` — state guide PDFs
- `scripts/seed.mjs` — seeds MongoDB from `data/*.json`, fixing asset-path casing

## Production

```bash
npm run build
npm start
```
