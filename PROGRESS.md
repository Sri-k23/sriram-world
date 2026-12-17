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
