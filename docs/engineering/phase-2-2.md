# Phase 2.2 — component modularization, first slice

Audit of 40 JSX/TSX files by byte size: LaserFlow 35,083; Crosshair 15,046; SupporterAccount 11,833; TicketPage 11,065; StorePage 11,041; MonthlyVote 9,001. Leave licensed rendering engines and pointer animation lifecycle unchanged. Extract four presentation modules from three large feature components: TicketOrderSummary, TicketFaq, StoreInformation, SupporterOverview. Keep original JSX elements and attribute order, no extra DOM wrapper (fragments only), original CSS imports and class names, existing state/refs/events in parent. Overview receives counts and tab callback; ticket summary receives existing quote and formatter. Update architecture inventory to 76 feature files. Existing unit, route, screenshot, browser and accessibility gates remain required. More complex checkout forms, dialog lifecycle, authentication preview and voting effects are deferred until separately reviewed. No backend, branch creation or merge.

## Ticket checkout modularization

All three CI workflows passed at 3b1def6. Extracted TicketSelection, TicketContactForm, TicketReview and TicketCompletion from TicketPage, preserving rendered elements, controls, aria attributes, existing CSS cascade/import order and step-dependent mounting. TicketPage retains state, quote, query hydration, focus management, contact validation, completion guard, wallet persistence and reset. Sample detail population remains in the parent via a callback. No new DOM wrappers. Feature inventory increases to 80 files, including 18 ticket files. Existing regression and checkout journey gates are required before certification.

## Store modularization

All three CI workflows passed at 44e3f7e. Extract StoreNavigation, StoreCatalogue, StoreProductDetails and StoreShoppingBag; keep the native dialog, refs, effects, trigger focus restoration, filtering, sorting, favorites, bag persistence and mutations in StorePage. ProductArt, CSS classes, DOM elements, text, accessibility attributes and event targets retained. Removal and continue-browsing callbacks preserve previous behavior. Inventory now 84 feature files (10 store files). Existing regression, browser journeys and accessibility checks remain release gates.

## Supporter account modularization

All three CI workflows passed at 2b20cf3. Extract SupporterLogin, SupporterNavigation, SupporterBlogEditor and SupporterSubmissions. Preserve the existing JSX markup and conditional mounting, CSS, sessionStorage demo flag, local ticket wallet count, parent-owned state, authentication validation, draft reset and image attachment validation. Mode selection, sample credentials and submission removal are parent callbacks with identical logic. No new DOM wrappers or storage keys. Feature inventory is now 88 files (13 account files). Existing CI gates remain required.
