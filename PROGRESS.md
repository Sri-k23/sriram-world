# PROGRESS

## Session 1 — Plan (17 Dec 2026) ✅
**Done:** plan and stack agreed; brief updated (see BRIEF.md section 12, which overrides earlier sections); `content.ts` added at project root; git initialised. No app code yet.

**Stack (final):** React + TypeScript + Vite, React Three Fiber + drei, Zustand. **No Framer Motion in v1** (CSS transitions for buttons/sheets; avatar tweening in the render loop).

**Design decisions:**
- One island on a tile grid, laid out tall for portrait. Fixed orthographic camera that fits the whole island: no follow, pan or zoom.
- `places` config array (id, tile, accent/base colours, landmark, content key) + Zustand store (avatar tile, active place, mode: world | portfolio, open panel).
- 6 places on disc platforms (Home Base, About, Projects, Experience, Testimonials, Contact) built from primitives with toon materials; 4 props (food cart, balloon, palm, boat). No shadows, no post-processing.
- Movement: arrows/WASD, D-pad with press-and-hold, tap-to-travel via BFS.
- LevelBanner and BottomSheet are HTML overlays, not 3D.
- The 3D canvas is lazy-loaded so the fast-path page is interactive without it.
- Routing by hash only: `/` = world; any `/#section` = fast-path page scrolled there (BRIEF section 12.5).
- Known limitation: fast-path content is client-rendered (static OG/meta only; prerender is Later).

**Files:** BRIEF.md, CLAUDE.md, PROGRESS.md, content.ts, .gitignore.

**Known issues / waiting on Sriram:** `public/resume.pdf` and case-study images not added yet; several `TODO:` lines remain in content.ts (rendered as placeholders).

**Next — Session 2 (World + controls):** Vite scaffold, move `content.ts` to `src/`, tokens as CSS variables, Button3D, DPad, island, places, props, avatar, keyboard + D-pad + tap-to-travel. End state: walkable on desktop and phone. Don't build panels/content UI yet (session 3).

## Session 2 — World + controls (17 Dec 2026) ✅
**Done:** Vite + React + TS scaffold; `content.ts` moved to `src/`; tokens as CSS variables (`src/styles.css`); Button3D, DPad (press-and-hold, haptics, A button tinted by the current place), dismissible desktop key hint; light loading card; 7×11 island (instanced toon tiles + soil + water disc); 6 places on 3D discs with primitive landmarks on the tile behind each disc (blocked); props: palm ×2, food cart, bobbing boat, balloon at Home Base; chunky avatar with hop + squash/stretch tweening; arrows/WASD, tap/click any tile or place to walk there (BFS); Enter/Space → `interact()`, Esc → `close()`; aria-live announcement on arriving at a place. Fixed ortho camera fits the island and leaves room for the D-pad on touch. Verified in the browser pane on desktop and 375×812 mobile; no console errors; `npm run build` passes.

**Files:** package.json, tsconfig.json, vite.config.ts, index.html, .claude/launch.json, src/{main.tsx, App.tsx, styles.css, store.ts, places.ts, useKeyboard.ts, content.ts}, src/World/{World, Island, Avatar, Props}.tsx, src/World/{grid, toon}.ts, src/Places/{Place, Landmarks}.tsx, src/UI/{Button3D, DPad, KeyHint}.tsx.

**How it fits together:** `places.ts` = config (tile = disc, landmark at row − 1). `World/grid.ts` = map strings, blocked tiles, BFS. `store.ts` = Zustand (`tile`, `activePlace`, `openPanel`, `mode`) plus a mutable `motion` object read every frame (`press`/`release`/`travelTo`). `openPanel` is set on Enter/A but nothing renders it yet.

**Known issues:** the 3D chunk is ~930 KB raw / 245 KB gzip (three + R3F + drei; lazy-loaded, so the shell is fast). The temporary `.status` pill in App.tsx is a placeholder for LevelBanner + BottomSheet. Press-and-hold was tested by code path, not on a real phone. TS is v7 and Vite v8 (latest at install).

**Next — Session 3:** BottomSheet + LevelBanner (replace `.status` pill), place panels driven by `openPanel`, projects cards + shared case-study layout, recruiter fast-path page + "Skip to portfolio" chip, hash deep links, meta/OG tags, README, Vercel deploy.

