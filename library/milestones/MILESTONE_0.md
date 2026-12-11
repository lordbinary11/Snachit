# Milestone 0 — Project Restructuring and Backend Foundation

Status: **Foundation implemented; database-backed acceptance remains in progress.**

This is the milestone record and source of truth for changes scoped to Milestone 0. The source brief is retained below. No backend, database, or authentication implementation was performed as part of creating this library.

## Milestone change log

- Library initialized. The Milestone 0 brief was archived verbatim and existing project documentation was organized under library/docs.
- Clarified that milestone progress is recorded in this file as work proceeds; GitHub commits are not implied.
- As Milestone 0 work proceeds, record each change here with affected files, checks actually run, decisions, and remaining issues.
- 2026-12-11 — Audited the existing Expo Router client (Expo SDK 58 / RN 0.88.1) and preserved existing work while moving app-owned files into `client/`. Added NestJS 12/Prisma 7 backend modules, identity schema and generated SQL migration, local PostgreSQL Compose service, auth/profile API, Expo SecureStore session client, auth state/route guard, profile edit/sign-out integration, root scripts, README, and report. See `MILESTONE_0_REPORT.md` for exact files and verification status.
- 2026-12-11 — Prisma schema validation/client generation and Nest compilation passed; 7 backend unit tests passed; Expo SDK-local package compatibility check passed and lint completed with no errors. Docker Compose could not start because the Docker Desktop engine pipe is not available. Migration has not been applied; API/database and two-device acceptance remain open. Available Node is 22.15.1 while latest Nest CLI/schematics require >=22.22.3; upgrade is documented.
- 2026-12-11 — Aligned Expo SDK 58 native packages to the local compatibility map and confirmed the web export bundles all routes. Added an HTTP-level Nest auth/profile journey check with mocked Prisma; all 14 service/DTO tests and the HTTP check pass. Non-breaking audit fixes removed critical/high advisories; the server production dependency audit is clean and 8 moderate transitive client advisories remain. Docker engine remains unavailable, so SQL migration application and real PostgreSQL/device acceptance remain open.
- 2026-12-11 — Added handling for revoked/expired refresh sessions in the app: clear local credentials and return to auth only on a server rejection, while preserving credentials through temporary network failure. Profile no longer displays demo bio when the signed-in user has none. Final Expo typecheck, lint, and web export all passed.
- 2026-12-11 — Updated account creation to require matching password confirmation and switched sign-in from email to normalized username plus password across the Expo client and Nest API. Updated the auth service/HTTP contract references and README. Client and server TypeScript checks passed; full account sign-in against the local database was not repeated in this change.
- 2026-12-11 — Reworked account creation as a fixed-height, non-scrollable screen. It uses compact spacing on shorter displays and temporarily hides branding/legal/social extras while the keyboard is open so the inputs and submit action remain available. Expo client TypeScript check passed.
- 2026-12-11 — Reorganized signup into three fixed-shell horizontal content steps: personal details, username availability check, and password confirmation. Successful registration routes through selectable interests, stored per account on-device, before continuing to Feed. The top-level auth guard now permits this post-registration onboarding route. Expo client typecheck and `git diff --check` passed.
- 2026-12-11 — Added a post-registration profile photo step using the SDK 58 image picker, photo preview/cropping, app-document storage, and authenticated profile update. The photo step precedes interests; the main profile already renders the saved avatar. Client typecheck passed. Device permission and picker interaction still need a native-device run.

## Verification and open criteria

- Prisma schema validation: passed.
- Prisma client generation: passed.
- Initial migration SQL generated: passed; migration not applied.
- Nest server build: passed.
- Backend unit tests: passed (14); mocked-DB HTTP auth/profile check passed.
- Expo local dependency compatibility check, TypeScript, lint, and web export: passed; Expo check used bundled versions because external networking was unavailable.
- Production server dependency audit: 0 vulnerabilities; Expo dependency audit retains 8 moderate advisories after non-breaking fixes.
- Database-backed registration/login/profile persistence, migration application, simulator/device tests, and two-device acceptance: not yet run. The HTTP-level API journey uses mocked Prisma and is not a database integration check.
- See [MILESTONE_0_REPORT.md](../../MILESTONE_0_REPORT.md) for details. Do not mark this milestone complete until the remaining integration checks pass.

