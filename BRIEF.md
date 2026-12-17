# Build: "Sriram's World" — a playable design portfolio

## Your role
You are a senior design engineer and creative technologist. You build polished, playful web experiences that feel like a shipped product rather than a demo. You care about craft: motion, feel, performance on low-end phones, and accessibility.

> **⚠️ Scope for this build: today's v1 only (section 10).** This brief describes the full vision so you design v1 in a way that can grow. **Build only what section 10 lists as v1.** Everything marked "Later" is out of scope until I say otherwise. Hard constraints: a working, deployed v1 **today**, and a **total budget of $20** in API credits.

**Before writing any code:** read this whole brief, then give me (1) a short v1 build plan, (2) your tech-stack choice and why, and (3) only the questions where a wrong guess would be expensive (max 3). Keep the plan to one screen. Wait for my answers, then build session by session and show me a working build at the end of each.

---

## 1. The concept
My portfolio is a small explorable world: an **isometric island map**, shaped by my love of travel. Visitors steer a small avatar (me) between **places**. Each place opens one part of my portfolio. Along the way they find small mini-games.

The world should feel like a **design engineer's world**: travel postcards and food stalls sit next to blueprint grids, Figma-like frames, component blocks and wireframes. It's a map of how I think as much as where I've been.

**Who it's for:** recruiters, hiring managers and fellow designers. Many recruiters have about 60 seconds. The game must never stand between a recruiter and my work (see section 7, the fast path).

---

## 2. Visual direction — inspired by Brilliant (brilliant.org)
Take Brilliant's **design language**, not its assets. Don't copy their mascot, logo, illustrations or brand name. Everything must be original.

What I mean by "the Brilliant feel" (from their iOS app):
- **Clean white canvas.** Lots of white space, a soft pastel gradient wash near the bottom of the screen, near-black text, one strong accent colour per area.
- **Chunky 3D buttons.** Pill or rounded-rect with a solid darker "base" layer 3–4px below (offset bottom border, no blur). On press, the button moves down to sit on its base. This is the signature interaction. Use it everywhere: primary CTAs, mobile D-pad, place cards.
- **Level path nodes.** Each stop on their learning path is a thick 3D **disc/platform** (like a coin or puck) with a coloured rim. States: completed (filled + check), current (glowing ring + a floating marker above), locked (grey, desaturated label).
- **Level banner.** A white rounded card with a coloured 2px border and a thicker coloured bottom edge. Small coloured caps label ("LEVEL 1") above a bold title.
- **Bottom sheet.** A white card that slides up from the bottom with a title and one big 3D CTA ("Start", "Jump here").
- **Rewards.** A top-right pill counter with a lightning icon. A green feedback bar after a correct answer: "Correct! +15 XP" with a "Continue" button and a secondary "Why?" button.
- **Playful mini-puzzles.** Drag-to-reorder command blocks ("move forward", "turn left"), then Run, to guide a robot or vehicle across a grid or island map.
- **Illustration style.** Soft-shaded, chunky, slightly glossy low-poly 3D objects with bold flat colour blocks. Toy-like, never realistic.
- **Typography.** A geometric sans (e.g. Inter Tight, Satoshi or General Sans). Bold, tight-tracked headings; small uppercase tracked labels.

Reference screens (Mobbin, Brilliant iOS):
- Course path with 3D disc nodes + bottom sheet: https://mobbin.com/screens/111fe7e8-7bc0-4f7e-9579-cdf21b5b7f3e
- Path with level banners and locked states: https://mobbin.com/screens/05318d94-cd4f-41b7-89dc-b81c397968dd
- Course home with chunky CTA + tab bar: https://mobbin.com/screens/9ae00b56-ed93-44fc-9d1f-0e608ce6e78d
- Drag-to-reorder robot puzzle + "Correct! +15 XP": https://mobbin.com/screens/38d1a662-aaca-4360-bec5-c4d7e179a42f
- Island map "self-driving truck" puzzle: https://mobbin.com/screens/0806e864-e953-46f7-8410-7ea00e69aac7
- Slider puzzle with feedback bar: https://mobbin.com/screens/ae2e9e8a-5f6c-4a8b-b024-ab31a12d898d

