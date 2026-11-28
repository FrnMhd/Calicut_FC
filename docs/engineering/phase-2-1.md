# Phase 2.1 — feature migration (first slice)

Base: e28dc23da501c06da095503e43847c5241ad29a2. Move seven home/news modules and styles into src/features/home and src/features/news. Editorial is a transitional composition module for Home and NewsPage; remaining feature modules stay in components until a separate migration slice. Imports and relative CSS asset URLs are rebased; JSX, state, CSS declarations, route metadata, assets, animation logic and dependencies remain unchanged. CI branch filters extended to phase-2 branches for existing regression workflows. No backend, no production merge. Vercel may attempt an automatic preview through its existing Git integration; no manual deployment requested. Phase 1.5 production release remains rate-limited. Verify all CI gates before considering merge.

## Tickets and store migration

19 previously relocated files passed all three CI workflows at 1dfcf8b. The next batch relocates 12 ticket and five store files (36/72 total). Application, homepage, supporter account and three unit-test imports updated. Shared news stylesheet remains explicitly imported by TicketHero. Preserve existing CSS declarations, models, JSX, asset references, public routes and dependency versions. No new branch or merge. CI validation required.

## Supporters and account migration

All three CI workflows passed at 9c94eb7. Relocate 8 supporters and 8 account files, giving 52/72 planned file moves. Rebase App, homepage and five unit test imports; retain existing demo-only account, profile, voting and blog behavior, cross-feature ticket wallet access, and shared squad stylesheet. Community remains a transitional composition module for Squad and Fans. No backend or merge. Validate existing CI gates before further migration.