---

## Original milestone brief

# SNACHIT — MILESTONE 0: PROJECT RESTRUCTURING AND BACKEND FOUNDATION

## YOUR ROLE

Act as a senior full-stack engineer, React Native specialist, and backend architect.

You are working inside the existing Snachit project.

Snachit is a social gaming and experiences platform built with React Native and Expo.

The frontend application already exists and contains multiple designed screens, components, mock data, and navigation flows.

We are now transitioning from a frontend-only simulation toward a real application.

Development will happen incrementally, one milestone at a time.

Your assignment is to implement **MILESTONE 0: Project Restructuring, Backend Foundation, Database, and Authentication**.

Do not start implementing multiplayer games yet.

## 1. PRIMARY OBJECTIVE

Reorganize the existing repository into two main directories:

- `client/` — Existing React Native Expo application.
- `server/` — New NestJS backend.

Set up a PostgreSQL database using Prisma ORM.

Implement basic user authentication and profile retrieval.

Connect the existing Expo authentication screens to the new backend.

The result must allow two real test users to create accounts, sign in independently, and retrieve their own profiles from PostgreSQL.

All existing frontend screens must remain available.

---

# 2. CRITICAL PROJECT RULES

Follow these instructions carefully.

1. Do not create a new React Native application.
2. Move the existing Expo project into `client/`.
3. Preserve its current screens, assets, components, routes, styling, and dependencies.
4. Do not redesign existing screens.
5. Do not delete existing UI functionality.
6. Do not migrate to Next.js, React web, or another frontend framework.
7. Do not introduce a monorepo framework such as Nx or Turborepo unless it is already configured.
8. Do not implement Chess multiplayer yet.
9. Do not implement Barricade multiplayer yet.
10. Do not implement Socket.IO yet.
11. Do not implement Feed, Chat, Crowns, Circles, or Social Challenge backend modules.
12. Do not implement payment systems or streaming.
13. Do not deploy the application.
14. Do not commit credentials or secrets.
15. Make actual changes to the existing repository rather than providing instructions alone.

**Maintain the existing Expo application as the client. Build the backend separately.**

---

# 3. FIRST TASK: AUDIT THE EXISTING REPOSITORY

Before moving files or installing packages:

- Inspect the root directory.
- Identify the package manager.
- Identify the Expo SDK version.
- Identify the React Native version.
- Determine whether the project uses Expo Router or React Navigation.
- Inspect TypeScript configuration.
- Inspect Babel and Metro configuration.
- Inspect Expo app configuration.
- Inspect assets and native configuration.
- Inspect existing authentication screens.
- Inspect current mock-user and demo-mode systems.
- Identify environment variables and existing scripts.
- Check Git status and preserve uncommitted work.

Determine which files actually belong to the Expo application.

Do not blindly move the entire repository into `client/`.

Keep repository-level files such as `.git`, shared documentation, and root Git configuration at the repository root where appropriate.

If existing configuration relies on relative paths, update those paths after restructuring.

Use the existing package manager and preserve lockfile consistency.

---

# 4. RESTRUCTURE THE REPOSITORY

Organize the project as follows:

```text
snachit/
│
├── client/
│   ├── app/ or existing navigation structure
│   ├── components/
│   ├── assets/
│   ├── hooks/
│   ├── constants/
│   ├── services/
│   ├── package.json
│   ├── app.json or app.config.*
│   ├── tsconfig.json
│   └── existing Expo files
│
├── server/
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── prisma/
│   │   ├── common/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   ├── test/
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── docker-compose.yml
├── package.json
├── .gitignore
└── README.md
```

Adapt the structure to the actual project and installed dependency versions.

Preserve the current Expo folder conventions.

Do not introduce unnecessary abstraction.