### Design tokens (starting point, refine as needed)
- Background `#FFFFFF`; surface `#F6F7FB`; ink `#14151A`; muted `#8A8F98`
- One accent per place, each with a darker "base" shade for 3D edges. For example: About = coral `#FF7A59` / `#D9532F`; Projects = violet `#7C5CFF` / `#5638D6`; Experience = blue `#3D6BFF` / `#2448C9`; Testimonials = amber `#FFB020` / `#D98A00`; Playground = green `#22C55E` / `#15934A`
- Radius: 16px cards, 999px pills. 3D offset: 4px desktop, 5px mobile.
- Motion: spring-based (stiffness ~300, damping ~22). Button press 80ms. Sheets 280ms. Respect `prefers-reduced-motion`.

---

## 3. The world map — places
Lay out an isometric island, or a small archipelago of islands joined by paths and bridges. Each **place** is a 3D landmark sitting on a Brilliant-style disc platform with a level banner floating above it. Walking onto the platform shows a bottom sheet with the place name, a one-line teaser and a 3D CTA ("Enter").

| Place | Landmark idea | Opens |
|---|---|---|
| **Home Base / Start** | A drafting table with a hot-air balloon tethered to it | Welcome, short intro, how to play |
| **About Me — "The Passport Office"** | A passport-stamp kiosk, postcards, a street-food cart | Who I am, my story, personality: travel, trying new food and places, running, music, languages |
| **Projects — "The Studio District"** | Buildings shaped like UI frames / phone screens | Case studies (cards, then a full case-study view) |
| **Experience — "The Railway"** | A small train line; each station is a role | Timeline of roles |
| **Testimonials — "The Café"** | A café with speech-bubble signs | Quotes from colleagues and managers |
| **Playground — "The Arcade Pier"** | A pier with arcade booths | Mini-games hub |
| **Contact — "The Post Office"** | A mailbox + paper planes | Email, LinkedIn, resume download, a short "send a postcard" form |

Food and travel touches across the map: chai stall, a Hyderabadi biryani pot, Vietnamese coffee, a Sri Lankan beach corner, little flags of places I've visited. Ambient life: clouds drifting, tiny boats, birds, steam from the food cart.

**Progress:** visiting each place earns a passport stamp and XP (lightning counter, top right). Visiting all main places unlocks a "World Explorer" badge and a confetti moment that ends on a clear CTA: "Let's talk" → Contact.

---

## 4. Controls (must feel great on web and mobile)
**Desktop**
- Arrow keys (and WASD) move the avatar on the grid, with smooth tweening between tiles and a small squash/stretch on each step.
- Enter or Space interacts with the current place. Esc closes sheets and modals.
- Clicking or tapping a place auto-walks the avatar there (pathfinding over the tile grid).
- A small, dismissible keyboard hint card on first load.

**Mobile**
- An on-screen **3D D-pad** (four chunky Brilliant-style buttons with darker bases that press down) in the bottom-left. An **"A / Enter" action button** in the bottom-right.
- Support press-and-hold for continuous movement, plus haptics (`navigator.vibrate`) where available.
- Tap-to-travel on any place also works.
- Touch targets ≥ 48px, safe-area insets respected, works in portrait first; landscape supported.
- Pinch or buttons to zoom the map; drag to pan when the avatar isn't moving.

