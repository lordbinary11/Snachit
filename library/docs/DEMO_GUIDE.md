# Demo guide

## Run the app

Install dependencies with `npm install`, then start Expo with `npx expo start`. For browser preview use `npx expo start --web`.

## Switch demo perspective

Open Profile → Prototype perspective, or Settings → Demo Controls. Switch between Maya, Nina, and Leo. This changes the active local actor; it does not sign in to an account.

## Simulation controls

Settings → Demo Controls provides controls to:

- Seed a sample post and challenge.
- Advance an open/upcoming challenge to active, then an active challenge to completed.
- Record a Maya/Leo win or draw in the rivalry summary.
- Simulate Maya winning the crown final, Leo defending, or the crown becoming vacant.
- Cycle the live match state through scheduled, live, and ended.
- Add a simulated incoming message for the current demo user.
- Accept or decline the pending game invitation as a tester.
- Inspect counts and reset the local demo state.

All actions stay on-device. State is stored in AsyncStorage under `snachit.demo-state`; malformed stored data falls back to seed state, and Reset Demo removes the stored value.

## Manual journey review

Open Settings → Demo Scenarios. Each card lists steps and a starting route. “Mark reviewed” and “Record issue” are tester notes for the current screen session; they are not automated assertions. Open Settings → Demo Controls to switch actors or trigger alternate outcomes. Open Test Coverage to search the 314 use-case IDs and inspect current status.

## Current limits

Several scenarios are only partially connected. Review [TEST_COVERAGE.md](TEST_COVERAGE.md) before presenting any flow as complete. The admin queue is sample UI only. There is no backend, real authentication, push delivery, streaming, device camera access, or multiplayer engine.