## Root package scripts

Provide simple commands such as:

- `npm run client`
- `npm run server`
- `npm run dev`
- `npm run build:server`
- `npm run test:server`

Use the equivalent commands for the existing package manager if the repository does not use npm.

The `dev` command should start the Expo development server and NestJS development server together.

PostgreSQL can be started separately through Docker Compose.

Do not require developers to install global CLI packages unnecessarily.

---

# 5. CREATE THE NESTJS BACKEND

Inside `server/`, create a NestJS application using TypeScript.

Use the current stable NestJS version compatible with the chosen Node.js runtime.

Organize it as a modular monolith.

For this milestone, create only these modules:

```text
src/
├── auth/
├── users/
├── prisma/
├── common/
├── app.module.ts
└── main.ts
```

## Backend requirements

Implement:

- Environment configuration.
- Environment variable validation.
- Global request validation.
- Appropriate exception handling.
- Structured HTTP responses.
- Basic request logging.
- Configurable CORS where relevant.
- API version prefix.
- Health endpoint.
- Graceful shutdown.
- API documentation through Swagger/OpenAPI.

Use a consistent REST structure.

Example:

```text
GET    /api/v1/health
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/refresh
POST   /api/v1/auth/logout
GET    /api/v1/auth/me
GET    /api/v1/users/me
PATCH  /api/v1/users/me
GET    /api/v1/users/check-username
```

These paths are proposed conventions. Keep implementation consistent and document any adjustments.

The application should bind to a configurable host and port.

Do not expose database credentials to the mobile client.

---

# 6. POSTGRESQL DATABASE SETUP

Use PostgreSQL as the primary database.

Use Prisma ORM for database access and schema migrations.

Check the installed Node.js version and the current supported Prisma version before setup.

Follow the documentation for that specific Prisma major version; do not mix incompatible Prisma configuration patterns or generated-client conventions from older tutorials.

Use local PostgreSQL through Docker Compose.

Create a development-only PostgreSQL service with:

- Configurable database name.
- Configurable user.
- Configurable password.
- Persistent Docker volume.
- Health check.
- Local development port configuration.

Use environment variables rather than hardcoded credentials.

Do not expose the production database publicly.

Create `.env.example` with placeholders.

Never commit a populated `.env` file containing passwords or tokens.

## Initial Prisma models

Implement only the models necessary for identity and basic user profiles.

### User

Suggested fields:

- id — UUID.
- email — unique.
- username — unique.
- passwordHash.
- displayName.
- avatarUrl — optional.
- bio — optional.
- createdAt.
- updatedAt.
- status — active, suspended, or deactivated.

### Session / RefreshToken

Create a suitable model for server-managed refresh tokens or sessions.

Suggested fields:

- id.
- userId.
- tokenHash or session identifier.
- createdAt.
- expiresAt.
- revokedAt.
- optional device metadata.

Ensure tokens can be individually revoked.

Do not store raw refresh tokens in the database.

Use relational constraints and useful indexes.

Use case-insensitive normalization or equivalent database constraints for email and usernames so accounts cannot be duplicated through capitalization differences.

## Database migration

Create and run the initial migration.

Provide scripts for:

- Prisma client generation.
- Applying development migrations.
- Applying migrations in deployment environments.
- Inspecting the database using supported Prisma tools.

Do not use schema reset commands that delete existing data unless explicitly intended for disposable development databases.

---

# 7. AUTHENTICATION SYSTEM

Implement real backend authentication.

## Registration

The user provides:

- Username.
- Email.
- Password.
- Display name.

Validate all inputs.

Requirements:

- Valid email format.
- Unique email.
- Unique username.
- Reasonable username constraints.
- Strong password requirements.
- Clear validation errors.

Hash passwords using Argon2id or another established password-hashing algorithm.

Never store plaintext passwords.

Do not return password hashes in API responses.

After registration, return an appropriate success response and establish the intended authentication state.

Email verification is not required for this milestone because we are not implementing email delivery.

Do not pretend that an account has been email-verified.