**Note for later sessions (from Sriram):** UI skills from https://www.ui-skills.com/ may be used. Good fits for polish (session 4 / Later): `improve-animations` (emilkowalski, read-only audit) and `better-ui` (jakubkrehel). The local `make-interfaces-feel-better` skill already covers similar ground. Skip the liquid-glass/refraction WebGL skills and `3d-high-poly-models` (perf budget, primitives-only rule). `3d-falling-leaves` and `3d-four-seasons` are ambient life, which is "Later" scope.

**Session 2 add-on:** Sriram's backdrops (made in ChatGPT) added as `public/bg/desktop.webp` and `public/bg/mobile.webp` (portrait screens) and used as the `.world` CSS background. The 3D water disc was removed; the island sits on the backdrop sea. Skills `improve-animations` and `better-ui` are now installed.

## Session 3 — Content + fast path + deploy (17 Dec 2026) ✅
**Live:** https://sriram-world.vercel.app (Vercel project `sriram-world`, deployed under the CLI's default scope `presales-academy`).

**Done:** LevelBanner + BottomSheet replace the `.status` pill (desktop: banner on top, sheet with an "Enter" CTA; touch: compact sheet above the D-pad saying "Tap A to enter"). Full place panels driven by `openPanel` (scrim + dialog, Esc/✕/scrim click close; Esc inside a case study goes back to the cards). Shared `Sections.tsx` renders all content from `content.ts` for both the world panels and the fast-path page; `TODO:` lines show as yellow dashed placeholders. Projects: Freemium Portal V2 first, Detour second, Binocs as a locked "Coming soon" card. One shared case-study layout (who/what/why, process as a zigzag disc path, scenario cards, gallery, learnings). Fast-path page (`Portfolio.tsx`) with sticky nav ("Explore my world →" + section chips), hero + resume button. "Skip to portfolio" chip top-left in the world. Hash routing per BRIEF 12.5 (`store.ts` `route`; keyboard ignores movement outside the world and while a panel is open). Missing images/resume: a Vite virtual module (`virtual:assets`, in `vite.config.ts`) lists files in `public/projects/` and `public/resume.pdf` at build time, so missing files render placeholders or "Resume coming soon" with no 404s. Meta/OG/Twitter tags with absolute URLs (`index.html`), noscript fallback, README.

**Files:** vite.config.ts, index.html, README.md, src/{App.tsx, store.ts, useKeyboard.ts, styles.css, assets.ts, virtual.d.ts, Sections.tsx, PlaceUI.tsx, Portfolio.tsx}, src/UI/{LevelBanner, BottomSheet, SafeImg}.tsx.

**Known issues:** OG image is the `.webp` backdrop (some platforms, e.g. LinkedIn, may not preview webp; a 1200×630 PNG at `public/og.png` would be safer). After adding resume/images, restart dev or redeploy (manifest is built at build time). Touch sheet slightly overlaps the front edge of the Home Base disc on 375×812. Fast-path content is client-rendered. Real-phone testing not done yet.

**Redeploy:** `npx vercel --prod` (already linked; `.vercel/` and `.env.local` are git-ignored).

**Next — Session 4 (fix-up):** Sriram tests on his phone and sends a batch of issues; max ~5 targeted fixes.

## Session 4 — Polish fix-up (17 Dec 2026) ✅ live
**Done:** Ran the `improve-animations` and `better-ui` audits, scoped to UI motion and surfaces. Applied 5 fixes: (1) touch camera now reserves 290px at the bottom (was 200), so the compact sheet no longer covers the Home Base disc on 375×812; (2) `.pcard` press now uses `margin-top` compensation instead of `translateY`, so siblings no longer jump by 3px, and the border transition is gone (it snaps like a press); (3) the locked Binocs card no longer presses; (4) `prefers-reduced-motion` now also stops the `.skip` chip from moving; (5) the panel ✕ is now an SVG with `currentColor` and a 2.5px round stroke, centred in the button. Build passes. Checked at 375×812 and on desktop in the browser pane with no console errors.

**Files:** src/styles.css, src/PlaceUI.tsx, src/World/World.tsx.

**Known issues:** The audits found that the sheet and panel have no exit animation; this was left as is because they unmount instantly, and adding one needs a small unmount-delay hook. D-pad ▲◀▶▼ glyphs are fine. OG PNG is still pending. No real-phone test yet.

**Next:** Sriram tests on his phone, and sends the next batch of issues.

## Session 5 — City redesign from Sriram's feedback (17 Dec 2026) ✅ live
**Feedback:** opener "welcome to a design engineer's world" → 3D walk-through of a mini city with a map; a loader first; every shop custom; **no "Skip to portfolio" — the world is the portfolio**; playful like Brilliant with "aha" moments (refs: peopleofbengaluru.com, nexroom.framer.website).

