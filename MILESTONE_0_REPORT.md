# Milestone 0 implementation report

Status: **Backend/client foundation implemented; database-backed acceptance not yet verified.**

## Delivered in this implementation

- Moved the existing Expo Router app into `client/`, preserving its routes, assets, screens, dependencies, and lockfile.
- Added root scripts to run the Expo client and NestJS API separately or together.
- Added `server/` with NestJS 12, validated environment configuration, request validation, structured exception handling, request logging, CORS, rate limiting, Swagger, API versioning, and graceful shutdown.
- Added Prisma 7/PostgreSQL `User` and `RefreshSession` models and a generated initial SQL migration. Refresh tokens are random opaque credentials; only their SHA-256 hashes are stored.
- Added register/login/refresh/logout, current-user, username availability, health, and own-profile read/update endpoints. Passwords use Argon2id. Access JWTs are short-lived; refresh is rotated and sessions can be revoked independently.
- Connected the existing email sign-in/create-account screens, added secure refresh-token persistence with Expo SecureStore, automatic refresh on protected API 401s, restoration at app startup, guarded auth/app routes, real account details on My Profile/Settings, profile editing, and sign out.
- Kept mock social/game state in the existing demo provider, separate from real authentication state. The profile display identity comes from the authenticated API user.
- Added local PostgreSQL Compose config, environment examples, root setup instructions, 14 backend unit tests, and an HTTP-level auth journey test using the actual Nest modules with a mocked Prisma provider.

## Changed areas

- `client/`: existing Expo application and package lock; added auth API/provider and profile edit route/component.
- `server/`: Nest modules, Prisma schema/migration, package lock, environment/configuration, tests.
- Root: `package.json`/lock, `README.md`, `.gitignore`, `.nvmrc`, `docker-compose.yml`, `scripts/dev.mjs`, and this report.
- `library/milestones/MILESTONE_0.md` and `library/CHANGELOG.md`: progress record (no Git commit was made).

## Checks actually run

- Prisma schema validation: **passed**.
- Prisma client generation: **passed** (Prisma 7.10.1).
- Initial migration SQL generation from an empty PostgreSQL schema: **passed**; migration is not applied.
- NestJS production compilation: **passed** on the available Node 22.15.1 runtime.
- Backend unit tests: **passed**, 14 tests across DTO validation, auth/session/JWT, and profile services.
- HTTP auth test: **passed** for input validation, two separate accounts/profiles, login, profile update, refresh rotation/reuse rejection, and logout invalidation. Prisma was mocked for this HTTP test.
- Expo SDK 58 dependency compatibility: **passed** against Expo's local bundled-module map after aligning native packages; external Expo version endpoint was unavailable.
- Expo TypeScript check: **passed after auth/session integration**.
- Expo lint: **passed with no errors after final auth/profile changes**.
- Expo web export: **passed**, bundling all existing routes and assets after the auth/session integration.
- Docker Compose config parse: **passed**.
- Production server dependency audit: **0 vulnerabilities** after a semver-compatible Prisma Effect override.
- Expo audit: **8 moderate advisories remain** across transitive dependency ranges; non-breaking npm fixes removed critical/high findings. npm's forced fix would downgrade Expo to SDK 52 and/or break the SVG stack, so it was not used.
- Docker Compose PostgreSQL startup: **not completed**. Docker CLI and Compose are installed, but the Docker Desktop Linux engine pipe is unavailable.

## Not yet verified / remaining work

- Apply the initial migration and run the API against PostgreSQL; the Docker daemon is currently unavailable.
- Apply the migration and run database-backed integration tests and the requested two-device acceptance scenario. The mocked Prisma HTTP test passed.
- Test client sign-up/sign-in/profile edit/session restoration on simulator or physical devices.
- Install Node.js 22.22.3 or later before relying on the current Nest CLI/tooling: the available runtime is 22.15.1 and npm reports the latest Nest CLI/schematics engine requirement. The current local build and unit tests did pass on 22.15.1.
- OAuth buttons and password recovery remain visual-only. Feed, chat, game, crown, and other feature data remain frontend simulations as specified.
- Development dependency audit findings remain in Jest/Nest CLI/transitive tooling; production server dependencies are clean.

The milestone is not marked complete until database-backed client integration and acceptance verification are finished.
