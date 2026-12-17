// World overlays: the level banner + bottom sheet for the place you're on, and the full panel it opens.
import { useEffect, useRef } from "react";
import { useGame } from "./store";
import { placeById, type PlaceId } from "./places";
import { LevelBanner } from "./UI/LevelBanner";
import { BottomSheet } from "./UI/BottomSheet";
import { Button3D } from "./UI/Button3D";
import { About, CaseStudy, Contact, Experience, HomeIntro, ProjectCards, Testimonials, projectBySlug, teasers } from "./Sections";

export function PlaceSheet() {
  const id = useGame((s) => s.activePlace);
  const panel = useGame((s) => s.openPanel || s.aha !== null);
  const interact = useGame((s) => s.interact);
  const p = id ? placeById[id] : null;
  return (
    <>
      <div className="sr-only" aria-live="polite">{p ? `You're at ${p.name}: ${p.section}. Press Enter to open.` : ""}</div>
      {p && !panel && (
        <>
          <LevelBanner className="banner-top" level={p.level} title={p.name} accent={p.accent} base={p.base} />
          <BottomSheet
            key={p.id}
            label={p.section}
            title={p.name}
            accent={p.accent}
            base={p.base}
            action={<><span className="k-touch tap-hint">Tap <b>A</b> to enter</span><Button3D accent={p.accent} base={p.base} onClick={interact}>Enter <kbd className="k-desk">↵</kbd></Button3D></>}
          >
            <p>{teasers[p.id]}</p>
          </BottomSheet>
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
    case "projects": {
      const proj = projectBySlug(caseSlug);
      return proj ? <CaseStudy project={proj} onBack={() => openCase(null)} /> : <ProjectCards onOpen={openCase} />;
    }
  }
}

export function PlacePanel() {
  const id = useGame((s) => s.openPanel);
  const caseSlug = useGame((s) => s.caseSlug);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo(0, 0);
    ref.current?.focus();
  }, [id, caseSlug]);
  if (!id) return null;
  const p = placeById[id];
  return (
    <div className="scrim" onClick={(e) => e.target === e.currentTarget && useGame.getState().closePanel()}>
      <div className="panel" role="dialog" aria-modal="true" aria-label={`${p.name}: ${p.section}`} tabIndex={-1} ref={ref}>
        <header className="panel-head">
          <LevelBanner level={`${p.level} · ${p.name}`} title={p.section} accent={p.accent} base={p.base} as="h2" />
          <Button3D variant="light" className="close" aria-label="Close (Esc)" onClick={() => useGame.getState().closePanel()}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg></Button3D>
        </header>
        <Body id={id} />
      </div>
    </div>
  );
}