## Login

Users can sign in with email and password.

Validate credentials server-side.

Return a short-lived access token and establish a securely managed refresh session.

Use generic error messages for invalid credentials.

Include basic rate limiting for authentication endpoints.

## Session management

Implement:

- Access-token validation.
- Protected routes.
- Refresh-token rotation.
- Refresh-token revocation.
- Logout.
- Session expiration handling.
- Invalid-token handling.
- Current-user retrieval.

Choose secure, supported JWT libraries compatible with the installed NestJS version.

Use configuration for signing keys.

Never hardcode secrets.

Do not use a static fallback secret in production configuration.

## Authorization

Implement an authentication guard that protects user-specific endpoints.

Users must only be able to modify their own profiles.

Do not trust user IDs supplied by the mobile client to determine ownership.

Derive authenticated identity from the validated session.

---

# 8. USER PROFILE MODULE

Implement a minimal Users module.

Supported actions:

1. Retrieve authenticated user's profile.
2. Update display name.
3. Update username, subject to uniqueness rules.
4. Update bio.
5. Update optional avatar URL field.
6. Check whether a username is available.

Do not implement actual image uploads yet.

Do not implement followers, friends, activity history, or game statistics yet.

Those features belong to later milestones.

The profile model should be extensible without prematurely creating tables for the entire Snachit product.

---

# 9. CONNECT THE EXISTING EXPO CLIENT

The frontend screens already exist.

Inspect the existing login, registration, profile, onboarding, and settings flows.

Reuse them.

Do not redesign them.

## Client API configuration

Create a centralized API client.

Use a configurable base URL.

For Expo, use the appropriate public environment variable convention, such as:

```text
EXPO_PUBLIC_API_URL=http://YOUR_DEV_MACHINE_IP:3000/api/v1
```

Never put secrets in `EXPO_PUBLIC_` variables.

Support development using:

- Android emulator.
- iOS simulator where available.
- Physical Android device.
- Physical iPhone through Expo Go or compatible development build.

Account for the fact that `localhost` on a physical device refers to that device, not the developer's computer.

Document the correct network configuration for each environment.

Do not hardcode a developer-specific private IP address.

## API layer

Create or reuse an API service responsible for:

- Making requests.
- Attaching access tokens.
- Handling authentication errors.
- Refreshing expired sessions.
- Preventing uncontrolled duplicate refresh requests.
- Handling network failures.
- Parsing validation errors.
- Providing typed request and response models.

Use the existing HTTP client if one is already installed.

Do not add unnecessary libraries.

## Token storage

Use secure platform storage for refresh tokens and other sensitive credentials.

Prefer Expo SecureStore or an existing equivalent secure-storage implementation.

Do not store sensitive tokens in AsyncStorage or unencrypted localStorage.

Keep access tokens in memory where practical.

Handle cold starts and session restoration.

## Registration integration

Connect the existing registration screen to:

`POST /api/v1/auth/register`

Show:

- Validation errors.
- Username/email conflicts.
- Loading state.
- Registration success.
- Network failure.
- Retry where appropriate.

## Login integration

Connect the existing login screen to:

`POST /api/v1/auth/login`

On successful login:

- Store the session securely.
- Update authenticated user state.
- Navigate into the existing app.
- Retrieve the current profile.

## Profile integration

Connect the existing My Profile screen to:

`GET /api/v1/users/me`

Connect permitted profile editing to:

`PATCH /api/v1/users/me`

The profile should display values returned by the backend.

## Logout

Connect the existing logout action to the backend session revocation endpoint.

Clear local authentication state and tokens.

Return the user to the existing authentication flow.

---

# 10. PRESERVE EXISTING FRONTEND SIMULATIONS

The project currently includes frontend-only demonstrations of:

- Feed.
- Games.
- Arena.
- Personal Snatches.
- Chat.
- Crowns.
- Tournaments.
- Live Matches.
- Social Challenges.
- Circles.

Do not remove these screens.

Do not implement their backend functionality yet.

Continue allowing them to use mock data.