**Done:**
- Flow: loader (`Building the city · NN%`) → opener over a slowly orbiting city (`Intro.tsx`) → "Enter the world" swoops the camera down to a follow shot behind the avatar (`World/World.tsx` `CameraRig`, perspective camera, fog, sea plane).
- City: 15×13 island with streets (3 avenues, 3 cross streets, lane dashes), 20 pastel houses, 17 trees, 2 palms, food cart, boat (`World/grid.ts` decor config, `World/Props.tsx`, `World/Island.tsx`).
- Shops: each place except Home Base is a 3-tile shop (awning, windows, door, canvas-texture sign with the section name) with its landmark scaled up on the roof and animated (train shuttles, post box sways, café bubble wobbles, phones pulse) (`Places/Place.tsx`). Discs sit on the street in front. Unvisited places show a floating marker.
- HUD (`Hud.tsx`): XP pill (⚡), Map chip (`M` key) → SVG city map + place list with "Walk there →" (BFS) and stamp ticks; green "Stamp collected +20 XP" toast on first open of each place; 5 hidden sparks (yellow gems) → green "Aha!" card with a `profile.personality` line (+10 XP); all 6 stamps → World Explorer badge with confetti and a "Let's talk" CTA. Progress saved in localStorage (`sw.progress`).
- Removed: Skip chip, `Portfolio.tsx` fast-path page, `route`/`goPortfolio`/`goWorld`. Deep links now open the **world** with that panel open (`/#about`, `/#projects/detour`…); the hash follows the open panel, so any panel is shareable.
- `prefers-reduced-motion`: no orbit/swoop (camera cuts), no bobbing, no confetti or UI pops.

**Files:** src/{App, Intro, Hud, store, places, useKeyboard, PlaceUI, Sections, styles.css}, src/World/{World, Island, Props, Avatar, grid}, src/Places/Place.tsx, src/UI/KeyHint.tsx, index.html; deleted src/Portfolio.tsx.

**Known issues:** BRIEF section 7 (recruiter fast path) is superseded by Sriram's feedback; deep links + the map are the quick route now. Fast-path SEO content is gone (meta tags remain). 3D chunk still ~247 KB gzip. Not yet tested on a real phone. Deployed with `npx vercel --prod`.

## Session 6 — Art slots, passport loader, exciting panels (17 Dec 2026) ✅ local, not deployed
**Done:**
- `ASSETS.md`: ChatGPT prompts + exact file paths for all art (avatar 6-angle turnaround + wave, 6 place illustrations, 6 passport stamps, 5 Aha icons, 3 icons, og.png). The asset manifest (`vite.config.ts`) now also scans `public/art/` and `public/og.png`; `UI/Art.tsx` renders a PNG only if it exists, else a fallback, so art can land a few files at a time.
- Loader (`Intro.tsx`): passport card on a blueprint grid, avatar turntable (cycles `art/avatar/0–5.png`; CSS spinning globe until then), rotating witty status lines, 6 stamps slam into slots as it counts, gradient bar, "Ready. Let's go!" then fades into the opener. Minimum 2.4s (0.6s with reduced motion). `store.ready()` now only flags `worldReady`; `start()` does the opener/deep-link hand-off.
- Panels (`PlaceUI.tsx` `PlacePanel`): coloured hero band per place (grid pattern, big title, teaser, place illustration slot), stamp slams onto the header on first visit with a "+20 XP" float; body content rises in with a stagger. The toast is hidden while a panel is open.
- Per-place flair (`Sections.tsx`): Home: passport strip with your 6 stamp slots. About: "Hello" cycling through 5 languages (`profile.greetings` added to content.ts), personality as tiles with icon slots. Projects: lift/tilt cards, cover image when present, locked card wiggles. Experience: railway track with station stops and ticket cards. Testimonials: speech bubbles. Contact: postcard with stamp, postmark and tap-to-copy email.
- `UI/Stamp.tsx`: stamp PNG or a CSS rubber-stamp fallback.

**Next:** Sriram makes the art from ASSETS.md and drops it into `public/`; then `npx vercel --prod`.

