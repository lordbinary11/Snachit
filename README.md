# Snachit

Snachit is a social gaming app. The existing Expo app remains the client; this milestone adds a NestJS identity API and PostgreSQL-backed accounts and profiles. Demo content for feed, games, chats, crowns, and other experiences remains frontend-only.

## Repository layout

```text
client/                 Existing Expo Router app
server/                 NestJS API, Prisma schema and migrations
docker-compose.yml       Local-only PostgreSQL service
library/                 Product documents and milestone progress records
codex/                   Local Codex browser profiles and preview captures
```

## Requirements

- Node.js 22.13 or newer for Expo SDK 58. NestJS 12's latest CLI tools may require Node 22.22.3 or newer; use that current Node 22 patch release for the full toolchain.
- npm 10+
- Docker Desktop with Compose

## Start locally

1. Start PostgreSQL from the repository root: `npm run db:up`. Compose keeps the `snachit` Compose project name for data continuity; the container name is `snachit-db`.
2. Copy `server/.env.example` to `server/.env`, replace `ACCESS_TOKEN_SECRET` with a random secret of at least 32 characters, and adjust the local database URL only if needed.
3. From `server/`, run `npm install` and `npm run prisma:generate`. From the repository root, run `npm run db:migrate` to apply the initial development migration.
4. From `client/`, run `npm install` and copy `.env.example` to `.env`. Set the API URL for the device you use (below).
5. From the repository root, run `npm run dev` to start the API and Expo together. Or start them separately with `npm run server` and `npm run client`.

The API is served at `http://localhost:3000/api/v1`; interactive OpenAPI docs are at `http://localhost:3000/docs`.

### Device API address

- iOS simulator and web: `EXPO_PUBLIC_API_URL=http://localhost:3000`
- Android emulator: `EXPO_PUBLIC_API_URL=http://10.0.2.2:3000`
- Physical phone: use your development computer's LAN address, for example `http://192.168.x.x:3000`, and keep both devices on the same network. This address belongs only in the local `client/.env` file, not source code.

Nest listens on `0.0.0.0` for local device testing; Docker publishes PostgreSQL only to the developer machine. Do not use development HTTP or local secrets in production. Production requires HTTPS and a managed PostgreSQL service.

## Accounts and profiles

Create account moves through personal details, a live username availability check, and password confirmation. After the account is created, users can choose a profile photo and interests before entering the Feed. Profile photos are selected from the device library, copied to the app's documents directory, and saved to the authenticated profile. Sign in with the account username and password. Passwords must contain at least 10 characters; usernames use 3–30 letters, digits, or underscores. Email and username are normalized to lowercase. Settings includes sign out. OAuth buttons and password recovery are visual-only and are not connected in this milestone.

Real authentication is separate from the frontend simulation state. Demo content remains sample data; demo controls are explicitly for simulations and do not switch the backend account.

## Database and checks

- `npm run db:up` / `npm run db:down` — start/stop local PostgreSQL.
- `npm run db:generate` — generate Prisma client.
- `npm run db:migrate` — create/apply a development migration.
- `npm --prefix server run prisma:migrate:deploy` — apply committed migrations in deployment.
- `npm run db:studio` — open Prisma Studio.
- `npm run build:server` — compile API.
- `npm run test:server` — backend automated tests.
- `npm run test:api` — run an HTTP-level auth/profile journey against the actual Nest modules with Prisma mocked (no database server required).

Migrations belong in `server/prisma/migrations/`; generated Prisma client output is ignored. Never commit `.env` files or production database credentials.

## API routes

- `GET /api/v1/health`
- `POST /api/v1/auth/register`, `/login`, `/refresh`, `/logout`
- `GET /api/v1/auth/me`
- `GET /api/v1/auth/check-username?username=...`
- `GET /api/v1/users/me`, `PATCH /api/v1/users/me`

## Known limits / next milestone

This foundation does not add backend feed, chats, crowns, challenges, notifications, games, matchmaking, payments, or streaming. Profile stats and community simulation content remain mock data. The Expo tree currently retains 8 moderate transitive dependency advisories after non-breaking fixes; force-fixing them would downgrade Expo/RN packages and is not applied. Device-to-device acceptance testing needs two devices on the same reachable API network. The next planned milestone is real 1v1 chess multiplayer.
