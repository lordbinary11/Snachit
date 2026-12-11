# Snachit 2.0 product scope

## Product model

Snachit is a social platform for creating shared experiences. People connect through posts and messages, create owner-controlled Personal Snatches, join social challenges, play Chess and Barricade, compete for Crowns, organize Circles, and share outcomes.

The main navigation remains Feed, Games, Arena, Chats, and Profile. Search, Notifications, Create, Settings, My Activity, and simulation tools are secondary routes.

## Existing frontend architecture

- React Native with Expo SDK 58 and Expo Router.
- Screen components live under `src/components`; routes live under `src/app`.
- A shared `DemoProvider` stores mock state and persists it with AsyncStorage for native and web builds.
- Theme, responsive dimensions, and font helpers remain the shared visual foundation.
- Demo users are Maya Chen, Nina Brooks, and Leo Martins. The user switcher changes the local perspective; it is not authentication.
- Match cameras, gameplay, notifications, and moderation are demonstrations only.

## Implemented simulation areas

The current codebase contains interactive slices of authentication, Feed composition, Social Challenges, Personal Snatches, casual game invitations, Arena and Crown outcomes, live match screens, chat, Circles, profile, search, notifications, settings, and local persistence. Demo controls can switch perspective, seed and advance activities, record rivalry outcomes, change crown/live states, and reset local data. A manual scenario checklist and use-case inventory are available from Settings.

These are partial flows. Likes, comments, repost toggles, and saved-post toggles now use shared persisted local state. The coverage inventory records remaining work. Post edit/delete and hide/report are incomplete; privacy/blocking and report enforcement are incomplete; the admin queue is a disconnected UI simulation; tournament qualification and match progression are not fully modeled; several game and Circle states are not shared across all destinations; onboarding and account setup are not fully simulated.

## Non-goals

This app does not implement authentication services, a database, APIs, multiplayer networking, WebRTC, real camera/microphone access, push notifications, external social APIs, payments, or server-side moderation. No backend integration is included.
