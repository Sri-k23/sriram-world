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
