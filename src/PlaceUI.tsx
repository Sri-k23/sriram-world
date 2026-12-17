// World overlays: the level banner + bottom sheet for the place you're on, and the full panel it opens.
import { useEffect, useRef, type CSSProperties } from "react";
import { Art, art } from "./UI/Art";
import { Stamp } from "./UI/Stamp";
import { PixelText } from "./UI/PixelText";
import { Arcade } from "./Games/Arcade";
import { isLocked, useGame, useXP, XP_STAMP } from "./store";
import { placeById, type PlaceId } from "./places";
import { LevelBanner } from "./UI/LevelBanner";
import { BottomSheet } from "./UI/BottomSheet";
import { Button3D } from "./UI/Button3D";
import { EnterKey } from "./UI/EnterKey";
import { About, CaseStudy, Contact, Experience, HomeIntro, ProjectCards, Testimonials, projectBySlug, teasers } from "./Sections";

export function PlaceSheet() {
  const id = useGame((s) => s.activePlace);
  const panel = useGame((s) => s.openPanel || s.aha !== null || s.tour !== null);
  const interact = useGame((s) => s.interact);
  const locked = useGame((s) => !!id && isLocked(id, s));
  const nudge = useGame((s) => s.lockNudge);
  const xp = useXP();
  const p = id ? placeById[id] : null;
  const need = p?.unlockXP ?? 0;
  return (
    <>
      <div className="sr-only" aria-live="polite">{p ? (locked ? `${p.name} is locked. It opens at ${need} XP; you have ${xp}.` : `You're at ${p.name}: ${p.section}. Press Enter to open.`) : ""}</div>
      {p && !panel && (
        <>
          <LevelBanner className="banner-top" level={p.level} title={p.name} accent={p.accent} base={p.base} />
          {locked ? (
            <BottomSheet
              key={`${p.id}-locked`}
              label={`🔒 Locked · opens at ${need} XP`}
              title={p.name}
              accent={p.accent}
              base={p.base}
              action={<span className={`lock-meter ${nudge ? "shake" : ""}`} key={nudge}><span className="lock-bar"><i style={{ width: `${Math.min(100, (xp / need) * 100)}%` }} /></span><b>{xp} / {need} XP</b></span>}
            >
              <p>{teasers[p.id]}</p>
              <p className="lock-hint">Earn {need - xp} more XP to open it: get stamps at open shops (+20) and find hidden sparks (+10).</p>
            </BottomSheet>
          ) : (
            <BottomSheet
              key={p.id}
              label={p.section}
              title={p.name}
              accent={p.accent}
              base={p.base}
              action={<><span className="k-touch tap-hint">Tap <b>A</b> to enter</span><Button3D accent={p.accent} base={p.base} onClick={interact}>Enter <EnterKey /></Button3D></>}
            >
              <p>{teasers[p.id]}</p>
            </BottomSheet>
          )}
        </>
      )}
    </>
  );
}

function Body({ id }: { id: PlaceId }) {
  const caseSlug = useGame((s) => s.caseSlug);
  const openCase = useGame((s) => s.openCase);
  switch (id) {
    case "home": return <HomeIntro onMap={() => { useGame.getState().closePanel(); useGame.getState().setMap(true); }} />;
    case "about": return <About />;
    case "experience": return <Experience />;
    case "testimonials": return <Testimonials />;
    case "contact": return <Contact />;
    case "arcade": return <Arcade />;
    case "projects": {
      const proj = projectBySlug(caseSlug);
      return proj ? <CaseStudy project={proj} onBack={() => openCase(null)} /> : <ProjectCards onOpen={openCase} />;
    }
  }
}

export function PlacePanel() {
  const id = useGame((s) => s.openPanel);
  const caseSlug = useGame((s) => s.caseSlug);
  const visited = useGame((s) => (id ? s.visited.includes(id) : false));
  const slam = useGame((s) => s.justStamped === id);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
    ref.current?.focus();
  }, [id, caseSlug]);
  if (!id) return null;
  const p = placeById[id];
  const close = () => useGame.getState().closePanel();
  const vars = { "--accent": p.accent, "--accent-base": p.base } as CSSProperties;
  return (
    <div className="scrim" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="pp" role="dialog" aria-modal="true" aria-label={`${p.name}: ${p.section}`} style={vars} key={id}>
        <Button3D variant="light" className="close pp-close" aria-label="Close (Esc)" onClick={close}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg></Button3D>
        <div className="pp-scroll" tabIndex={-1} ref={ref}>
          {!caseSlug && (
            <header className="hero-band">
              <div className="hero-text">
                <span className="caps">{p.level} · {p.name}</span>
                <PixelText as="h2" parts={[p.section]} />
                <p>{teasers[id]}</p>
              </div>
              <Art src={art.place(id)} className="hero-art" />
              {visited && <Stamp id={id} slam={slam} className="hero-stamp" />}
              {slam && <span className="hero-xp" role="status">Stamp collected · +{XP_STAMP} XP</span>}
            </header>
          )}
          <div className="pp-body" key={caseSlug ?? "list"}>
            <Body id={id} />
          </div>
        </div>
      </div>
    </div>
  );
}