However, separate real authentication state from demo state.

Avoid situations where changing the mock user silently changes the authenticated backend account.

If an existing Demo User Switcher is present, make it clearly development-only and prevent it from impersonating real authenticated users.

Do not accidentally allow mock state to overwrite real profile data.

Preserve the user experience and navigation while making authentication real.

---

# 11. REACT NATIVE NAVIGATION REQUIREMENTS

Preserve the existing navigation library.

Do not migrate Expo Router to React Navigation or vice versa without a concrete compatibility reason.

Implement route protection using the project's existing navigation approach.

Expected navigation behavior:

### Unauthenticated user

Welcome / Onboarding → Register or Login.

### Authenticated user

Existing application → Feed, Games, Arena, Chats, Profile.

### Expired access token

Attempt permitted session refresh.

### Invalid or revoked session

Clear authenticated state and return to Login.

### Loading application

Display a proper loading or splash state while authentication is being restored.

Avoid flickering between authenticated and unauthenticated routes.

Do not cause redirect loops.

---

# 12. SECURITY REQUIREMENTS

This milestone introduces real authentication, so implement the following carefully:

- Secure password hashing.
- Password validation.
- Access-token verification.
- Refresh-token rotation.
- Token revocation.
- Authentication rate limiting.
- Input validation.
- Unique account constraints.
- Protected user endpoints.
- Correct CORS configuration.
- No hardcoded secrets.
- No sensitive token logging.
- No plaintext password logging.
- Appropriate errors without leaking internal details.
- Clear development versus production configuration.

For production, encrypted transport is mandatory.

Development HTTP should be clearly limited to local testing environments.

Do not expose PostgreSQL directly to the Expo application.

All database access must occur through the NestJS server.

---

# 13. AUTOMATED TESTING

Add tests for the backend foundation.

Use the testing framework supported by the chosen NestJS configuration.

## Authentication tests

Test:

1. Successful registration.
2. Invalid email.
3. Duplicate email.
4. Duplicate username.
5. Weak password.
6. Successful login.
7. Incorrect password.
8. Unknown account.
9. Protected route without token.
10. Protected route with invalid token.
11. Protected route with valid token.
12. Expired access token.
13. Refresh session.
14. Refresh-token rotation.
15. Reuse of revoked refresh token.
16. Logout and session revocation.
17. Access to another user's protected resources.

## Profile tests

Test:

1. Retrieve own profile.
2. Update display name.
3. Update bio.
4. Update username.
5. Reject duplicate username.
6. Reject unauthenticated update.
7. Reject invalid profile fields.

## Database tests

Test:

- Migration completion.
- Unique constraints.
- User/session relationships.
- Password hash persistence.
- Refresh token revocation.
- Database failure handling.

Use an isolated test database where necessary.

Do not run destructive tests against an existing development or production database.

---

# 14. MANUAL END-TO-END ACCEPTANCE TEST

The final verification must demonstrate that two separate users can use the system.

## Test Scenario A — Two users

1. Start PostgreSQL.
2. Start NestJS.
3. Start Expo.
4. Open the app on Device A.
5. Register Maya with unique credentials.
6. Log in successfully.
7. Open Maya's profile.
8. Open the app on Device B.
9. Register Leo with different credentials.
10. Log in successfully.
11. Open Leo's profile.
12. Confirm that the two devices show the correct separate identities.
13. Refresh or restart the app on both devices.
14. Confirm valid sessions restore correctly.
15. Log out Maya.
16. Confirm Leo remains logged in.
17. Confirm Maya cannot access protected endpoints after logout using revoked credentials.

## Test Scenario B — Profile persistence

1. Sign in as Maya.
2. Change display name.
3. Save.
4. Restart the Expo app.
5. Sign in or restore session.
6. Confirm the updated display name comes from PostgreSQL.

## Test Scenario C — Network handling

1. Stop the backend.
2. Attempt a request from Expo.
3. Confirm a useful error is displayed.
4. Restart the backend.
5. Retry.
6. Confirm successful recovery.

