# User flows and manual scenarios

The app exposes 25 manual journey scripts at Settings → Frontend Simulation → Demo scenarios. Starting a scenario opens its first relevant route. Review status is a tester annotation only, not an automated pass result. Use Demo Controls to switch users and simulate alternate local outcomes.

| # | Journey | Start route | Current coverage |
|---|---|---|---|
| 01 | First-time user: onboarding → account simulation → profile → Feed | `/(auth)/onboarding` | Partial; account setup steps are incomplete |
| 02 | Publish social content: compose → publish → interact → edit/delete | `/(main)/(tabs)/home` | Partial; creation works, shared post CRUD is incomplete |
| 03 | Follow and discover: search → profile → follow → Friends feed | `/search` | Partial; follow state is not shared |
| 04 | Create social challenge: configure → publish → invite → join → complete → share | `/create-social-challenge` | Partial; core challenge state exists, invite/privacy rules need work |
| 05 | Voting challenge: create → vote → close → outcome | `/social-challenges` | Partial; vote controls exist, eligibility and close rules need work |
| 06 | Repeat experience: completed challenge → repeat → publish new instance | `/social-challenges` | Partial; repeated details can be created, organizer permissions need work |
| 07 | Personal Snatch creation: create → edit → pause/reactivate | `/my-snatches` | Partial; management and requests exist, lifecycle is incomplete |
| 08 | Personal Snatch acceptance: Maya → Nina → accept → Maya → chat | `/incoming-requests` | Partial; two-perspective request path exists |
| 09 | Personal Snatch rejection: Maya → Nina → decline → Maya sees outcome | `/incoming-requests` | Partial; two-perspective request path exists |
| 10 | Casual game: select game → challenge → accept → ready → result | `/(main)/(tabs)/games` | Partial; challenge response and result screens exist |
| 11 | Rivalry: result → history → rematch | `/(main)/(tabs)/profile` | Partial; demo results update rivalry totals |
| 12 | Crown qualification: register → preliminary → bracket → challenger | `/crown-qualification` | Partial; qualification is not a complete 16-player simulation |
| 13 | Crown victory: final → Maya wins → holder and Feed update | `/crown-final` | Partial; holder update is shared |
| 14 | Crown defense: Leo wins → defense recorded | `/crown-final` | Partial; holder update is shared |
| 15 | Crown vacancy: missed defense → review → vacancy | `/demo-controls` | Partial; vacancy state can be simulated, review rules are absent |
| 16 | Watch live match: viewer → board focus → chat/reaction → result | `/arena-live-match` | Partial; simulated viewer is not linked to lifecycle state |
| 17 | Chat challenge: send → switch user → accept → play → result | `/(main)/(tabs)/chats` | Partial; local messages persist, full challenge-to-match path is incomplete |
| 18 | Circle creation: create → invite → inspect membership | `/my-circles` | Partial; creation and invitation work for demo users |
| 19 | Circle activity: create → join → complete → history → repeat | `/my-circles` | Partial; shared challenge records are used, membership rules are incomplete |
| 20 | Share experience: share → copy/native share → open destination | `/social-challenges` | Partial; local links are not publicly hosted |
| 21 | Notifications: event → open notification → destination | `/notifications` | Partial; strings and route matching are not normalized |
| 22 | Privacy: private challenge access checks | `/settings` | Not implemented |
| 23 | Blocking: block → verify restrictions → unblock | `/settings` | Not implemented |
| 24 | Moderation: report → admin review → action → user-facing result | `/admin-simulation` | Partial; mock queue does not update reported content |
| 25 | Persistence: act → refresh → verify → reset | `/demo-controls` | Partial; persisted state exists, broad cross-screen cases need verification |
