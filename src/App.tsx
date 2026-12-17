import { lazy, Suspense } from "react";
import { useKeyboard } from "./useKeyboard";
import { useGame } from "./store";
import { placeById } from "./places";
import { DPad } from "./UI/DPad";
import { KeyHint } from "./UI/KeyHint";

// The 3D world is code-split so the page shell (and later the fast path) is interactive without it.
const World = lazy(() => import("./World/World"));

function Loading() {
  return (
    <div className="loading" role="status">
      <div className="level-card">
        <span className="caps">Loading</span>
        <h1>Sriram's World</h1>
        <div className="bar"><i /></div>
      </div>
    </div>
  );
}

/** Temporary place status (replaced by LevelBanner + BottomSheet in session 3). Also the SR announcement. */
function PlaceStatus() {
  const id = useGame((s) => s.activePlace);
  const p = id ? placeById[id] : null;
  return (
    <>
      <div className="sr-only" aria-live="polite">{p ? `You're at ${p.name}: ${p.section}. Press Enter to open.` : ""}</div>
      {p && (
        <div className="status" style={{ borderColor: p.accent }} aria-hidden>
          {p.name} <kbd className="k-desk">Enter</kbd><kbd className="k-touch">A</kbd>
        </div>
      )}
    </>
  );
}

export default function App() {
  useKeyboard();
  return (
    <main className="world">
      <h1 className="sr-only">Sriram's World: Sriram Kanakam's playable design portfolio</h1>
      <Suspense fallback={<Loading />}>
        <World />
      </Suspense>
      <PlaceStatus />
      <KeyHint />
      <DPad />
    </main>
  );
}