## Test Scenario D — Session expiry

1. Sign in.
2. Simulate access-token expiration using a controlled test configuration.
3. Confirm refresh works.
4. Revoke the session.
5. Confirm the user must authenticate again.

Do not claim that device-level tests passed unless they were actually executed.

If physical devices are unavailable, run all accessible automated tests and clearly document the remaining manual tests.

---

# 15. DEVELOPMENT ENVIRONMENT

Provide a simple local development setup.

Expected workflow:

### Start PostgreSQL

```bash
docker compose up -d
```

### Start backend

```bash
cd server
npm run start:dev
```

### Start Expo

```bash
cd client
npx expo start
```

Use equivalent commands if the project's package manager differs.

Ensure the required environment variables are documented.

Keep server and client dependencies separate.

Configure `.gitignore` correctly for:

- node_modules.
- Build artifacts.
- Environment files.
- Expo-generated caches.
- Test coverage.
- Local logs.
- Generated sensitive configuration.

Do not ignore committed database migrations.

---

# 16. REQUIRED DOCUMENTATION

Create or update the root README.

Include:

1. Project overview.
2. Repository structure.
3. Required Node.js version.
4. Prerequisites.
5. PostgreSQL setup.
6. Backend configuration.
7. Prisma migration commands.
8. Expo configuration.
9. Android emulator networking.
10. Physical-device networking.
11. How to run client and server.
12. How to register test accounts.
13. API documentation location.
14. How to run tests.
15. Known limitations.
16. Next milestone.

Also create:

`MILESTONE_0_REPORT.md`

Include:

- Files moved.
- New backend files.
- Configuration changes.
- Database models.
- API endpoints.
- Authentication flow.
- Automated tests executed.
- Manual tests completed.
- Any remaining issues.

---

# 17. COMPLETION CRITERIA

Milestone 0 is complete only when:

- Existing Expo project has been moved into `client/`.
- Existing screens and navigation remain functional.
- NestJS runs from `server/`.
- PostgreSQL is configured.
- Prisma connects to PostgreSQL.
- Initial database migrations are created.
- Registration works.
- Login works.
- Logout works.
- Refresh-token management works.
- Authenticated profile retrieval works.
- Profile updates persist.
- Client communicates with the server.
- Authentication state is restored on app restart.
- Two independent test accounts can exist.
- Authorization checks pass.
- Applicable tests pass.
- Documentation is complete.
- No multiplayer or unrelated backend features have been added.

Do not mark a requirement complete unless it was implemented and verified.

---

# 18. OUT OF SCOPE — DO NOT IMPLEMENT YET

The next milestone will be **Real 1v1 Chess Multiplayer**.

Do not implement any of the following during Milestone 0:

- Chess game engine.
- Chess match invitations.
- Match rooms.
- Socket.IO gateways.
- Barricade game engine.
- Game moves.
- Match results.
- Real-time chat.
- Social Feed backend.
- Crown system.
- Tournament system.
- Live video streaming.
- Circle/group backend.
- Personal Snatch backend.
- Social Challenge backend.
- Notifications infrastructure.
- Payments.
- Redis or BullMQ unless a genuinely essential foundation requirement is identified.

Keep the codebase ready for future modules, but do not create placeholder implementations for all of them.

---

# 19. FINAL EXECUTION INSTRUCTIONS

Work directly in the existing repository.

Begin with a careful audit.

Reorganize the project into `client/` and `server/`.

Establish NestJS, PostgreSQL, Prisma, and secure authentication.

Integrate authentication into the existing Expo screens.

Preserve all existing frontend simulations.

Run tests, verify the build, and document the result.

Do not stop after producing a plan.

Do not redesign the app.

Do not implement future milestones prematurely.

When finished, provide a clear report of what was actually changed and tested.

**Your immediate goal is simple: two independently authenticated players can use the existing Snachit Expo application, and their accounts and profiles are persisted securely in PostgreSQL.**

Once this milestone passes acceptance testing, we will move to real 1v1 Chess multiplayer.