## Session 6b — Game pixel headings + GitHub (17 Dec 2026) ✅ local + GitHub, not deployed
Key headings (opener, loader title, panel hero titles, World Explorer badge) use `UI/PixelText.tsx`: real text in **Silkscreen 700** (Google Fonts) styled like an arcade title: yellow fill, 8 hard text-shadows for a stepped dark outline, plus a 3D bottom edge (`.pixel` in styles.css; `--o` thickness, `--line-c` outline, `--depth-c` edge). Parts can carry their own fill + outline (`{ t, c, o }`). Panel titles are white with the place's dark accent outline. (Replaced an earlier canvas-drawn pixel serif that wasn't readable.) Loader minimum is now 5.2s.

**GitHub:** https://github.com/Sri-k23/sriram-world (public, `origin`, branch `main`). Repo-local git identity: Sriram Kanakam / GitHub noreply email. Push with `git push`. Deploy to Vercel after Sriram adds the art.

## Session 7 — Centred hero, avatar builder, tour, Arcade (17 Dec 2026) ✅ local + GitHub, not deployed
**Done:**
- Hero (`Intro.tsx` `Opener`): centred, no name, smaller pixel headline over a white radial glow; the "walk the city" hint line is gone (the tour covers it). Loader caps now just "Passport".
- Avatar builder (`AvatarPicker.tsx`): after "Enter the world", first-time visitors pick skin (5), hair (5 styles × 4 colours), outfit (6) and an extra (backpack/cap/camera/headphones), or "Surprise me". Camera swoops to a close-up and the avatar spins (`World.tsx` builder shot, `Avatar.tsx` turntable). Saved in localStorage (`look`); "Change my avatar" in the map. Preset skin cards appear automatically when `public/art/skins/N.png` exist (`PRESETS` in store.ts).
- Product tour (`Tour.tsx`): offered once after the builder ("Take the tour" / "Skip, I'll explore"), 6 steps, skippable at every step, highlights the D-pad/A button/Map/XP pill, replayable from the map. `tourSeen` saved.
- Arcade Pier (new 7th place, `places.ts` `arcade` at [13,9], arcade-cabinet landmark): tic-tac-toe vs a light AI and Snakes & Ladders vs the computer (`src/Games/`). First win of each = +15 XP, Brilliant-style result bar with "Why?". The badge now needs 7 stamps.
- Removed the desktop key-hint card.
- ASSETS.md sections 7–9: 8 explorer skin cards, 7 seamless textures, sky. Textures and sky are NOT wired yet (wire when files land). Realistic 3D models would need CC0 GLB packs (Kenney/Quaternius): needs Sriram's OK.

## Session 7b: Real 3D models (Kenney CC0), 17 Dec 2026 ✅ local + GitHub, not deployed
- `public/models` holds 4.2 MB of Kenney CC0 models, only the ones used; the licence is in `public/models/LICENSE-kenney.txt`. The Kenney zips stay in Sriram's Downloads.
  - people/: 13 Mini Characters (about 240 KB each, only the chosen one loads)
  - houses/: 8 suburban houses plus 4 palette textures, rotated for roof variety
  - nature/: trees, palm, bush, flowers
- `src/World/Models.tsx`: a `Model` component that clones a cached glTF and takes an optional `skin` palette swap. Everything is preloaded when the World chunk loads, and Decor sits in Suspense so the city never waits on it.
- Avatar (`src/World/Avatar.tsx`) uses the chosen character's walk, idle and wave ("emote-yes") animations. The squash-and-stretch hop is gone.
- The builder is now a game-style character select: ◀ ▶ or the arrow keys, 13 explorers, and "Surprise me". `Look` is just `{ char }`. Older saved looks reset, so those visitors pick a character again.
- Still primitives: shopfronts, rooftop landmarks, food cart, boat, discs. These stay because they carry the brand colours and signs.
- Ideas for later: the commercial pack (in Downloads) for a skyline, and swapping the shop bodies for commercial buildings if wanted.

## Session 7c: Walking tour, 17 Dec 2026 ✅ local + GitHub, not deployed
- `Tour.tsx` has 8 steps: controls, then a walk to each shop (About → Experience → Contact → Café → Arcade → Projects), then map/stamps/sparks.
  - Each place step calls `travelTo`. The caps read "Walking there…" until the explorer arrives, and the card takes that shop's accent colour.
- A progress bar sits at the top left (`.tour-progress`) in place of the "Tour · n of N" text and the dots.
- During the tour the camera aims lower (`touring` in `World.tsx`), so the explorer stays above the card. Sparks stay hidden during the tour.