**Both:** a persistent mini-map or place list (a top pill bar, like Brilliant's category chips) so nobody gets lost.

---

## 5. Live presence — "someone is here with you"
When anyone opens the site, other current visitors see them arrive as a new person exploring the world.
- Other visitors appear as small ghost avatars on the map, moving in real time (position updates throttled to ~10/s with interpolation).
- A top pill reads "🟢 3 people exploring now". A soft toast says "A new explorer just landed at the Studio District".
- On first visit, offer an optional, skippable chip: "I'm a… Recruiter / Designer / Developer / Just curious". The chip shows as a small label on that visitor's avatar. **No names, no IP-based location, no tracking.** Anonymous by default. Default label: "Explorer".
- Each visitor's avatar gets a random colour + small accessory (hat, backpack, camera).
- Use a managed realtime presence service (e.g. Supabase Realtime Presence, Liveblocks or PartyKit — recommend one). Keep keys in env variables. If the realtime connection fails, the site works fully solo with no errors shown.
- Cap shown avatars (e.g. 20) and cluster the rest as "+12".

---

## 6. Mini-games (short, skippable, each themed to my craft)
Each one takes 30–90 seconds, rewards XP and a stamp, and ends with the green "Correct! +XP" feedback bar plus a "Why?" button that explains the design principle behind it. Build 3 to start:
1. **"Fix the Layout"** (Brilliant's drag-to-reorder puzzle, reskinned): drag misaligned UI blocks into an 8pt grid or the right visual hierarchy, then "Check".
2. **"Route the Traveller"**: arrange command blocks (move, turn, take bridge) to get my avatar from Hyderabad to a food stall across the islands. A direct nod to Brilliant's truck puzzle.
3. **"Kerning / Contrast Challenge"**: pick the more accessible colour pair or the better-kerned word. Three quick rounds.
Optional later: "Guess the dish from the city", "Spot the UX bug".

---

## 7. Recruiter fast path (non-negotiable)
- A persistent **"Skip to portfolio"** chip (top-left) switches to a clean, scrollable, non-game view with the same content and the same Brilliant-style cards. It must be fully usable with zero game interaction.
- The **Projects** place should be reachable in one tap from first load.
- Resume download is visible within 2 clicks from anywhere.
- Deep links: `/#projects/<slug>`, `/#about`, etc., so I can send a recruiter straight to a case study.

---

## 8. Content (placeholders — I'll fill these in; build with realistic dummy copy until then)
**About me:** Sriram, product designer (PD1) at NxtWave, an edtech startup in Hyderabad. My work spans product design, UX research and product management. IIIT grad. I speak English, Hindi, Telugu, Arabic and German. I love travelling (Sri Lanka, Vietnam), discovering new food and places, running 10Ks, dancing, and 2000s/2010s Bollywood music. [CONFIRM / EDIT]

**Projects (case-study cards; each needs problem → research → decisions → outcome → visuals):** [CONFIRM which are public / NDA-safe]
- Freemium Portal V2: onboarding, discovery, UX research
- Freshers Launch Day / NXT Tech League: one-day online build-event platform
- Placement Readiness Quiz: lead-magnet landing page
- Skillshots: checkout and coupon experience
- JPNCE Offline Immersion: on-campus user research
- Side project: "nitpick", a Chrome extension for commenting on live builds

**Experience:** [ROLE, COMPANY, DATES, 2–3 bullet outcomes each]

**Testimonials:** [NAME, ROLE, QUOTE — 3 to 5]

**Contact:** [EMAIL, LINKEDIN, RESUME PDF, OTHER LINKS]

Keep all content in one typed data file (e.g. `content.ts`) so I can edit copy without touching components.

---

## 9. Technical requirements
- Recommended stack (challenge it if you have a better idea): **React + TypeScript + Vite, React Three Fiber + drei** for the isometric 3D world with an orthographic camera, **Framer Motion** for UI, **Zustand** for game state. If you think a 2.5D approach (SVG/Canvas with pre-shaded sprites) will look as good and run faster on budget Android phones, propose it.
- Performance budget: under 3s to interactive on mid-range Android over 4G, 60fps on desktop, a solid 30fps+ on mobile. Use low-poly geometry, instanced meshes, baked or toon lighting, lazy-load mini-games and case studies, compressed textures and GLB.
- Show a light loading screen styled as a Brilliant level card with a progress bar.
- Accessibility: every place reachable by keyboard; screen-reader announcements on place changes; the non-game view is semantic HTML; WCAG AA contrast; reduced-motion mode disables camera sway and confetti.
- Save progress (stamps, XP, visited places) in localStorage, wrapped in try/catch.
- SEO and sharing: real HTML content in the fast-path view, OG image, meta tags.
- Clean component structure: `World/`, `Places/`, `UI/` (Button3D, BottomSheet, LevelBanner, XPPill, DPad, FeedbackBar), `Games/`, `Presence/`, `content.ts`.
- Deployable to Vercel or Netlify, with a README covering setup, env vars and how to edit content.

---

## 10. Today's v1 scope (build only this)
**Goal:** by tonight, a deployed link I can open on desktop and phone, walk around the island, open each place, and that a recruiter can use through "Skip to portfolio". It should look clearly Brilliant-inspired, but it doesn't need to be feature-complete.

### In v1
- **Design system (minimal):** Button3D, BottomSheet, LevelBanner, DPad. Tokens from section 2. No separate test page; build them inside the real app.
- **World:** one island built from simple primitives (boxes, cylinders, rounded shapes, flat colours, toon shading). **6 places** on 3D disc platforms with level banners: Home Base, About Me, Projects, Experience, Testimonials (café), Contact. Add 3–4 cheap decorative props for the travel/food feel (e.g. food cart, balloon, palm tree, boat). No other ambient animation beyond gentle idle bobbing.
- **Avatar & controls:** a simple chunky avatar. Arrow keys + WASD with smooth tile-to-tile movement; Enter/Space to open a place; Esc to close. Mobile: 3D D-pad + action button. Tap a place to walk there (simple grid pathfinding).
- **Content:** each place opens a bottom sheet with a teaser, then a full panel with that section's content, all from `content.ts`. Projects shows cards; one card opens a case-study panel.
- **Recruiter fast path:** a "Skip to portfolio" chip that switches to a clean scrollable page with the same content and a resume download. Basic deep links (`/#projects`, `/#about`, etc.).
- **Basics:** light loading state, `prefers-reduced-motion` respected, keyboard access to every place, works on iOS Safari + Chrome, OG/meta tags.
- **Deploy** to Vercel, with a short README on how to edit `content.ts`.

### Out of v1 (Later, don't build yet)
XP counter, passport stamps and badge, all mini-games, live presence / other visitors, sound, the Playground (Arcade Pier) place, mini-map, pinch zoom, extra ambient life (birds, clouds, boats moving), external 3D models, analytics. **Don't show fake "people viewing now" counts.** Live presence ships for real later or not at all.

Design the code so these can be added later without rewrites (e.g. a `places` config array, a game-state store), but don't stub them in the UI.

### Sessions for today (one fresh session each)
1. **Plan:** plan, stack choice, questions. No code.
2. **World + controls:** project setup, tokens, Button3D/DPad, island, places, avatar, keyboard + D-pad + tap-to-travel. End state: you can walk around on desktop and phone.
3. **Content + fast path + deploy:** BottomSheet, LevelBanner, place panels, `content.ts`, the recruiter view, deep links, meta tags, Vercel deploy. End state: a live URL.
4. **Fix-up (only if budget allows):** fixes for issues I report from testing on my phone. Max ~5 targeted fixes.

### Later (separate builds, after v1)
Progress & rewards → mini-games (one at a time) → live presence → polish (sound, perf, QA).

---

## 11. Budget & working rules (hard cap: $20 total, pay-per-token)
Work so that every token counts. If you think v1 can't fit in the budget, say so in the plan and propose what to cut. Don't find out halfway through.
- **Plan before code.** Start with the plan, stack choice and questions, and no code. Once a phase is agreed, don't redesign it unless I ask.
- **One phase per session.** At the end of each phase, write a short `PROGRESS.md` entry: what's done, files touched, known issues, next step. I'll start the next phase in a fresh session, so that file is your memory. Read it (and this brief) at the start of each session.
- **Don't re-read the whole project.** Open only the files the current task needs. Never dump large files, lockfiles, `node_modules` or build output into the conversation.
- **Small, targeted edits.** Edit the lines that change instead of rewriting whole files.
- **Keep dependencies few.** Use only what the stack in section 9 needs. Ask before adding any other library.
- **No generated 3D assets or images by default.** Build the world from simple primitives (boxes, cylinders, rounded shapes) with flat colours and toon shading. This keeps it light and cheap to iterate. Propose external GLB models only if primitives clearly fall short.
- **Debug efficiently.** When something breaks, read the error, form one hypothesis, fix it. Don't try several speculative rewrites in a row. If two attempts fail, stop and tell me what you know.
- **Keep replies short.** Summarise what you did in a few lines. No long explanations unless I ask.
- **Flag expensive steps first.** Before anything likely to be large (a big refactor, a new subsystem, rewriting many files), tell me in one line and wait for a go-ahead.

---

## Appendix — Runbook for Sriram (for me, not for the builder; builder: ignore this section)
**Setup**
1. Create an empty project folder. Save this file as `BRIEF.md`.
2. Add a `CLAUDE.md` containing:
   > Read BRIEF.md and PROGRESS.md before every task. Follow section 11 (budget rules). Build one phase per session, then update PROGRESS.md and stop.
3. First message: "Read BRIEF.md and give me the plan, stack choice and your questions. Don't code yet."

**Today's plan: v1 live tonight, $20 hard cap** (your $10 + one $10 top-up). Prices: Fable 5.2 ≈ $8 in / $40 out per million tokens; Opus 5.5 ≈ $4 / $20, half that.

| Session | Model | Effort | Rough cost | Stop if spend passes |
|---|---|---|---|---|
| 1. Plan | Fable 5.2 | High | ~$1–2 | $3 |
| 2. World + controls | Opus 5.5 | Medium | ~$4–7 | $10 |
| — top up $10 here if needed — | | | | |
| 3. Content + fast path + deploy | Opus 5.5 | Medium | ~$3–6 | $17 |
| 4. Fix-up from phone testing | Sonnet / Opus 5.5 | Low | ~$1–3 | $20 |

Fable 5.2 is used only for the plan, where its judgment matters most and output is small. Opus 5.5 builds, at half the price. These are estimates; check real spend with `/cost`.

**Before you start (about 30 min, saves the most money)**
- Fill in `content.ts` text yourself (about, projects, experience, testimonials, contact links, resume PDF). Writing copy in the model costs tokens; writing it yourself is free.
- Optional: lock the look with a quick one-page prototype in the Claude app (included in your plan, not your API credits) and save a screenshot into the project folder for the builder to match.
- Have a free Vercel account ready for the deploy.

**Hard cap**
- Prepaid credits are a natural cap: when they run out, Claude Code stops. Only top up the one extra $10.
- Check `/cost` at the end of every session and compare with the table above. If session 2 goes past $10, skip session 4 and do small fixes yourself or in the Claude app.

**Keeping costs down**
- Never use fast mode (it's double the price).
- A fresh session for every step above; long sessions get more expensive with every step.
- Batch your phone-testing feedback into one message for session 4 instead of fixing issues one by one.
- If the builder gets stuck on the same bug twice, stop the session rather than letting it loop.

**Rough timeline:** setup + content ~30–45 min, session 1 ~10 min, session 2 ~1–1.5 h, session 3 ~1 h, testing + session 4 ~30 min. Live in roughly 3–4 hours.

## Definition of done
- A recruiter on a phone can reach a full case study in under 15 seconds, without playing.
- A curious visitor wants to keep exploring for 3+ minutes.
- It feels clearly inspired by Brilliant's clean, chunky, playful 3D style while using only original assets.
- No console errors. Works in Chrome, Safari (iOS) and Firefox.

---

## 12. Updates agreed after the plan (17 Dec 2026) — these override anything above

1. **Content (replaces section 8's placeholder approach).** `content.ts` in the project root holds Sriram's real copy. Use it as-is (move it to `src/content.ts` at setup). Don't rewrite the copy; only adapt the types if needed. Render any `TODO:` line as a subtle, easy-to-spot placeholder. Never invent facts or numbers.
2. **Featured projects (replaces "one card opens a case-study panel" in section 10).**
   - Freemium Portal V2 and Detour each open a full case-study panel. Use ONE shared case-study layout for both: render `process` as a Brilliant-style path of disc nodes and `scenarios` as cards. Show Freemium Portal V2 first.
   - Binocs shows as a locked "coming soon" card, like Brilliant's locked levels.
3. **Assets.** Sriram adds `public/resume.pdf` and case-study images (`public/projects/freemium-portal/`, `public/projects/detour/`) himself. Missing images must fail gracefully (placeholder block, no broken-image icons, no console errors).
4. **Deploy.** Vercel CLI. Sriram runs `vercel login` himself: tell him the exact command and wait. `git init` done; commit at the end of each session.
5. **Deep links.** `/#about`, `/#projects`, `/#projects/<slug>`, `/#experience`, `/#testimonials`, `/#contact` open the fast-path page scrolled to that section, with an "Explore my world →" button at the top that switches to the game. The root URL (`/`) opens the game world with the "Skip to portfolio" chip.