## Session 7d: 3D die + snake art slots, 17 Dec 2026 ✅ local + GitHub, not deployed
- `src/Games/Die3D.tsx` is a CSS 3D cube with pips: it tumbles (extra spins plus a hop and a shadow) and lands on the rolled face. The roll waits 900ms for it, and reduced motion skips the tumble.
- Snakes & Ladders uses `public/art/snakes/snake-1..3.png` once they exist (ASSETS.md section 10, prompts ready). Each sprite stands on its head square, is rotated toward the tail and scaled to the snake's length; 3 files cover 6 snakes, mirrored for 4–6. The pink SVG curves are the fallback.
  - Placement was verified with temporary test images, now removed.
- New art needs a dev-server restart (or a build) for the asset manifest to see it.

## Session 7e: Geist Pixel, Enter-key flow, die on the board, 17 Dec 2026 ✅ local + GitHub, not deployed
- Headings use **Geist Pixel Circle** (Vercel, OFL), loaded from jsDelivr (`geist@1.10.0`) and preloaded in index.html. Silkscreen is removed.
  - Mixed case, ink colour, soft 2–3px drop. The stepped outline is gone because it would fill in the dots.
  - The other variants (Grid/Line/Square/Triangle) are the same URL with a different file name.
- `UI/EnterKey.tsx` puts a "↵ Enter" chip on primary buttons (hidden on touch): Enter the world, Start exploring, Take the tour, Next, Enter (shop), Roll the die, Continue, Let's talk.
- Keyboard-only flow, verified:
  - Enter on the hero, ←/→ and Enter in the builder, Enter through the tour.
  - Enter or Space rolls in Snakes & Ladders. The Aha card's Continue button is autofocused.
- The 3D die now lives on the board (`.sl-die`): it rests in the bottom-right corner and jumps to the centre to roll.

## Session 7f: Hero headline, 17 Dec 2026
- The hero headline is Title Case ("Welcome To A Design Engineer's World"), larger (`clamp(44px, 8.4vw, 100px)`), with bolder dots (a 0.012em same-colour text-stroke, since Geist Pixel has one weight).
- `TypedHeadline` in Intro.tsx types it letter by letter with a blinking block cursor.
  - The untyped rest is `visibility: hidden` and the cursor is a zero-width anchor, so lines never reflow.
  - It has an aria-label with the full text. Reduced motion shows it instantly.

## Session 7g: Face picker, 17 Dec 2026
- `public/art/faces/0–12.png` (192px, about 20 KB each) are portraits rendered once from the Kenney GLBs in the browser: head framing, idle pose, transparent background. Re-render them if `CHARACTERS` changes.
- The builder shows the active face large between ◀ ▶, with a 7-column grid of all 13 faces to tap. This replaces the dots.

## Session 7h: Tour guards, 17 Dec 2026
- While the tour runs, `interact()` is blocked, so no entering shops (Enter, Space or the A button). `setTour` refuses to start while a place is open.
- Tour.tsx has a capture-phase key handler: Enter anywhere means Next, held-down repeats are ignored, and Space outside the card is swallowed. After the last step the tour closes for good (`tourSeen`), and Enter works normally again.

## Session 7i: About photos and Stack, 17 Dec 2026
- The About panel now shows Sriram's own portrait (public/art/about/me.jpg) and a fan of 4 travel photos in place of the numbered interest tiles.
- "Tools" is renamed "Stack" and is now an endless logo carousel that pauses on hover and goes static for reduced motion. Logos come from Simple Icons (CC0). Jitter, Whimsical, Balsamiq and Adobe Illustrator aren't in Simple Icons, so they show monogram badges.
- The Enter chips now show the ↵ symbol only.

## Session 8: XP-locked shops, 17 Dec 2026
- About and Contact are always open. Projects opens at 40 XP, Experience at 60, Testimonials at 90 and the Arcade at 120 (`unlockXP` in places.ts). XP comes from stamps (+20), sparks (+10) and wins (+15). A shop you've already been inside never re-locks.
- Locked shops: a grey disc with a gold padlock in 3D, a padlock and "opens at N XP" on the map, and a sheet with an XP progress bar (Enter shakes it instead of opening). The tour card shows the lock too.
- When XP crosses a threshold, an "Unlocked" card appears (queued until no panel, spark card or toast is open) with a Walk there button.
- Deep links (#projects/...) still open directly, so shared case-study links keep working.

## Session 8b: Entry flow, 17 Dec 2026
- The flow is always landing → explorer picker (the last pick is preselected) → walking tour, which starts straight away. The "Want a quick tour?" card is gone. Returning visitors who have already seen the tour go straight in after the picker; "Replay the tour" is in the map.
- "Change my avatar" from the map shows "Save" and doesn't start the tour.
